import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatchService } from './services/match';
import { MatchEventType } from './models/match.model';
import { scan } from 'rxjs';

@Component({
  selector: 'app-match',
  imports: [],
  templateUrl: './match.html',
  styleUrl: './match.scss',
})
export class MatchComponent {
  private matchService = inject(MatchService);

  // SCOREBOARD
  public matchState = toSignal(this.matchService.matchState$);

  // LIVE
  //public matchTimeline = toSignal(this.matchService.matchTimeline$);

  public matchTimeline = toSignal(
    this.matchService.matchTimeline$.pipe(
      scan((acc: string[], curr: string) => [curr, ...acc], []) 
    ),
    { initialValue: [] }  // Prevents template from breaking with undefined
  );

  // GOAL HISTORY
  public latestGoals = toSignal(this.matchService.latestGoals$);

  public isLateFanConnected = signal(false);

  public triggerEvent(eventType: MatchEventType): void {
    this.matchService.registerMatchEvent(eventType);
  }

  public connectLateFan(): void {
    this.isLateFanConnected.set(true);
  }

  public finishMatch(): void {
    this.matchService.endMatch();
  }

}
