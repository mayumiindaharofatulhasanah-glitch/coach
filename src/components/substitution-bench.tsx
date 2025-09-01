"use client";

import type { Player } from "@/lib/types";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";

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
    <Card>
      <CardHeader>
        <CardTitle>Bench</CardTitle>
        <CardDescription>Select a player to sub in.</CardDescription>
      </CardHeader>
      <div className="p-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-2">
        {players.map((player) => (
          <div
            key={player.id}
            onClick={() => onPlayerClick(player)}
            className="flex-shrink-0"
          >
            <Card
              className={cn(
                "p-2 flex flex-col items-center justify-center text-center transition-all duration-200 cursor-pointer hover:bg-accent/20 h-full",
                selectedPlayerId === player.id
                  ? "ring-2 ring-accent scale-105 bg-accent/10"
                  : "ring-1 ring-border"
              )}
            >
              <Image
                src={player.avatarUrl}
                alt={player.playerName}
                width={48}
                height={48}
                className="rounded-full border-2 border-primary/50"
                data-ai-hint="player avatar"
              />
              <p className="mt-2 text-sm font-semibold truncate w-full">{player.playerName}</p>
              <p className="text-xs text-muted-foreground">{player.position}</p>
            </Card>
          </div>
        ))}
      </div>
    </Card>
  );
}
