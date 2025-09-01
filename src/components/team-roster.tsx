"use client";

import type { Player } from "@/lib/types";
import { PlayerCard } from "./player-card";

interface TeamRosterProps {
  players: Player[];
  onPlayerClick: (player: Player) => void;
  selectedPlayerId: number | null;
}

// Simplified formation layout
const formation: { [key: string]: string } = {
  GK: "col-start-3 col-span-2",
  CB: "col-start-2 col-span-4",
  RB: "col-start-5 col-span-2",
  LB: "col-start-1 col-span-2",
  DM: "col-start-2 col-span-4",
  CM: "col-start-2 col-span-4",
  RW: "col-start-5 col-span-2",
  LW: "col-start-1 col-span-2",
  ST: "col-start-3 col-span-2",
};

const positionGroupOrder = ['GK', 'DEF', 'MID', 'FWD'];
const positionToGroup: {[key: string]: string} = {
  'GK': 'GK', 'RB': 'DEF', 'LB': 'DEF', 'CB': 'DEF',
  'DM': 'MID', 'CM': 'MID', 'AM': 'MID',
  'RW': 'FWD', 'LW': 'FWD', 'ST': 'FWD'
};


export function TeamRoster({ players, onPlayerClick, selectedPlayerId }: TeamRosterProps) {

  const groupedPlayers = players.reduce((acc, player) => {
    const group = positionToGroup[player.position] || 'MID';
    if (!acc[group]) acc[group] = [];
    acc[group].push(player);
    return acc;
  }, {} as Record<string, Player[]>);

  return (
    <Card className="bg-card/50">
      <CardHeader>
        <CardTitle>On The Field</CardTitle>
        <CardDescription>
          This is your current lineup. Select a player to view details or click a player on the bench to initiate a substitution.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-4">
        <div className="bg-[url('https://www.transparenttextures.com/patterns/clean-gray-paper.png')] bg-blend-multiply bg-center bg-cover bg-green-900/50 p-4 rounded-lg border-2 border-green-400/20 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/60"></div>
            <div className="relative space-y-6">
                {positionGroupOrder.map(group => (
                    groupedPlayers[group] && (
                        <div key={group} className="flex justify-around items-center gap-4">
                            {groupedPlayers[group].map(player => (
                                <div key={player.id} className="w-full md:w-1/3 lg:w-1/4">
                                  <PlayerCard 
                                    player={player}
                                    onClick={() => onPlayerClick(player)}
                                    isSelected={selectedPlayerId === player.id}
                                  />
                                </div>
                            ))}
                        </div>
                    )
                ))}
            </div>
        </div>
      </CardContent>
    </Card>
  );
}

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
