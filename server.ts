import { createServer } from 'http'
import app from './app'
import { WebSocketService } from './src/websocket/websocket.service'

const PORT = process.env.PORT || 4200
const httpServer = createServer(app)
const webSocketService = new WebSocketService(httpServer)

async function startServer() {
	try {
		httpServer.listen(PORT || 4200, () => {
			console.log(`backend запущен на порту ${PORT}`)
		})
	} catch (error) {
		console.error('Failed to connect to the database:', error)
		process.exit(1)
	}
}

startServer()

process.on('SIGINT', async () => {
	process.exit()
})

export { httpServer, webSocketService }
