
"use client";

import type { Player } from "@/lib/types";
import { PlayerCard } from "./player-card";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import type { FormationLayout } from "@/lib/types";

interface TeamRosterProps {
  players: Player[];
  onPlayerDrop: (draggedPlayerId: number, targetPlayerId: number) => void;
  formation: FormationLayout;
}

const positionToGroup: {[key: string]: string} = {
  'GK': 'GK', 'RB': 'DEF', 'LB': 'DEF', 'CB': 'DEF', 'RWB': 'DEF', 'LWB': 'DEF',
  'DM': 'MID', 'CM': 'MID', 'RM': 'MID', 'LM': 'MID',
  'AM': 'AM',
  'RW': 'FWD', 'LW': 'FWD', 'ST': 'FWD', 'CF': 'FWD'
};


export function TeamRoster({ players, onPlayerDrop, formation }: TeamRosterProps) {

  const handleDrop = (draggedPlayerId: number, targetPlayerId: number) => {
    onPlayerDrop(draggedPlayerId, targetPlayerId);
  };
  
  const renderFormation = () => {
    const onFieldPlayerIds = new Set<number>();

    const getPlayersForGroup = (group: string, count: number = 0) => {
        let groupPlayers = players.filter(p => !onFieldPlayerIds.has(p.id) && positionToGroup[p.position] === group).slice(0, count);
        groupPlayers.forEach(p => onFieldPlayerIds.add(p.id));
        return groupPlayers;
    }
    
    const positionGroupOrder = ['FWD', 'AM', 'MID', 'DEF', 'GK'];
    const formationPlayers: {[key: string]: Player[]} = {
        GK: getPlayersForGroup('GK', formation.GK),
        DEF: getPlayersForGroup('DEF', formation.DEF),
        MID: getPlayersForGroup('MID', formation.MID),
        AM: getPlayersForGroup('AM', formation.AM),
        FWD: getPlayersForGroup('FWD', formation.FWD),
    };

    // Fill remaining spots with any available players
    positionGroupOrder.forEach(group => {
        const groupKey = group as keyof FormationLayout;
        if (!formation[groupKey]) return;
        while(formationPlayers[groupKey].length < formation[groupKey]!) {
            const nextPlayer = players.find(p => !onFieldPlayerIds.has(p.id));
            if(nextPlayer) {
                formationPlayers[groupKey].push(nextPlayer);
                onFieldPlayerIds.add(nextPlayer.id);
            } else {
                break;
            }
        }
    });

    return positionGroupOrder.map(group => {
      const groupPlayers = formationPlayers[group as keyof FormationLayout] || [];
      if (groupPlayers.length === 0) return null;

      return (
        <div key={group} className="flex justify-around items-center gap-2 py-2 h-1/4 w-full">
          {groupPlayers.map(player => (
            <div 
              key={player.id} 
              className="w-16 md:w-24 h-full flex items-center justify-center"
            >
              <PlayerCard 
                player={player}
                onDrop={handleDrop}
              />
            </div>
          ))}
        </div>
      );
    });
  };

  return (
    <Card className="bg-card/50 overflow-hidden">
        <CardHeader>
            <CardTitle>On The Field</CardTitle>
            <CardDescription>Drag players from the bench to substitute.</CardDescription>
        </CardHeader>
      <CardContent 
        className="p-2 sm:p-4"
        style={{ perspective: '1000px' }}
      >
        <div 
          className="p-2 sm:p-4 rounded-lg border-2 border-white/10 relative aspect-[1/1.5] md:aspect-[1.5/1] flex flex-col justify-around"
          style={{ 
            background: 'radial-gradient(ellipse at top, #4a7d4a, #3a5d3b)',
            transform: 'rotateX(25deg)',
            transformStyle: 'preserve-3d'
          }}
        >
            {/* Field Markings */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[25%] md:w-[25%] md:h-[40%] border-2 border-white rounded-full"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white rounded-full"></div>
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white"></div>
              
              {/* Goal areas */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[50%] h-[15%] border-x-2 border-b-2 border-white rounded-b-lg"></div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[50%] h-[15%] border-x-2 border-t-2 border-white rounded-t-lg"></div>

            </div>
            
            <div className="relative space-y-1 md:space-y-2 flex-1 flex flex-col justify-around items-center">
                {renderFormation()}
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
