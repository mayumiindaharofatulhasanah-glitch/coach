
"use client";

import type { Player } from "@/lib/types";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { ScrollArea, ScrollBar } from "./ui/scroll-area";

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
      <CardContent className="p-4">
        <ScrollArea className="w-full whitespace-nowrap">
            <div className="flex w-max space-x-4">
                {players.map((player) => (
                  <div
                    key={player.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, player)}
                    className="flex-shrink-0 cursor-grab active:cursor-grabbing w-32"
                  >
                    <Card
                      className={cn(
                        "p-2 flex flex-col items-center justify-center text-center transition-all duration-200 h-full ring-1 ring-border"
                      )}
                    >
                      <Image
                        src={player.avatarUrl}
                        alt={player.playerName}
                        width={60}
                        height={80}
                        className="rounded-md border-2 border-primary/50 object-cover object-top"
                        data-ai-hint="player portrait"
                      />
                      <p className="mt-2 text-sm font-semibold truncate w-full">{player.playerName}</p>
                      <p className="text-xs text-muted-foreground">{player.position}</p>
                    </Card>
                  </div>
                ))}
            </div>
            <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
