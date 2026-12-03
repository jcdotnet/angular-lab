import { Component } from '@angular/core';
import { ChatConnection } from '../chat-connection/chat-connection';
import { ChatUsers } from '../chat-users/chat-users';
import { ChatMessages } from '../chat-messages/chat-messages';

@Component({
  selector: 'app-chat',
  imports: [ChatConnection, ChatMessages, ChatUsers],
  templateUrl: './chat.html',
  styleUrl: './chat.scss',
})
export class Chat {}
