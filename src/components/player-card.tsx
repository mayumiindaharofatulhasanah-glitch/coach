
"use client";

import type { Player } from "@/lib/types";
import { cn } from "@/lib/utils";
import React from "react";
import { Progress } from "@/components/ui/progress";

interface PlayerCardProps {
  player: Player;
  onDrop?: (draggedPlayerId: number, targetPlayerId: number) => void;
  isDropTarget?: boolean;
}

export function PlayerCard({ player, onDrop, isDropTarget }: PlayerCardProps) {

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const draggedPlayerId = parseInt(e.dataTransfer.getData("playerId"), 10);
    if (onDrop) {
      onDrop(draggedPlayerId, player.id);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault(); 
  };

  const getPositionGroup = (position: string) => {
    if (['GK'].includes(position)) return 'GK';
    if (['RB', 'LB', 'CB', 'RWB', 'LWB'].includes(position)) return 'DEF';
    if (['DM', 'CM', 'AM', 'RM', 'LM'].includes(position)) return 'MID';
    if (['RW', 'LW', 'ST', 'CF'].includes(position)) return 'FWD';
    return 'FWD';
  };

  const positionGroup = getPositionGroup(player.position);
  
  const positionColor: {[key:string]: string} = {
    'GK': 'hsl(var(--accent))',
    'DEF': 'hsl(var(--chart-2))',
    'MID': 'hsl(var(--chart-4))',
    'FWD': 'hsl(var(--chart-1))',
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      className={cn(
        "relative flex flex-col items-center justify-center w-20 h-24 text-center transition-all duration-300 ease-out",
        isDropTarget && "scale-110"
      )}
    >
        <div className={cn(
            "relative w-16 h-16 rounded-full flex items-center justify-center transition-all",
            "bg-card/80 backdrop-blur-sm ring-2",
            isDropTarget ? "ring-accent" : "ring-border"
        )}>
            <div 
                className="absolute inset-0.5 rounded-full"
                style={{
                    backgroundColor: positionColor[positionGroup] || 'hsl(var(--muted))',
                    opacity: 0.5
                }}
            />
             <div className="absolute w-full h-full rounded-full">
                <Progress value={player.energyLevel} className="h-full w-full rounded-full bg-transparent" 
                    style={{clipPath: 'circle(50% at 50% 50%)'}}
                    indicatorClassName={cn("opacity-30", 
                    player.energyLevel > 65 ? "bg-green-500" : player.energyLevel > 35 ? "bg-yellow-500" : "bg-red-500"
                )} />
             </div>
            <span className="relative font-bold text-lg z-10 text-primary-foreground">
                {player.position}
            </span>
            {isDropTarget && (
                <div className="absolute inset-0 bg-accent/50 rounded-full flex items-center justify-center pointer-events-none">
                    <p className="text-accent-foreground font-bold text-xs">SUB</p>
                </div>
            )}
        </div>
      <p className="font-semibold text-xs mt-2 truncate w-full bg-background/50 backdrop-blur-sm px-1 py-0.5 rounded">{player.playerName}</p>
    </div>
  );
}
