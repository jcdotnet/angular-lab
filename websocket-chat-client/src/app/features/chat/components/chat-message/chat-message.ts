import { Component, input } from '@angular/core';
import { ChatMessage } from '../../models/messages';

@Component({
  imports: [],
  selector: 'app-chat-message',
  styleUrl: './chat-message.scss',
  templateUrl: './chat-message.html',
})
export class ChatMessageComponent {
  message = input.required<ChatMessage>();
  currentUsername = input.required<string|null>();
}
