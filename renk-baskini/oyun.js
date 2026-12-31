(() => {
  const byId = id => document.getElementById(id)
  const canvas = byId('board')
  const ctx = canvas.getContext('2d')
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

  function draw() {
    const size = canvas.width / state.width
    for (let index = 0; index < state.board.length; index++) {
      const x = (index % state.width) * size
      const y = Math.floor(index / state.width) * size
      ctx.fillStyle = state.board[index] === '9' ? '#101322' : colors[Number(state.board[index])]
      ctx.fillRect(x, y, size, size)
      ctx.strokeStyle = '#161a334f'
      ctx.strokeRect(x + .5, y + .5, size - 1, size - 1)
    }
    for (const player of state.players) {
      const x = (player.x + .5) * size
      const y = (player.y + .5) * size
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
    if (!canvas.hidden) draw()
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

  function poll() {
    if (!state || acting) return
    timer = setTimeout(async () => {
      inFlight = send('move', { direction: [...pressed.values()].at(-1) ?? '' })
      try {
        await inFlight
        if (reconnecting && state) notice.textContent = ''
        reconnecting = false
      } catch (error) {
        notice.textContent = error.message
        reconnecting = true
      } finally {
        inFlight = undefined
        poll()
      }
    }, reconnecting ? 1200 : state.phase === 'playing' ? 95 : 650)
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
    if (!event.repeat) pressed.set(event.code, direction)
  })
  window.addEventListener('keyup', event => pressed.delete(event.code))
  window.addEventListener('blur', () => pressed.clear())
  document.addEventListener('visibilitychange', () => { if (document.hidden) pressed.clear() })
  for (const button of byId('controls').querySelectorAll('button')) {
    button.addEventListener('pointerdown', event => {
      button.setPointerCapture(event.pointerId)
      pressed.set(event.pointerId, button.dataset.direction)
    })
    button.addEventListener('lostpointercapture', event => pressed.delete(event.pointerId))
  }
})()
