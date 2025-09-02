
"use client";

import type { Player } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { ScrollArea, ScrollBar } from "./ui/scroll-area";
import { Badge } from "./ui/badge";
import Image from "next/image";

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
            <div className="flex w-max space-x-4 pb-4">
                {players.map((player) => (
                  <div
                    key={player.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, player)}
                    className="flex-shrink-0 cursor-grab active:cursor-grabbing"
                  >
                    <div
                      className="p-2 w-32 flex flex-col items-center justify-center text-center transition-all duration-200 h-full ring-1 ring-border rounded-lg bg-card hover:bg-muted"
                    >
                      <div className="relative w-16 h-20 rounded-md overflow-hidden mb-2">
                        <Image src={player.avatarUrl} alt={player.playerName} width={64} height={80} className="object-cover w-full h-full" />
                      </div>
                      <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="text-xs">{player.position}</Badge>
                          <p className="text-sm font-semibold truncate">{player.playerName}</p>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
            <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
