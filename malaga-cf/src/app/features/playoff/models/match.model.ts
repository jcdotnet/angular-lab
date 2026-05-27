// Late May 2026: Season ending next weekend, including here all potential playoff teams (hope MCF classifies)
export type PlayoffTeam = 'Málaga CF' | 'CD Castellón' | 'UD Almería' | 'UD Las Palmas' | 'SD Eibar' | 'Burgos CF';

export type MatchEventType = 'localFoul' | 'visitorFoul' | 'localYellowCard' | 'visitorYellowCard' | 'localRedCard' | 'visitorRedCard' | 'localGoal' | 'visitorGoal' | 'localPenalty' | 'visitorPenalty' | 'localOffside' | 'visitorOffside';

export interface MatchState {
  stage: 'Semifinal' | 'Final';
  local: PlayoffTeam
  visitor: PlayoffTeam;
  localGoals: number;
  visitorGoals: number;
  status: 'Not Started' | 'Live' | 'Finished';
}