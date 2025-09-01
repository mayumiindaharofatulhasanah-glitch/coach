
"use client";

import type { Player } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import React from "react";
import { Badge } from "./ui/badge";

interface PlayerCardProps {
  player: Player;
  onDrop?: (draggedPlayerId: number, targetPlayerId: number) => void;
  isDropTarget?: boolean;
  rotationY?: number;
  rotationX?: number;
}

export function PlayerCard({ player, onDrop, isDropTarget, rotationY = 0, rotationX = 0 }: PlayerCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null);

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const draggedPlayerId = parseInt(e.dataTransfer.getData("playerId"), 10);
    if (onDrop) {
      onDrop(draggedPlayerId, player.id);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault(); // Necessary to allow dropping
  };

  const getPositionGroup = (position: string) => {
    if (['GK'].includes(position)) return 'GK';
    if (['RB', 'LB', 'CB', 'RWB', 'LWB'].includes(position)) return 'DEF';
    if (['DM', 'CM', 'AM', 'RM', 'LM'].includes(position)) return 'MID';
    if (['RW', 'LW', 'ST', 'CF'].includes(position)) return 'FWD';
    return 'FWD';
  };

  const positionGroup = getPositionGroup(player.position);

  return (
    <Card
      ref={cardRef}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      className={cn(
        "bg-card/80 backdrop-blur-sm rounded-xl overflow-hidden transition-all duration-300 ease-out",
        "hover:shadow-lg hover:shadow-primary/10",
        isDropTarget ? "ring-2 ring-accent" : "ring-1 ring-border",
        "relative group"
      )}
      style={{
        transform: `rotateX(${rotationX}deg) rotateY(${-rotationY}deg)`,
        transformStyle: "preserve-3d",
      }}
    >
        <div style={{ transform: `rotateY(0deg) rotateX(-${rotationX}deg)`}}>
      <CardContent className="p-2 text-center relative">
        <Image
          src={player.avatarUrl}
          alt={player.playerName}
          width={60}
          height={80}
          className="rounded-md border-2 border-primary/50 mx-auto object-cover object-top transition-transform duration-300 group-hover:scale-110"
          data-ai-hint="player portrait"
        />
        <Badge 
            variant="secondary" 
            className="absolute top-1 left-1 text-xs px-1 py-0"
            style={{
                backgroundColor: positionGroup === 'GK' ? 'hsl(var(--accent))' : positionGroup === 'DEF' ? 'hsl(var(--chart-2))' : positionGroup === 'MID' ? 'hsl(var(--chart-4))' : 'hsl(var(--chart-1))',
                color: 'hsl(var(--primary-foreground))'
            }}
        >
            {player.position}
        </Badge>
        <p className="font-bold text-sm mt-2 truncate">{player.playerName}</p>
        <p className="text-xs text-muted-foreground">#{player.jerseyNumber}</p>
        <div className="w-full px-2">
            <Progress value={player.energyLevel} className="h-1 mt-1" indicatorClassName={
                player.energyLevel > 65 ? "bg-green-500" : player.energyLevel > 35 ? "bg-yellow-500" : "bg-red-500"
            } />
        </div>
      </CardContent>
      </div>
      {isDropTarget && (
         <div className="absolute inset-0 bg-accent/30 rounded-xl flex items-center justify-center pointer-events-none">
            <p className="text-accent-foreground font-bold text-xs">SUB</p>
         </div>
      )}
    </Card>
  );
}
