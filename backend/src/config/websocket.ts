import { WebSocketServer, WebSocket } from 'ws';
import logger from '../utils/logger';

interface ExtendedWebSocket extends WebSocket {
  isAlive: boolean;
  userId?: string;
}

export const setupWebSocket = (wss: WebSocketServer) => {
  // Heartbeat to detect broken connections
  const heartbeat = (ws: ExtendedWebSocket) => {
    ws.isAlive = true;
  };

  wss.on('connection', (ws: ExtendedWebSocket) => {
    ws.isAlive = true;
    logger.info('New WebSocket connection established');

    ws.on('pong', () => heartbeat(ws));

    ws.on('message', (message: string) => {
      try {
        const data = JSON.parse(message.toString());
        logger.debug('WebSocket message received:', data);

        // Handle different message types
        switch (data.type) {
          case 'ping':
            ws.send(JSON.stringify({ type: 'pong' }));
            break;
          case 'subscribe':
            // Handle subscription logic
            ws.userId = data.userId;
            break;
          default:
            logger.warn('Unknown message type:', data.type);
        }
      } catch (error) {
        logger.error('Error parsing WebSocket message:', error);
      }
    });

    ws.on('close', () => {
      logger.info('WebSocket connection closed');
    });

    ws.on('error', (error) => {
      logger.error('WebSocket error:', error);
    });
  });

  // Ping all clients every 30 seconds
  const interval = setInterval(() => {
    wss.clients.forEach((ws: WebSocket) => {
      const extWs = ws as ExtendedWebSocket;
      if (extWs.isAlive === false) {
        return extWs.terminate();
      }
      extWs.isAlive = false;
      extWs.ping();
    });
  }, 30000);

  wss.on('close', () => {
    clearInterval(interval);
  });

  return wss;
};

export const broadcast = (wss: WebSocketServer, data: any) => {
  wss.clients.forEach((client: WebSocket) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(data));
    }
  });
};
