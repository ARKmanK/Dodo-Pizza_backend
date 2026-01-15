import { WebSocketServer, WebSocket } from 'ws'
import { IncomingMessage, Server } from 'http'

export class WebSocketService {
	private wss: WebSocketServer
	private clients: Set<WebSocket> = new Set()
	private userNumber: number = 0

	constructor(server: Server) {
		this.wss = new WebSocketServer({ server })
		this.init()
	}

	private init() {
		this.wss.on('connection', (ws: WebSocket, request: IncomingMessage) => {
			const origin = request.headers.origin
			console.log('New WebSocket connection from:', origin)

			this.clients.add(ws)
			console.log('Новый пользователь')
			this.userNumber = this.clients.size //Всего пользователей онлайн
			this.sendUserNumber()

			ws.on('close', () => {
				this.clients.delete(ws)
				this.userNumber = this.clients.size
				this.sendUserNumber()
			})

			ws.on('error', error => {
				console.error('WebSocket error:', error)
				this.clients.delete(ws)
				this.userNumber = this.clients.size
				this.sendUserNumber()
			})
		})
	}

	private sendUserNumber = () => {
		const message = JSON.stringify({
			type: 'user_number',
			number: this.userNumber,
		})

		this.clients.forEach(client => {
			if (client.readyState === WebSocket.OPEN) {
				client.send(message)
			}
		})
	}

	public getUserNumber = () => {
		return this.userNumber
	}
}
