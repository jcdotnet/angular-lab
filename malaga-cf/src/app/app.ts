import { Component, signal } from '@angular/core';
import { MatchComponent } from './features/playoff/match';

@Component({
  selector: 'app-root',
  imports: [MatchComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
}
