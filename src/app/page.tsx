
"use client";

import { useState, useEffect } from "react";
import type { Player } from "@/lib/types";
import { initialPlayers, formations } from "@/lib/data";
import { TeamRoster } from "@/components/team-roster";
import { SubstitutionBench } from "@/components/substitution-bench";
import { SubstitutionSuggestionTool } from "@/components/substitution-suggestion-tool";
import { ShieldCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Formation } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const [players, setPlayers] = useState<Player[]>(initialPlayers);
  const [formation, setFormation] = useState<Formation>("4-3-3");
  const [isClient, setIsClient] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const onFieldPlayers = players.filter((p) => !p.onBench);
  const benchPlayers = players.filter((p) => p.onBench);

  const handlePlayerDrop = (draggedPlayerId: number, targetPlayerId: number) => {
    const draggedPlayer = players.find(p => p.id === draggedPlayerId);
    const targetPlayer = players.find(p => p.id === targetPlayerId);

    if (!draggedPlayer || !targetPlayer || !draggedPlayer.onBench || targetPlayer.onBench) {
      toast({
        title: "Invalid Substitution",
        description: "You can only substitute a bench player for a field player.",
        variant: "destructive",
      });
      return;
    }

    setPlayers((currentPlayers) =>
      currentPlayers.map((p) => {
        if (p.id === targetPlayer.id) return { ...p, onBench: true };
        if (p.id === draggedPlayer.id) return { ...p, onBench: false };
        return p;
      })
    );
    
    toast({
        title: "Substitution Made",
        description: `${draggedPlayer.playerName} is now on the field.`,
        variant: "default",
      })
  };

  const handleFormationChange = (newFormation: Formation) => {
    setFormation(newFormation);
    toast({
      title: "Formation Changed",
      description: `Switched to ${newFormation} formation.`,
    });
  };


  return (
    <div className="bg-background min-h-screen">
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center space-x-4 px-4 sm:px-6 lg:px-8">
          <ShieldCheck className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold tracking-tighter text-foreground">
            Field Commander
          </h1>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 md:gap-8">
          <div className="md:col-span-2 space-y-8">
            <div className="flex justify-end items-center gap-4">
              <label htmlFor="formation-select" className="text-sm font-medium">Formation</label>
              <Select onValueChange={(value) => handleFormationChange(value as Formation)} defaultValue={formation}>
                <SelectTrigger id="formation-select" className="w-[120px]">
                  <SelectValue placeholder="Select..." />
                </SelectTrigger>
                <SelectContent>
                  {Object.keys(formations).map(f => (
                    <SelectItem key={f} value={f}>{f}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {isClient ? (
              <TeamRoster
                players={onFieldPlayers}
                onPlayerDrop={handlePlayerDrop}
                formation={formations[formation]}
              />
            ) : (
              <Skeleton className="aspect-video w-full" />
            )}
            <SubstitutionBench
                players={benchPlayers}
            />
          </div>

          <div className="space-y-8 mt-8 md:mt-0">
             {isClient ? (
              <SubstitutionSuggestionTool allPlayers={players} />
            ) : (
              <Skeleton className="h-64 w-full" />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
