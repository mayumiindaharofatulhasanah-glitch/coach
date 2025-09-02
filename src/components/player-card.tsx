
"use client";

import type { Player } from "@/lib/types";
import { cn } from "@/lib/utils";
import React from "react";
import Image from "next/image";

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

  const positionColor: { [key: string]: string } = {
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
      <div
        className={cn(
          "relative w-16 h-16 rounded-full flex items-center justify-center transition-all overflow-hidden",
          "bg-card/80 backdrop-blur-sm ring-2",
          isDropTarget ? "ring-primary" : "ring-border",
          "shadow-lg"
        )}
        style={{ borderColor: positionColor[positionGroup] }}
      >
        <Image
          src={player.avatarUrl}
          alt={player.playerName}
          width={64}
          height={64}
          className="w-full h-full object-cover"
        />

        {isDropTarget && (
          <div className="absolute inset-0 bg-primary/70 flex items-center justify-center pointer-events-none">
            <p className="text-primary-foreground font-bold text-xs">SUB</p>
          </div>
        )}
      </div>
      <p className="font-semibold text-xs mt-2 truncate w-full bg-background/50 backdrop-blur-sm px-1 py-0.5 rounded">
        {player.playerName}
      </p>
    </div>
  );
}
