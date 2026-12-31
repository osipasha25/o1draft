(() => {
  const byId = id => document.getElementById(id)
  const notice = byId('notice')
  const lobby = byId('lobby')
  const code = byId('code')
  const playForm = byId('play-form')
  const word = byId('word')
  const invitedCode = new URLSearchParams(location.search).get('room')
  if (/^[0-9]{4}$/.test(invitedCode)) code.value = invitedCode

  let state
  let key
  let timer
  let pendingPoll
  let acting = false
  let connectionError = false

  function message(text) {
    notice.textContent = text
  }

  function listItems(list, items) {
    list.replaceChildren(...items.map(({ text, className }) => {
      const item = document.createElement('li')
      item.textContent = text
      item.className = className ?? ''
      return item
    }))
  }

  function render(next) {
    if (JSON.stringify(state) === JSON.stringify(next)) return
    const previousTurn = state?.turn
    state = next
    byId('entrance').hidden = true
    byId('room').hidden = false
    byId('room-code').textContent = state.code
    const playing = state.phase === 'playing'
    const finished = state.phase === 'finished'
    const myTurn = playing && state.turn === state.me
    const me = state.players.find(player => player.id === state.me)
    const turn = state.players.find(player => player.id === state.turn)
    const winner = state.players.find(player => player.id === state.winner)

    const status = byId('status')
    const headline = playing
      ? (myTurn ? 'Sıra sende' : `Sıra ${turn?.name ?? 'diğer oyuncuda'}`)
      : finished
        ? (winner ? `Turun kazananı · ${winner.name}` : 'Tur sona erdi')
        : 'Oyuncular bekleniyor'
    if (status.textContent !== headline) status.textContent = headline

    const start = byId('start')
    start.hidden = playing || state.me !== state.host
    start.disabled = state.players.length < 2
    start.textContent = finished ? 'Yeni tur başlat' : 'Turu başlat'
    byId('chain').hidden = !playing
    byId('last-word').textContent = state.last ? `Son kelime · ${state.last}` : 'İlk kelime serbest'
    byId('next-letter').textContent = state.letter?.toLocaleUpperCase('tr-TR') ?? ''
    byId('next-letter').hidden = !state.letter
    byId('eliminated').hidden = !playing || !me?.out
    playForm.hidden = !myTurn
    if (myTurn && previousTurn !== state.turn && matchMedia('(pointer: fine)').matches) word.focus()

    listItems(byId('players'), state.players.map(player => ({
      text: [player.name, player.id === state.me ? 'Sen' : '', player.out || (player.id === state.turn ? 'Sırada' : '')]
        .filter(Boolean).join(' · '),
      className: player.out ? 'out' : player.id === state.turn ? 'active' : ''
    })))
    listItems(byId('history'), state.history.slice().reverse().map(entry => ({
      text: `${entry.word} · ${entry.name}${entry.repeated ? ' · tekrar' : ''}`,
      className: entry.repeated ? 'out' : ''
    })))
  }

  function closeRoom(text = '') {
    clearTimeout(timer)
    state = undefined
    key = undefined
    word.value = ''
    byId('room').hidden = true
    byId('entrance').hidden = false
    message(text)
  }

  async function request(action, fields = {}) {
    const result = await requestGame('/word-chain', { code: state?.code, key, action, ...fields })
    if (result.expired) {
      closeRoom('Oturum sona erdi. Yeniden bir odaya katılabilirsin.')
      return
    }
    if (result.left) {
      closeRoom()
      return
    }
    if (result.key) {
      key = result.key
      delete result.key
    }
    render(result)
  }

  function connectPoll() {
    if (!state || acting) return
    timer = setTimeout(async () => {
      pendingPoll = request('poll')
      try {
        await pendingPoll
        if (connectionError && state) message('')
        connectionError = false
      } catch (error) {
        connectionError = true
        message(error.message)
      } finally {
        pendingPoll = undefined
        connectPoll()
      }
    }, connectionError ? 1800 : state.phase === 'playing' ? 220 : 550)
  }

  async function act(action, fields, control) {
    if (acting) return false
    acting = true
    control.disabled = true
    clearTimeout(timer)
    try {
      await pendingPoll?.catch(() => {})
      message(!state && (action === 'create' || action === 'join') ? 'Bağlanılıyor…' : '')
      await request(action, fields)
      if (state) message('')
      connectionError = false
      return true
    } catch (error) {
      message(error.message)
      return false
    } finally {
      acting = false
      control.disabled = control.id === 'start' && (state?.players.length ?? 0) < 2
      connectPoll()
    }
  }

  code.addEventListener('input', () => { code.value = code.value.replace(/[^0-9]/g, '').slice(0, 4) })
  lobby.noValidate = true
  lobby.addEventListener('submit', event => {
    event.preventDefault()
    const name = byId('name')
    if (!name.reportValidity()) return
    const control = event.submitter ?? byId(code.value.length === 4 ? 'join' : 'create')
    const joining = control.id === 'join'
    if (joining && !/^[0-9]{4}$/.test(code.value)) {
      message('Dört rakamlı oda kodunu yaz.')
      code.focus()
      return
    }
    act(joining ? 'join' : 'create', { name: name.value, code: code.value }, control)
  })
  byId('start').addEventListener('click', event => act('start', {}, event.currentTarget))
  byId('leave').addEventListener('click', event => act('leave', {}, event.currentTarget))
  playForm.addEventListener('submit', async event => {
    event.preventDefault()
    if (await act('word', { word: word.value }, event.submitter ?? playForm.querySelector('button'))) word.value = ''
  })
  byId('invite').addEventListener('click', async () => {
    const link = new URL(location.href)
    link.searchParams.set('room', state.code)
    try {
      await navigator.clipboard.writeText(link.href)
      message('Davet bağlantısı kopyalandı.')
    } catch {
      message(`Oda kodunu arkadaşına gönder · ${state.code}`)
    }
  })
})()
