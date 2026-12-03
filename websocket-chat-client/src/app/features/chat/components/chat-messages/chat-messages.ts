import { Component, inject, signal } from '@angular/core';
import { ChatService } from '../../services/chat.service';
import { ChatMessage } from '../../models/messages';
import { ChatMessageComponent } from '../chat-message/chat-message';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-chat-messages',
  imports: [ChatMessageComponent, ReactiveFormsModule],
  templateUrl: './chat-messages.html',
  styleUrl: './chat-messages.scss',
})
export class ChatMessages {
  chatService = inject(ChatService);

  isConnected = signal(false);
  messages = signal<ChatMessage[]>([])

  messageControl = new FormControl('', { nonNullable: true });

  ngOnInit(): void {
    this.chatService.connectionStatus$.subscribe((connected) => {
      this.isConnected.set(connected);
    });
    this.chatService.messages$.subscribe((message) => {
      if (message.type === 'chat') this.addChatMessage(message.payload);
      else if (message.type === 'join') {
        // Since the server is a stateless relay, it doesn't keep track
        // of connected users or provide a list of users already online
        // Therefore, newly connected clients can only see users
        // who join after they connect
        this.addChatMessage({
          username: 'Info',
          message: `${message.payload.username} just joined the chat`
        });
      } else if (message.type === 'leave') {
        this.addChatMessage({
          username: 'Info',
          message: `${message.payload.username} just left the chat`
        });
      }
    });
  }

  addChatMessage(message: ChatMessage) {
    this.messages.update(messages => [...messages, message]);
  }

  sendMessage() {
    const message = this.messageControl?.value?.trim();

    // send button should be disabled when the message is empty
    if (!message || !this.chatService.currentUsername) return;
 
    if (this.chatService.send(message)) {
      this.addChatMessage({
        username: this.chatService.currentUsername,
        message
      });

      this.messageControl.setValue('');
    }
  }
}
