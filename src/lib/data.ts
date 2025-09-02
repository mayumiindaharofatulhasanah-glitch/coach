import type { Player, Formations } from './types';

export const initialPlayers: Player[] = [
  // On Field Players
  { id: 1, playerName: 'A. Becker', position: 'GK', jerseyNumber: 1, avatarUrl: 'https://picsum.photos/seed/1/120/160', passCompletionRate: 85, tackles: 0, distanceCovered: 4200, energyLevel: 95, onBench: false },
  { id: 2, playerName: 'T. Alexander-Arnold', position: 'RB', jerseyNumber: 66, avatarUrl: 'https://picsum.photos/seed/2/120/160', passCompletionRate: 82, tackles: 3, distanceCovered: 8900, energyLevel: 75, onBench: false },
  { id: 3, playerName: 'V. van Dijk', position: 'CB', jerseyNumber: 4, avatarUrl: 'https://picsum.photos/seed/3/120/160', passCompletionRate: 92, tackles: 5, distanceCovered: 7100, energyLevel: 88, onBench: false },
  { id: 4, playerName: 'I. Konaté', position: 'CB', jerseyNumber: 5, avatarUrl: 'https://picsum.photos/seed/4/120/160', passCompletionRate: 89, tackles: 4, distanceCovered: 7300, energyLevel: 85, onBench: false },
  { id: 5, playerName: 'A. Robertson', position: 'LB', jerseyNumber: 26, avatarUrl: 'https://picsum.photos/seed/5/120/160', passCompletionRate: 80, tackles: 2, distanceCovered: 9200, energyLevel: 68, onBench: false },
  { id: 6, playerName: 'W. Endō', position: 'DM', jerseyNumber: 3, avatarUrl: 'https://picsum.photos/seed/6/120/160', passCompletionRate: 88, tackles: 6, distanceCovered: 10500, energyLevel: 72, onBench: false },
  { id: 7, playerName: 'D. Szoboszlai', position: 'CM', jerseyNumber: 8, avatarUrl: 'https://picsum.photos/seed/7/120/160', passCompletionRate: 86, tackles: 3, distanceCovered: 9800, energyLevel: 65, onBench: false },
  { id: 8, playerName: 'A. Mac Allister', position: 'CM', jerseyNumber: 10, avatarUrl: 'https://picsum.photos/seed/8/120/160', passCompletionRate: 90, tackles: 4, distanceCovered: 11000, energyLevel: 70, onBench: false },
  { id: 9, playerName: 'M. Salah', position: 'RW', jerseyNumber: 11, avatarUrl: 'https://picsum.photos/seed/9/120/160', passCompletionRate: 78, tackles: 1, distanceCovered: 8500, energyLevel: 80, onBench: false },
  { id: 10, playerName: 'D. Núñez', position: 'ST', jerseyNumber: 9, avatarUrl: 'https://picsum.photos/seed/10/120/160', passCompletionRate: 65, tackles: 2, distanceCovered: 9100, energyLevel: 78, onBench: false },
  { id: 11, playerName: 'L. Díaz', position: 'LW', jerseyNumber: 7, avatarUrl: 'https://picsum.photos/seed/11/120/160', passCompletionRate: 81, tackles: 2, distanceCovered: 9500, energyLevel: 60, onBench: false },

  // Bench Players
  { id: 12, playerName: 'C. Kelleher', position: 'GK', jerseyNumber: 62, avatarUrl: 'https://picsum.photos/seed/12/120/160', passCompletionRate: 80, tackles: 0, distanceCovered: 0, energyLevel: 100, onBench: true },
  { id: 13, playerName: 'J. Gomez', position: 'DEF', jerseyNumber: 2, avatarUrl: 'https://picsum.photos/seed/13/120/160', passCompletionRate: 84, tackles: 0, distanceCovered: 0, energyLevel: 100, onBench: true },
  { id: 14, playerName: 'H. Elliott', position: 'MID', jerseyNumber: 19, avatarUrl: 'https://picsum.photos/seed/14/120/160', passCompletionRate: 87, tackles: 0, distanceCovered: 0, energyLevel: 100, onBench: true },
  { id: 15, playerName: 'C. Jones', position: 'MID', jerseyNumber: 17, avatarUrl: 'https://picsum.photos/seed/15/120/160', passCompletionRate: 91, tackles: 0, distanceCovered: 0, energyLevel: 100, onBench: true },
  { id: 16, playerName: 'C. Gakpo', position: 'FWD', jerseyNumber: 18, avatarUrl: 'https://picsum.photos/seed/16/120/160', passCompletionRate: 79, tackles: 0, distanceCovered: 0, energyLevel: 100, onBench: true },
  { id: 17, playerName: 'D. Jota', position: 'FWD', jerseyNumber: 20, avatarUrl: 'https://picsum.photos/seed/17/120/160', passCompletionRate: 82, tackles: 0, distanceCovered: 0, energyLevel: 100, onBench: true },
];

export const formations: Formations = {
  "4-3-3": { FWD: 3, MID: 3, DEF: 4, GK: 1 },
  "4-4-2": { FWD: 2, MID: 4, DEF: 4, GK: 1 },
  "3-5-2": { FWD: 2, MID: 5, DEF: 3, GK: 1 },
  "4-3-2-1": { FWD: 1, AM: 2, MID: 3, DEF: 4, GK: 1 },
};
