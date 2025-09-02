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

export type SubstitutionSuggestion = {
  playerOut: string;
  playerIn: string;
  reason: string;
};

export type AITeamAdvice = {
  substitutionSuggestions: SubstitutionSuggestion[];
  tacticalAdvice: string;
};


export type Formation = "4-3-3" | "4-4-2" | "3-5-2" | "4-3-2-1";

export interface FormationLayout {
  GK: number;
  DEF: number;
  MID: number;
  FWD: number;
  AM?: number;
}

export interface Formations {
  "4-3-3": FormationLayout;
  "4-4-2": FormationLayout;
  "3-5-2": FormationLayout;
  "4-3-2-1": FormationLayout;
}
