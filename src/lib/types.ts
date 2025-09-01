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

export type Formation = "4-3-3" | "4-4-2" | "3-5-2";

export interface FormationLayout {
  GK: number;
  DEF: number;
  MID: number;
  FWD: number;
}

export interface Formations {
  "4-3-3": FormationLayout;
  "4-4-2": FormationLayout;
  "3-5-2": FormationLayout;
}
