const { WebSocketServer, WebSocket } = require('ws')

function attachGameSocket(server, handlers, staticOrigin, parkourPosition) {
  const stream = new WebSocketServer({ noServer: true, maxPayload: 242_000, perMessageDeflate: false })
  const parkourPeers = new Map()
  const dirtyPositions = new Map()
  let flushTimer
  function watchParkour(peer, result) {
    const previous = peer.parkour
    const next = result?.code ? { code: result.code, key: result.key } : null
    if (previous?.code === next?.code && previous?.key === next?.key) return
    if (previous) {
      const members = parkourPeers.get(previous.code)
      members?.delete(peer)
      if (!members?.size) parkourPeers.delete(previous.code)
    }
    peer.parkour = next
    if (next) {
      if (!parkourPeers.has(next.code)) parkourPeers.set(next.code, new Set())
      parkourPeers.get(next.code).add(peer)
    }
  }
  server.on('upgrade', (request, socket, head) => {
    let allowed = false
    try {
      const origin = new URL(request.headers.origin)
      allowed = origin.origin === staticOrigin ||
        (['http:', 'https:'].includes(origin.protocol) && origin.host === request.headers.host)
    } catch {}
    if (request.url !== '/game-socket' || !allowed) {
      socket.end('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n')
      return
    }
    stream.handleUpgrade(request, socket, head, peer => stream.emit('connection', peer))
  })

  stream.on('connection', peer => {
    let alive = true
    let windowStart = Date.now()
    let count = 0
    const heartbeat = setInterval(() => {
      if (!alive) return peer.terminate()
      alive = false
      if (peer.readyState === WebSocket.OPEN) peer.ping()
    }, 25_000)
    heartbeat.unref()
    peer.on('pong', () => { alive = true })
    peer.on('close', () => { clearInterval(heartbeat); watchParkour(peer, null) })
    peer.on('error', () => peer.terminate())
    peer.on('message', (buffer, binary) => {
      const now = Date.now()
      if (now - windowStart >= 1000) {
        windowStart = now
        count = 0
      }
      if (++count > 100 || peer.bufferedAmount > 512_000) return peer.close(1008)
      let message
      try { message = JSON.parse(buffer.toString()) } catch { return peer.close(1007) }
      if (binary) return peer.close(1008)
      if (message?.event === 'parkour-position') {
        if (peer.parkour && buffer.length <= 512) {
          parkourPosition(peer.parkour.code, peer.parkour.key, message.round, message.pos)
        }
        return
      }
      if (!Number.isSafeInteger(message?.id)) return peer.close(1008)
      const { id, path, data } = message
      let result
      try {
        if (!Object.hasOwn(handlers, path) || !data || typeof data !== 'object' ||
            (path !== '/draft-room' && buffer.length > 8500)) throw Error()
        result = handlers[path](data)
        if (path === '/room' && data.watchPositions) {
          watchParkour(peer, result)
          if (peer.parkour) result.livePositions = true
        } else if (path === '/room' && data.action === 'leave') {
          watchParkour(peer, null)
        }
      } catch {
        result = { error: 'İstek işlenemedi.' }
      }
      if (peer.readyState === WebSocket.OPEN) peer.send(JSON.stringify({ id, result }))
    })
  })
  return (code, round, player) => {
    if (!parkourPeers.has(code)) return
    if (dirtyPositions.get(code)?.round !== round) dirtyPositions.set(code, { round, players: new Map() })
    dirtyPositions.get(code).players.set(player.id, player)
    if (flushTimer) return
    flushTimer = setTimeout(() => {
      flushTimer = undefined
      for (const [roomCode, update] of dirtyPositions) {
        const payload = JSON.stringify({ event: 'parkour-positions', code: roomCode, round: update.round, players: [...update.players.values()] })
        for (const peer of parkourPeers.get(roomCode) ?? []) {
          if (peer.readyState === WebSocket.OPEN && peer.bufferedAmount < 32_000) peer.send(payload)
        }
      }
      dirtyPositions.clear()
    }, 25)
  }
}

module.exports = { attachGameSocket }
