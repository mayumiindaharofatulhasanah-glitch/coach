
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
import { FormationIcon } from "@/components/formation-icon";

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
        <div className="flex flex-col space-y-8">
          <div className="flex justify-end items-center gap-4">
            <label htmlFor="formation-select" className="text-sm font-medium">Formation</label>
            <Select onValueChange={(value) => handleFormationChange(value as Formation)} defaultValue={formation}>
              <SelectTrigger id="formation-select" className="w-[180px]">
                <SelectValue placeholder="Select..." />
              </SelectTrigger>
              <SelectContent>
                {(Object.keys(formations) as Formation[]).map(f => (
                  <SelectItem key={f} value={f}>
                    <div className="flex items-center gap-3">
                      <FormationIcon formation={formations[f]} className="h-5 w-8" />
                      <span>{f}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-grow lg:w-2/3 space-y-8">
              {isClient ? (
                <TeamRoster
                  players={onFieldPlayers}
                  onPlayerDrop={handlePlayerDrop}
                  formation={formations[formation]}
                />
              ) : (
                <Skeleton className="aspect-[1/1.5] md:aspect-[2/1] lg:aspect-[1/1.2] w-full" />
              )}
              
              <SubstitutionBench
                  players={benchPlayers}
              />
            </div>
            <div className="lg:w-1/3">
              {isClient ? (
                <SubstitutionSuggestionTool allPlayers={players} />
              ) : (
                <Skeleton className="h-64 w-full" />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
