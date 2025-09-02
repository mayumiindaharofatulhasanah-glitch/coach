
"use client";

import type { Player } from "@/lib/types";
import { cn } from "@/lib/utils";
import React from "react";
import Image from "next/image";

interface PlayerCardProps {
  player: Player;
  onDrop?: (draggedPlayerId: number, targetPlayerId: number) => void;
}

export function PlayerCard({ player, onDrop }: PlayerCardProps) {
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
  
  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      className="relative flex flex-col items-center justify-center text-center transition-all duration-300 ease-out w-20"
      style={{ transform: 'rotateX(-25deg)'}}
    >
      <div
        className={cn(
          "relative w-16 h-20 rounded-lg flex items-center justify-center transition-all overflow-hidden",
          "bg-card/80 backdrop-blur-sm ring-1 ring-border",
          "shadow-lg"
        )}
      >
        <Image
          src={player.avatarUrl}
          alt={player.playerName}
          width={64}
          height={80}
          className="w-full h-full object-cover"
        />
      </div>
      <p className="font-semibold text-xs mt-1 truncate w-full bg-background/50 backdrop-blur-sm px-1 py-0.5 rounded">
        {player.playerName}
      </p>
    </div>
  );
}
