
"use client";

import { useState } from "react";
import type { Player } from "@/lib/types";
import { PlayerCard } from "./player-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface TeamRosterProps {
  players: Player[];
  onPlayerDrop: (draggedPlayerId: number, targetPlayerId: number) => void;
}

const positionGroupOrder = ['FWD', 'MID', 'DEF', 'GK'];
const positionToGroup: {[key: string]: string} = {
  'GK': 'GK', 'RB': 'DEF', 'LB': 'DEF', 'CB': 'DEF',
  'DM': 'MID', 'CM': 'MID', 'AM': 'MID',
  'RW': 'FWD', 'LW': 'FWD', 'ST': 'FWD'
};


export function TeamRoster({ players, onPlayerDrop }: TeamRosterProps) {
  const [dropTargetId, setDropTargetId] = useState<number | null>(null);

  const groupedPlayers = players.reduce((acc, player) => {
    const group = positionToGroup[player.position] || 'MID';
    if (!acc[group]) acc[group] = [];
    acc[group].push(player);
    return acc;
  }, {} as Record<string, Player[]>);

  const handleDrop = (draggedPlayerId: number, targetPlayerId: number) => {
    onPlayerDrop(draggedPlayerId, targetPlayerId);
    setDropTargetId(null);
  };

  const handleDragOverPlayer = (e: React.DragEvent, playerId: number) => {
    e.preventDefault();
    setDropTargetId(playerId);
  };

  const handleDragLeaveField = (e: React.DragEvent) => {
    setDropTargetId(null);
  };

  return (
    <Card className="bg-card/50">
      <CardHeader>
        <CardTitle>On The Field</CardTitle>
        <CardDescription>
          Drag a player from the bench to substitute a player on the field.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-4">
        <div 
          className="bg-green-800/80 p-4 rounded-lg border-2 border-green-400/30 relative aspect-[3/4] md:aspect-video flex flex-col justify-around"
          onDragLeave={handleDragLeaveField}
        >
            {/* Field Markings */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 md:w-48 md:h-48 border-2 border-green-400/30 rounded-full"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-green-400/30 rounded-full"></div>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-px bg-green-400/30"></div>
            <div className="absolute top-0 left-0 right-0 h-1/2 border-b-2 border-green-400/30"></div>
            <div className="absolute top-0 left-[20%] right-[20%] h-[15%] border-x-2 border-b-2 border-green-400/30 rounded-b-lg"></div>
            <div className="absolute bottom-0 left-[20%] right-[20%] h-[15%] border-x-2 border-t-2 border-green-400/30 rounded-t-lg"></div>
            
            <div className="relative space-y-6 flex-1 flex flex-col justify-around">
                {positionGroupOrder.map(group => (
                    groupedPlayers[group] && (
                        <div key={group} className="flex justify-around items-center gap-2 px-2">
                            {groupedPlayers[group].map(player => (
                                <div 
                                  key={player.id} 
                                  className="w-24 md:w-32 z-10"
                                  onDragOver={(e) => handleDragOverPlayer(e, player.id)}
                                >
                                  <PlayerCard 
                                    player={player}
                                    onDrop={handleDrop}
                                    isDropTarget={dropTargetId === player.id}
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
