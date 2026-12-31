const { randomInt, randomUUID } = require('node:crypto')

const rooms = new Map()
const inactivityLimit = 120_000
const wordPattern = /^[abcçdefgğhıijklmnoöprsştuüvyzâîû]{2,36}$/u
const baseLetter = letter => ({ â: 'a', î: 'i', û: 'u' }[letter] ?? letter)
const error = message => ({ error: message })

function nextTurn(room, current) {
  const remaining = room.players.filter(player => !player.out)
  if (remaining.length <= 1) {
    room.phase = 'finished'
    room.winner = remaining[0]?.id ?? null
    room.turn = null
    return
  }
  const index = room.players.indexOf(current)
  for (let offset = 1; offset <= room.players.length; offset++) {
    const player = room.players[(index + offset) % room.players.length]
    if (!player.out) {
      room.turn = player.id
      break
    }
  }
}

function prune(now) {
  for (const [code, room] of rooms) {
    const current = room.players.find(player => player.id === room.turn)
    for (const player of room.players) {
      if (now - player.seen > inactivityLimit) player.out = 'Bağlantısı kesildi'
    }
    if (room.phase === 'playing' && (current?.out || room.players.filter(player => !player.out).length <= 1)) {
      nextTurn(room, current)
    }
    room.players = room.players.filter(player => now - player.seen <= inactivityLimit)
    if (!room.players.length) rooms.delete(code)
    else if (!room.players.some(player => player.id === room.host)) room.host = room.players[0].id
  }
}

function view(room, player) {
  return {
    code: room.code, me: player.id, host: room.host, phase: room.phase,
    turn: room.turn, winner: room.winner, letter: room.letter, last: room.last,
    players: room.players.map(({ id, name, out }) => ({ id, name, out })),
    history: room.history
  }
}

function wordChain(body = {}) {
  const { action, code, key } = body ?? {}
  const now = Date.now()
  prune(now)
  let room = rooms.get(code)
  if (action === 'create' || action === 'join') {
    const name = typeof body.name === 'string' ? body.name.trim() : ''
    if (!name || name.length > 20) return error('1–20 karakterlik bir oyuncu adı yaz.')
    if (action === 'create') {
      if (rooms.size >= 500) return error('Şu anda yeni oda açılamıyor. Biraz sonra tekrar dene.')
      let newCode
      do { newCode = String(randomInt(1000, 10000)) } while (rooms.has(newCode))
      room = { code: newCode, phase: 'lobby', players: [], history: [], used: new Set() }
      rooms.set(newCode, room)
    }
    if (!room) return error('Bu kodla açık bir oda bulunamadı.')
    if (room.phase === 'playing') return error('Bu odada tur devam ediyor.')
    if (room.players.length >= 8) return error('Bu oda dolu.')
    const player = { id: randomUUID(), key: randomUUID(), name, seen: now, out: '' }
    room.players.push(player)
    room.host ??= player.id
    return { ...view(room, player), key: player.key }
  }

  const player = room?.players.find(member => member.key === key)
  if (!player) return { expired: true }
  player.seen = now
  if (action === 'poll') return view(room, player)
  if (action === 'leave') {
    player.seen = now - inactivityLimit - 1
    prune(now)
    return { left: true }
  }
  if (action === 'start') {
    if (room.host !== player.id) return error('Turu oda sahibi başlatabilir.')
    if (room.phase === 'playing') return error('Tur zaten başladı.')
    if (room.players.length < 2) return error('Başlamak için en az 2 oyuncu gerekli.')
    for (const member of room.players) member.out = ''
    room.phase = 'playing'
    room.turn = room.players[randomInt(room.players.length)].id
    room.winner = null
    room.last = null
    room.letter = ''
    room.used.clear()
    room.history = []
    return view(room, player)
  }
  if (action !== 'word') return error('Bilinmeyen işlem.')
  if (room.phase !== 'playing' || room.turn !== player.id) return error('Şu anda sıra sende değil.')
  const word = typeof body.word === 'string'
    ? body.word.trim().toLocaleLowerCase('tr-TR').normalize('NFC')
    : ''
  if (!wordPattern.test(word)) return error('Türkçe harflerle 2–36 karakterlik tek kelime yaz.')
  const repeated = room.used.has(word)
  if (!repeated && room.letter && baseLetter(word[0]) !== room.letter) {
    return error(`Kelime “${room.letter.toLocaleUpperCase('tr-TR')}” ile başlamalı.`)
  }
  if (repeated) {
    player.out = 'Kelimeyi tekrarladı'
  } else {
    room.used.add(word)
    room.last = word
    room.letter = baseLetter(word.at(-1))
  }
  room.history.push({ name: player.name, word, repeated })
  if (room.history.length > 40) room.history.shift()
  nextTurn(room, player)
  return view(room, player)
}

function activeWordRooms() {
  prune(Date.now())
  return [...rooms.values()].map(room => ({ code: room.code, game: 'son-harf', count: room.players.length }))
}

module.exports = { wordChain, activeWordRooms }
