import { Component, inject, signal } from '@angular/core';
import { ChatService } from '../../services/chat.service';

@Component({
  selector: 'app-chat-users',
  imports: [],
  templateUrl: './chat-users.html',
  styleUrl: './chat-users.scss',
})
export class ChatUsers {
  chatService = inject(ChatService);

  users = signal<string[]>([]);

  ngOnInit(): void {
    this.chatService.connectionStatus$.subscribe((connected) => {
      if (connected) this.addUser(this.chatService.currentUsername!);
      else this.removeUser(this.chatService.currentUsername!)
    });

    this.chatService.messages$.subscribe((message) => {
      if (message.type === 'join') this.addUser(message.payload.username);
      else this.removeUser(message.payload.username);
    });
  }

  addUser(username: string) {
    this.users.update(users => [...users, username]);
  }

  removeUser(username: string) {
    this.users.update(users => users.filter(user => user !== username));
  }

};