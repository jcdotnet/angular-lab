import { Injectable } from '@angular/core';
import { MatchEventType, MatchState, PlayoffTeam } from '../models/match.model';
import { BehaviorSubject, ReplaySubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MatchService {

  private minute = 0
  private localGoals = 0;
  private visitorGoals = 0;

  // teams that could cross path with MCF
  private visitors: PlayoffTeam[] = ['CD Castellón', 'UD Almería', 'UD Las Palmas', 'SD Eibar', 'Burgos CF'];

  private initialState: MatchState = {
    stage: 'Semifinal',
    local: 'Málaga CF',
    visitor: this.visitors[Math.floor(Math.random() * this.visitors.length)],
    localGoals: 0,
    visitorGoals: 0,
    status: 'Not Started'
  };

  private matchStateSource = new BehaviorSubject<MatchState>(this.initialState);
  public matchState$ = this.matchStateSource.asObservable();

  private timelineSource = new Subject<string>();
  public matchTimeline$ = this.timelineSource.asObservable();

  private goalHistorySource = new ReplaySubject<string>(2);
  public latestGoals$ = this.goalHistorySource.asObservable();

  public setupMatch(stage: 'Semifinal' | 'Final', local: PlayoffTeam, visitor: PlayoffTeam): void {
    this.localGoals = 0;
    this.visitorGoals = 0;
    this.matchStateSource.next({
      stage,
      local,
      visitor,
      localGoals: 0,
      visitorGoals: 0,
      status: 'Not Started'
    });
    this.goalHistorySource = new ReplaySubject<string>(2);
  }

  public registerMatchEvent(type: MatchEventType): void {
    const currentState = this.matchStateSource.getValue();
    let updatedStatus = currentState.status === 'Not Started' ? 'Live' : currentState.status;
    let updatedLocalGoals = currentState.localGoals;
    let updatedVisitorGoals = currentState.visitorGoals;

    //const randomMinute = Math.floor(Math.random() * 90) + 1; // we want a chronological timeline
    // better aproach for a match timeline:
    if (this.minute < 90) {
      this.minute += Math.floor(Math.random() * 9) + 4;
      if (this.minute > 90) this.minute = 90;
    }

    if (type === 'localFoul') this.timelineSource.next(`[Min ${this.minute}'] ⚠️ Foul by ${currentState.local}. Free kick for ${currentState.visitor}.`);
    if (type === 'visitorFoul') this.timelineSource.next(`[Min ${this.minute}'] ⚠️ Foul by ${currentState.visitor}. Free kick for ${currentState.local}!`);
    if (type === 'localYellowCard') this.timelineSource.next(`[Min ${this.minute}'] 🟨 Yellow card issued to ${currentState.local}'s player.`);
    if (type === 'visitorYellowCard') this.timelineSource.next(`[Min ${this.minute}'] 🟨 Yellow card issued to ${currentState.visitor}'s player.`);

    if (type === 'localPenalty') this.timelineSource.next(`[Min ${this.minute}'] 🔥 PENALTY awarded to ${currentState.local}!`);
    if (type === 'visitorPenalty') this.timelineSource.next(`[Min ${this.minute}'] 🔥 PENALTY awarded to ${currentState.visitor}!`);
    if (type === 'localOffside') this.timelineSource.next(`[Min ${this.minute}'] 🚩 Offside called against ${currentState.local}.`);
    if (type === 'visitorOffside') this.timelineSource.next(`[Min ${this.minute}'] 🚩 Offside flag up against ${currentState.visitor}.`);

    if (type === 'localGoal') {
      this.localGoals++;
      updatedLocalGoals = this.localGoals;
      this.timelineSource.next(`[Min ${this.minute}'] ⚽ GOAL FOR ${currentState.local.toUpperCase()}!`);
      this.goalHistorySource.next(`[${currentState.stage}] Goal: ${currentState.local} scored! (${updatedLocalGoals}-${updatedVisitorGoals})`);
    }
    if (type === 'visitorGoal') {
      this.visitorGoals++;
      updatedVisitorGoals = this.visitorGoals;
      this.timelineSource.next(`[Min ${this.minute}'] ❌ GOAL FOR ${currentState.visitor.toUpperCase()}...`);
      this.goalHistorySource.next(`[${currentState.stage}] Goal: ${currentState.visitor} scored! (${updatedLocalGoals}-${updatedVisitorGoals})`);
    }

    this.matchStateSource.next({
      ...currentState,
      status: updatedStatus,
      localGoals: updatedLocalGoals,
      visitorGoals: updatedVisitorGoals,
      visitor: currentState.visitor 
    });
  }

  public getCurrentMatchSnapshot(): MatchState {
    return this.matchStateSource.getValue();
  }

  public endMatch(): void {
    const currentState = this.matchStateSource.getValue();
    this.matchStateSource.next({ ...currentState, status: 'Finished' });

    this.timelineSource.complete();
    this.matchStateSource.complete();
    this.goalHistorySource.complete();
  }
}