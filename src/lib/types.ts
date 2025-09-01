import type { ComponentType } from "react";

export interface Player {
  id: number;
  playerName: string;
  position: string;
  jerseyNumber: number;
  avatarUrl: string;
  passCompletionRate: number;
  tackles: number;
  distanceCovered: number;
  energyLevel: number;
  onBench: boolean;
}

export interface MatchEvent {
  time: string;
  type: 'goal' | 'yellow-card' | 'red-card' | 'substitution';
  description: string;
  icon?: ComponentType<{ className?: string }>;
}

export type SubstitutionSuggestion = {
  playerOut: string;
  playerIn: string;
  reason: string;
};
