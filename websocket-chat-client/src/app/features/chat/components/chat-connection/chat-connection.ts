import { Component, inject, signal } from '@angular/core';
import { ChatService } from '../../services/chat.service';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-chat-connection',
  imports: [ReactiveFormsModule],
  templateUrl: './chat-connection.html',
  styleUrl: './chat-connection.scss',
})
export class ChatConnection {
  private chatService = inject(ChatService);

  isConnected = signal(false);

  usernameControl = new FormControl<string>(`User-${Math.floor(Math.random() * 1000)}`, {
    nonNullable: true,
  });

  ngOnInit(): void {
    this.chatService.connectionStatus$.subscribe((connected) => {
      this.isConnected.set(connected);

      connected ? this.usernameControl.disable() : this.usernameControl.enable();
    });
  }

  connect(): void {
    this.chatService.connect(this.usernameControl.value || 'Guest');
  }

  disconnect(): void {
    this.chatService.disconnect();
  }
}
