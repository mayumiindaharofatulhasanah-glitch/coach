
"use client";

import type { Player } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import React from "react";

interface PlayerCardProps {
  player: Player;
  onDrop?: (draggedPlayerId: number, targetPlayerId: number) => void;
  isDropTarget?: boolean;
}

export function PlayerCard({ player, onDrop, isDropTarget }: PlayerCardProps) {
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

  return (
    <Card
      ref={cardRef}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      className={cn(
        "bg-card/80 backdrop-blur-sm rounded-xl overflow-hidden transition-all duration-300 ease-out",
        "hover:shadow-lg hover:shadow-primary/10",
        isDropTarget ? "ring-2 ring-accent" : "ring-1 ring-border",
        "relative"
      )}
    >
      <CardContent className="p-2 text-center">
        <Image
          src={player.avatarUrl}
          alt={player.playerName}
          width={48}
          height={48}
          className="rounded-full border-2 border-primary/50 mx-auto"
          data-ai-hint="player avatar"
        />
        <p className="font-bold text-sm mt-2 truncate">{player.playerName}</p>
        <p className="text-xs text-muted-foreground">{player.position}</p>
        <Progress value={player.energyLevel} className="h-1 mt-1" />
      </CardContent>
      {isDropTarget && (
         <div className="absolute inset-0 bg-accent/30 rounded-xl flex items-center justify-center pointer-events-none">
            <p className="text-accent-foreground font-bold text-xs">SUB</p>
         </div>
      )}
    </Card>
  );
}
