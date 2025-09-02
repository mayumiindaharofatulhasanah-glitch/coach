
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
  'DM': 'MID', 'CM': 'MID', 'AM': 'MID', 'RM': 'MID', 'LM': 'MID',
  'RW': 'FWD', 'LW': 'FWD', 'ST': 'FWD', 'CF': 'FWD'
};


export function TeamRoster({ players, onPlayerDrop, formation }: TeamRosterProps) {

  const handleDrop = (draggedPlayerId: number, targetPlayerId: number) => {
    onPlayerDrop(draggedPlayerId, targetPlayerId);
  };
  
  const renderFormation = () => {
    const onFieldPlayerIds = new Set<number>();

    const getPlayersForGroup = (group: string, count: number) => {
        let groupPlayers = players.filter(p => !onFieldPlayerIds.has(p.id) && positionToGroup[p.position] === group).slice(0, count);
        groupPlayers.forEach(p => onFieldPlayerIds.add(p.id));
        return groupPlayers;
    }
    
    const positionGroupOrder = ['GK', 'DEF', 'MID', 'FWD'];
    const formationPlayers: {[key: string]: Player[]} = {
        GK: getPlayersForGroup('GK', formation.GK),
        DEF: getPlayersForGroup('DEF', formation.DEF),
        MID: getPlayersForGroup('MID', formation.MID),
        FWD: getPlayersForGroup('FWD', formation.FWD),
    };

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
    });

    return positionGroupOrder.map(group => {
      const groupPlayers = formationPlayers[group as keyof FormationLayout] || [];
      if (groupPlayers.length === 0) return null;

      return (
        <div key={group} className="flex flex-col justify-around items-center gap-2 px-2 w-1/4 h-full">
          {groupPlayers.map(player => (
            <div 
              key={player.id} 
              className="w-full h-24 flex items-center justify-center"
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
      >
        <div 
          className="bg-[#3A5D3B] p-2 sm:p-4 rounded-lg border-2 border-white/10 relative aspect-[1/1.5] md:aspect-[16/9] flex justify-around"
          style={{ background: 'radial-gradient(circle, #4a7d4a, #3a5d3b)' }}
        >
            {/* Field Markings */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[25%] md:w-[20%] md:h-[40%] border-2 border-white rounded-full"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white rounded-full"></div>
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white"></div>
              
              {/* Goal areas */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 h-[30%] w-[12%] border-y-2 border-r-2 border-white rounded-r-lg"></div>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 h-[30%] w-[12%] border-y-2 border-l-2 border-white rounded-l-lg"></div>

            </div>
            
            <div className="relative space-x-1 md:space-x-2 flex-1 flex justify-around items-center">
                {renderFormation()}
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
