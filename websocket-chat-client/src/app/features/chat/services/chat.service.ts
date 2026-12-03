import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { Message } from '../models/messages';
import { MessageType } from '../models/message-type';

const API_URL = 'wss://websocket-chat-api-b4aqawcsf9dudwes.spaincentral-01.azurewebsites.net/api/chat/ws';

@Injectable({
  providedIn: 'root',
})
export class ChatService {

  // Signal approach
  // private connectionStatusSignal = signal(false);
  // Exposing the signal as read-only
  // connectionStatus = this.connectionStatusSignal.asReadonly();

  // RxJS approach
  private connectionStatus = new Subject<boolean>();
  connectionStatus$ = this.connectionStatus.asObservable();

  private messages = new Subject<Message>();
  // Converting to an Observable to prevent subscribers from emitting values
  // For example, a subscriber could emit a fake message like this:
  // this.chatService.messages.next(fakeMessage) (and we don't want that)
  messages$ = this.messages.asObservable();

  private socket: WebSocket | null = null;
  private username: string | null = null;

  get currentUsername(): string | null {
    return this.username;
  }

  constructor() {
    window.addEventListener('beforeunload', () => {
      this.disconnect(false);
    });
  }

  connect(username: string): void {
    this.username = username;
    this.socket = new WebSocket(API_URL);

    this.socket.addEventListener('open', () => {
      const message: Message = {
        type: MessageType.Join,
        payload: { username }
      };
      this.socket?.send(JSON.stringify(message));

      // this.connectionStatusSignal.set(true);
      this.connectionStatus.next(true);
    });

    this.socket.addEventListener('close', (event) => {
      console.log('Connection closed:', event.code, event.reason);

      this.connectionStatus.next(false);
    });

    this.socket.addEventListener('message', (event) => {
      const message = JSON.parse(event.data)

      console.log('Message received:', message);
      this.messages.next(message);
    });
  }

  disconnect(closeSocket = true): void {
    if (this.socket?.readyState !== WebSocket.OPEN) return;

    const message: Message = {
      type: MessageType.Leave,
      payload: { username: this.username! }
    };

    this.socket.send(JSON.stringify(message));
    if (closeSocket) this.socket.close();
  }

  send(message: string): boolean {
    if (this.socket?.readyState !== WebSocket.OPEN) return false;

    const chatMessage = {
      type: 'chat',
      payload: {
        username: this.username,
        message
      }
    };

    try {
      this.socket.send(JSON.stringify(chatMessage));
      return true;
    } catch (error) {
      console.error('Error sending message:', error);
      return false;
    }
  }

}
