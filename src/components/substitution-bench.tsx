"use client";

import type { Player } from "@/lib/types";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Card } from "./ui/card";

interface SubstitutionBenchProps {
  players: Player[];
  onPlayerClick: (player: Player) => void;
  selectedPlayerId: number | null;
}

export function SubstitutionBench({
  players,
  onPlayerClick,
  selectedPlayerId,
}: SubstitutionBenchProps) {
  return (
    <div className="container mx-auto p-4">
      <div className="flex items-center gap-4 overflow-x-auto pb-4">
        {players.map((player) => (
          <div
            key={player.id}
            onClick={() => onPlayerClick(player)}
            className="flex-shrink-0"
          >
            <Card
              className={cn(
                "w-32 h-36 p-2 flex flex-col items-center justify-center text-center transition-all duration-200 cursor-pointer hover:bg-accent/20",
                selectedPlayerId === player.id
                  ? "ring-2 ring-accent scale-105 bg-accent/10"
                  : "ring-1 ring-border"
              )}
            >
              <Image
                src={player.avatarUrl}
                alt={player.playerName}
                width={64}
                height={64}
                className="rounded-full border-2 border-primary/50"
                data-ai-hint="player avatar"
              />
              <p className="mt-2 text-sm font-semibold truncate w-full">{player.playerName}</p>
              <p className="text-xs text-muted-foreground">{player.position}</p>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
