(() => {
  const byId = id => document.getElementById(id)
  const canvas = byId('board')
  const ctx = canvas.getContext('2d')
  const floor = document.createElement('canvas')
  const floorCtx = floor.getContext('2d')
  const pieces = new Map()
  let lastBoard
  let frame
  const colors = ['#25263a', '#64dcff', '#ff789f', '#dcf473', '#aa93ff']
  const controls = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', a: 'left', s: 'down', d: 'right' }
  const pressed = new Map()
  const code = byId('code')
  const notice = byId('notice')
  const invitedCode = new URLSearchParams(location.search).get('room')
  if (/^[0-9]{4}$/.test(invitedCode)) code.value = invitedCode
  let state, key, timer, inFlight
  let acting = false
  let reconnecting = false

  function updateFloor() {
    if (lastBoard === state.board) return
    lastBoard = state.board
    const size = canvas.width / state.width
    const height = size * state.height
    if (canvas.height !== height) canvas.height = height
    if (floor.width !== canvas.width) floor.width = canvas.width
    if (floor.height !== canvas.height) floor.height = canvas.height
    for (let index = 0; index < state.board.length; index++) {
      const x = (index % state.width) * size
      const y = Math.floor(index / state.width) * size
      floorCtx.fillStyle = state.board[index] === '9' ? '#101322' : colors[Number(state.board[index])]
      floorCtx.fillRect(x, y, size, size)
      floorCtx.strokeStyle = '#161a334f'
      floorCtx.strokeRect(x + .5, y + .5, size - 1, size - 1)
    }
  }

  function draw(now) {
    frame = undefined
    if (!state || canvas.hidden) return
    const size = canvas.width / state.width
    let moving = false
    ctx.drawImage(floor, 0, 0)
    for (const player of state.players) {
      const piece = pieces.get(player.id)
      const progress = Math.min(1, Math.max(0, (now - piece.changed) / 75))
      piece.x = piece.fromX + (piece.toX - piece.fromX) * progress
      piece.y = piece.fromY + (piece.toY - piece.fromY) * progress
      moving ||= progress < 1
      const x = (piece.x + .5) * size
      const y = (piece.y + .5) * size
      ctx.beginPath()
      ctx.arc(x, y, size * .39, 0, Math.PI * 2)
      ctx.fillStyle = '#17192b'
      ctx.fill()
      ctx.lineWidth = 2
      ctx.strokeStyle = player.id === state.me ? '#fff' : colors[player.color]
      ctx.stroke()
      ctx.fillStyle = colors[player.color]
      ctx.font = 'bold 15px system-ui'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(String(player.color), x, y)
    }
    if (moving) frame = requestAnimationFrame(draw)
  }

  function updateArena(reset) {
    updateFloor()
    if (reset) pieces.clear()
    const now = performance.now()
    for (const player of state.players) {
      const { id, x, y } = player
      const piece = pieces.get(id)
      if (!piece || piece.toX !== x || piece.toY !== y) {
        const fromX = piece?.x ?? x
        const fromY = piece?.y ?? y
        pieces.set(id, { x: fromX, y: fromY, fromX, fromY, toX: x, toY: y, changed: now })
      }
    }
    if (frame === undefined) frame = requestAnimationFrame(draw)
  }

  function render(next) {
    if (JSON.stringify(state) === JSON.stringify(next)) return
    const started = state?.phase !== 'playing' && next.phase === 'playing'
    state = next
    byId('entrance').hidden = true
    byId('room').hidden = false
    byId('room-code').textContent = state.code
    const playing = state.phase === 'playing'
    const finished = state.phase === 'finished'
    if (started || !playing) pressed.clear()
    const best = Math.max(...state.players.map(player => player.score))
    const winners = state.players.filter(player => player.score === best)
    const title = playing ? 'Maç devam ediyor' : finished
      ? (winners.length === 1 ? `Kazanan · ${winners[0].name}` : `Berabere · ${winners.map(player => player.name).join(', ')}`)
      : 'Oyuncular bekleniyor'
    if (byId('status').textContent !== title) byId('status').textContent = title
    byId('seconds').hidden = !playing
    byId('seconds').textContent = `${state.seconds} sn`
    byId('start').hidden = playing || state.me !== state.host
    byId('start').disabled = state.players.length < 2
    byId('start').textContent = finished ? 'Tekrar oyna' : 'Maçı başlat'
    byId('keys').hidden = byId('controls').hidden = !playing
    canvas.hidden = !playing && !finished
    byId('scores').replaceChildren(...state.players.map(player => {
      const item = document.createElement('li')
      item.style.setProperty('--player-color', colors[player.color])
      item.textContent = `${player.color} · ${player.name}${player.id === state.me ? ' (sen)' : ''}${playing || finished ? ` · ${player.score} kare` : ''}`
      return item
    }))
    if (!canvas.hidden) updateArena(started)
  }

  async function send(action, data = {}) {
    const result = await requestGame('/paint-arena', { action, code: state?.code, key, ...data })
    if (result.expired || result.left) {
      state = key = undefined
      pressed.clear()
      byId('room').hidden = true
      byId('entrance').hidden = false
      notice.textContent = result.expired ? 'Oturum sona erdi. Yeniden odaya katıl.' : ''
      return
    }
    if (result.key) {
      key = result.key
      delete result.key
    }
    render(result)
  }

  function poll(wait) {
    if (!state || acting) return
    timer = setTimeout(async () => {
      const began = performance.now()
      inFlight = send('move', { direction: [...pressed.values()].at(-1) ?? '' })
      try {
        await inFlight
        if (reconnecting && state) notice.textContent = ''
        reconnecting = false
      } catch (error) {
        notice.textContent = error.transient ? 'Bağlantı yeniden kuruluyor…' : error.message
        reconnecting = true
      } finally {
        inFlight = undefined
        poll(state?.phase === 'playing' && !reconnecting ? Math.max(8, 65 - (performance.now() - began)) : undefined)
      }
    }, wait ?? (reconnecting ? 1200 : state.phase === 'playing' ? 65 : 650))
  }

  function sendDirection() {
    if (state?.phase !== 'playing' || acting || inFlight || reconnecting) return
    clearTimeout(timer)
    poll(0)
  }

  async function act(action, data, button) {
    if (acting) return
    acting = true
    button.disabled = true
    clearTimeout(timer)
    try {
      await inFlight?.catch(() => {})
      notice.textContent = state ? '' : 'Bağlanılıyor…'
      await send(action, data)
      if (state) notice.textContent = ''
    } catch (error) {
      notice.textContent = error.message
    } finally {
      acting = false
      button.disabled = button.id === 'start' && state?.players.length < 2
      poll()
    }
  }

  code.addEventListener('input', () => { code.value = code.value.replace(/[^0-9]/g, '') })
  byId('lobby').addEventListener('submit', event => {
    event.preventDefault()
    const button = event.submitter ?? byId('create')
    if (button.id === 'join' && !/^[0-9]{4}$/.test(code.value)) {
      notice.textContent = 'Dört rakamlı oda kodunu yaz.'
      return
    }
    act(button.id, { code: code.value, name: byId('name').value }, button)
  })
  for (const action of ['start', 'leave']) {
    byId(action).addEventListener('click', event => act(action, {}, event.currentTarget))
  }
  byId('invite').addEventListener('click', async () => {
    const url = new URL(location.href)
    url.searchParams.set('room', state.code)
    try {
      await navigator.clipboard.writeText(url.href)
      notice.textContent = 'Davet bağlantısı kopyalandı.'
    } catch {
      notice.textContent = `Oda kodunu paylaş · ${state.code}`
    }
  })
  window.addEventListener('keydown', event => {
    const direction = controls[event.key.length === 1 ? event.key.toLowerCase() : event.key]
    if (state?.phase !== 'playing' || !direction || event.altKey || event.ctrlKey || event.metaKey) return
    event.preventDefault()
    if (!event.repeat) {
      pressed.set(event.code, direction)
      sendDirection()
    }
  })
  window.addEventListener('keyup', event => { if (pressed.delete(event.code)) sendDirection() })
  function stopMoving() {
    if (!pressed.size) return
    pressed.clear()
    sendDirection()
  }
  window.addEventListener('blur', stopMoving)
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopMoving() })
  for (const button of byId('controls').querySelectorAll('button')) {
    button.addEventListener('pointerdown', event => {
      button.setPointerCapture(event.pointerId)
      pressed.set(event.pointerId, button.dataset.direction)
      sendDirection()
    })
    button.addEventListener('lostpointercapture', event => { if (pressed.delete(event.pointerId)) sendDirection() })
  }
})()
