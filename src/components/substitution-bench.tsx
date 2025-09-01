
"use client";

import type { Player } from "@/lib/types";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";

interface SubstitutionBenchProps {
  players: Player[];
}

export function SubstitutionBench({
  players,
}: SubstitutionBenchProps) {

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, player: Player) => {
    e.dataTransfer.setData("playerId", player.id.toString());
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Bench</CardTitle>
        <CardDescription>Drag a player onto the field to substitute.</CardDescription>
      </CardHeader>
      <div className="p-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2">
        {players.map((player) => (
          <div
            key={player.id}
            draggable
            onDragStart={(e) => handleDragStart(e, player)}
            className="flex-shrink-0 cursor-grab active:cursor-grabbing"
          >
            <Card
              className={cn(
                "p-2 flex flex-col items-center justify-center text-center transition-all duration-200 h-full ring-1 ring-border"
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
