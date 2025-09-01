
"use client";

import { useState } from "react";
import type { Player } from "@/lib/types";
import { PlayerCard } from "./player-card";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import type { FormationLayout } from "@/lib/types";
import { Button } from "./ui/button";
import { Rows3, View } from "lucide-react";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";


interface TeamRosterProps {
  players: Player[];
  onPlayerDrop: (draggedPlayerId: number, targetPlayerId: number) => void;
  formation: FormationLayout;
}

const positionGroupOrder = ['FWD', 'MID', 'DEF', 'GK'];
const positionToGroup: {[key: string]: string} = {
  'GK': 'GK', 'RB': 'DEF', 'LB': 'DEF', 'CB': 'DEF', 'RWB': 'DEF', 'LWB': 'DEF',
  'DM': 'MID', 'CM': 'MID', 'AM': 'MID', 'RM': 'MID', 'LM': 'MID',
  'RW': 'FWD', 'LW': 'FWD', 'ST': 'FWD', 'CF': 'FWD'
};


export function TeamRoster({ players, onPlayerDrop, formation }: TeamRosterProps) {
  const [dropTargetId, setDropTargetId] = useState<number | null>(null);
  const [is3dView, setIs3dView] = useState(true);

  const playersByGroup = players.reduce((acc, player) => {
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

  const renderFormation = () => {
    let playerIndex = 0;
    const onFieldPlayerIds = new Set<number>();

    const getPlayersForGroup = (group: string, count: number) => {
        let groupPlayers = players.filter(p => !onFieldPlayerIds.has(p.id) && positionToGroup[p.position] === group).slice(0, count);
        
        groupPlayers.forEach(p => onFieldPlayerIds.add(p.id));
        return groupPlayers;
    }

    const formationPlayers: {[key: string]: Player[]} = {
        FWD: getPlayersForGroup('FWD', formation.FWD),
        MID: getPlayersForGroup('MID', formation.MID),
        DEF: getPlayersForGroup('DEF', formation.DEF),
        GK: getPlayersForGroup('GK', formation.GK),
    }

    // Fill remaining spots with any available players
    positionGroupOrder.forEach(group => {
        const groupKey = group as keyof FormationLayout;
        while(formationPlayers[groupKey].length < formation[groupKey]) {
            const nextPlayer = players.find(p => !onFieldPlayerIds.has(p.id));
            if(nextPlayer) {
                formationPlayers[groupKey].push(nextPlayer);
                onFieldPlayerIds.add(nextPlayer.id);
            } else {
                break;
            }
        }
    })


    return positionGroupOrder.map(group => {
      const groupPlayers = formationPlayers[group as keyof FormationLayout] || [];
      if (groupPlayers.length === 0) return null;

      return (
        <div key={group} className="flex justify-around items-center gap-2 px-2 w-full">
          {groupPlayers.map(player => (
            <div 
              key={player.id} 
              className="w-24 md:w-32 z-10 transition-transform duration-300 hover:scale-105"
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
      );
    });
  };

  return (
    <Card className="bg-card/50 overflow-hidden" style={{ perspective: "1000px" }}>
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle>On The Field</CardTitle>
                <CardDescription>
                Drag players from the bench to substitute.
                </CardDescription>
            </div>
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" onClick={() => setIs3dView(!is3dView)}>
                            {is3dView ? <Rows3 /> : <View />}
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>{is3dView ? "Switch to 2D View" : "Switch to 3D View"}</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        </CardHeader>
      <CardContent 
        className={cn(
            "p-4 transition-transform duration-700 ease-in-out",
            is3dView ? "transform-gpu rotate-x-[65deg] scale-[0.8]" : "transform-gpu rotate-x-0"
        )}
        style={{ transformStyle: "preserve-3d" }}
        onDragLeave={handleDragLeaveField}
      >
        <div 
          className="bg-green-900/90 from-green-800 to-green-900 bg-gradient-to-br p-4 rounded-lg border-2 border-green-500/30 relative aspect-[3/4] md:aspect-video flex flex-col justify-around"
        >
            {/* Field Markings */}
            <div className="absolute inset-0">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 md:w-48 md:h-48 border-2 border-green-400/40 rounded-full"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-green-400/50 rounded-full"></div>
              <div className="absolute top-1/2 left-0 right-0 h-px bg-green-400/40"></div>
              <div className="absolute top-[18%] left-[15%] right-[15%] h-[15%] border-x-2 border-b-2 border-green-400/40 rounded-b-lg"></div>
              <div className="absolute bottom-[18%] left-[15%] right-[15%] h-[15%] border-x-2 border-t-2 border-green-400/40 rounded-t-lg"></div>
              <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-green-400/40"></div>
            </div>
            
            <div className="relative space-y-2 md:space-y-6 flex-1 flex flex-col justify-around items-center">
                {renderFormation()}
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
