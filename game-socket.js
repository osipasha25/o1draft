const { WebSocketServer, WebSocket } = require('ws')

function attachGameSocket(server, handlers, staticOrigin) {
  const stream = new WebSocketServer({ noServer: true, maxPayload: 242_000, perMessageDeflate: false })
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
    peer.on('close', () => clearInterval(heartbeat))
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
      if (binary || !Number.isSafeInteger(message?.id)) return peer.close(1008)
      const { id, path, data } = message
      let result
      try {
        if (!Object.hasOwn(handlers, path) || !data || typeof data !== 'object' ||
            (path !== '/draft-room' && buffer.length > 8500)) throw Error()
        result = handlers[path](data)
      } catch {
        result = { error: 'İstek işlenemedi.' }
      }
      if (peer.readyState === WebSocket.OPEN) peer.send(JSON.stringify({ id, result }))
    })
  })
}

module.exports = { attachGameSocket }
