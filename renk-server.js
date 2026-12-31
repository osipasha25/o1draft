const { randomInt, randomUUID } = require('node:crypto')

const width = 24
const height = 16
const stepMs = 125
const duration = 60_000
const rooms = new Map()
const spawns = [[2, 2], [21, 13], [21, 2], [2, 13]]
const directions = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }
const walls = new Set()
for (const [x, y] of [[7, 5], [16, 5], [7, 10], [16, 10]]) {
  for (let offset = -1; offset <= 1; offset++) walls.add(y * width + x + offset)
}

function advance(room, now) {
  if (room.phase !== 'playing') return
  while (room.tick + stepMs <= Math.min(now, room.ends)) {
    room.tick += stepMs
    // Alternate priority so simultaneous arrivals do not always favor the same color.
    const offset = Math.floor((room.tick - room.started) / stepMs) % room.players.length
    const ordered = room.players.slice(offset).concat(room.players.slice(0, offset))
    for (const player of ordered) {
      if (!player.direction || room.tick - player.seen > 800) continue
      const [dx, dy] = directions[player.direction]
      const x = player.x + dx
      const y = player.y + dy
      if (x < 0 || x >= width || y < 0 || y >= height || walls.has(y * width + x)) continue
      player.x = x
      player.y = y
      room.board[y * width + x] = player.color
    }
  }
  if (now >= room.ends) room.phase = 'finished'
}

function sweep(now) {
  for (const [code, room] of rooms) {
    room.players = room.players.filter(player => now - player.seen < 120_000)
    if (!room.players.length) rooms.delete(code)
    else if (!room.players.some(player => player.id === room.host)) room.host = room.players[0].id
  }
}

function snapshot(room, player, now) {
  const scores = [0, 0, 0, 0, 0]
  for (const color of room.board) if (color > 0) scores[color]++
  return {
    code: room.code, me: player.id, host: room.host, phase: room.phase, width, height,
    seconds: room.phase === 'lobby' ? 60 : Math.max(0, Math.ceil((room.ends - now) / 1000)),
    board: room.board.join(''),
    players: room.players.map(({ id, name, color, x, y }) => ({ id, name, color, x, y, score: scores[color] }))
  }
}

function paintArena(input = {}) {
  const { action, code, key } = input ?? {}
  const now = Date.now()
  sweep(now)
  let room = rooms.get(code)
  if (room) advance(room, now)
  if (action === 'create' || action === 'join') {
    const name = typeof input.name === 'string' ? input.name.trim() : ''
    if (!name || name.length > 20) return { error: '1–20 karakterlik bir oyuncu adı yaz.' }
    if (action === 'create') {
      if (rooms.size >= 500) return { error: 'Şu anda yeni oda açılamıyor.' }
      let roomCode
      do { roomCode = String(randomInt(1000, 10000)) } while (rooms.has(roomCode))
      room = { code: roomCode, phase: 'lobby', players: [], board: [] }
      rooms.set(roomCode, room)
    }
    if (!room) return { error: 'Oda bulunamadı.' }
    if (room.phase === 'playing') return { error: 'Bu odada maç devam ediyor.' }
    if (room.players.length >= 4) return { error: 'Bu oda dolu.' }
    const color = [1, 2, 3, 4].find(slot => !room.players.some(player => player.color === slot))
    const player = { name, color, id: randomUUID(), key: randomUUID(), seen: now }
    room.players.push(player)
    room.host ??= player.id
    // New arrivals enter the lobby before the next match.
    if (room.phase === 'finished') room.phase = 'lobby'
    return { ...snapshot(room, player, now), key: player.key }
  }
  const player = room?.players.find(member => member.key === key)
  if (!player) return { expired: true }
  if (action === 'leave') {
    player.seen = now - 120_000
    sweep(now)
    return { left: true }
  }
  player.seen = now
  if (action === 'start') {
    if (room.host !== player.id || room.players.length < 2 || room.phase === 'playing') {
      return { error: 'Maçı oda sahibi en az iki oyuncuyla başlatabilir.' }
    }
    room.phase = 'playing'
    room.started = room.tick = now
    room.ends = now + duration
    room.board = Array.from({ length: width * height }, (_, index) => walls.has(index) ? 9 : 0)
    for (const member of room.players) {
      const [x, y] = spawns[member.color - 1]
      Object.assign(member, { x, y, direction: '' })
      room.board[y * width + x] = member.color
    }
  } else if (action === 'move') {
    player.direction = room.phase === 'playing' && Object.hasOwn(directions, input.direction) ? input.direction : ''
  } else {
    return { error: 'Bilinmeyen işlem.' }
  }
  return snapshot(room, player, now)
}

function activePaintRooms() {
  sweep(Date.now())
  return [...rooms.values()].map(room => ({ code: room.code, game: 'renk-baskini', count: room.players.length }))
}

module.exports = { paintArena, activePaintRooms }
