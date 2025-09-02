
"use client";

import { useState, useEffect } from "react";
import type { Player } from "@/lib/types";
import { initialPlayers, formations } from "@/lib/data";
import { TeamRoster } from "@/components/team-roster";
import { SubstitutionBench } from "@/components/substitution-bench";
import { SubstitutionSuggestionTool } from "@/components/substitution-suggestion-tool";
import { ShieldCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Formation } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { FormationIcon } from "@/components/formation-icon";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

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
        <div className="max-w-7xl mx-auto flex h-16 items-center space-x-4 px-4 sm:px-6 lg:px-8">
          <ShieldCheck className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold tracking-tighter text-foreground">
            Field Commander
          </h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col space-y-8">
          
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-grow lg:w-3/4 space-y-4">
              <div className="flex items-center justify-center gap-2 md:gap-4 p-2 rounded-lg bg-card border">
                {(Object.keys(formations) as Formation[]).map(f => (
                  <Button
                    key={f}
                    variant={formation === f ? "default" : "ghost"}
                    onClick={() => handleFormationChange(f)}
                    className="flex-col md:flex-row h-auto md:h-10 gap-2 md:gap-3 px-3 py-2"
                  >
                    <FormationIcon formation={formations[f]} className="h-8 w-10 md:h-6 md:w-8" />
                    <span className="text-xs md:text-sm">{f}</span>
                  </Button>
                ))}
              </div>

              {isClient ? (
                <TeamRoster
                  players={onFieldPlayers}
                  onPlayerDrop={handlePlayerDrop}
                  formation={formations[formation]}
                />
              ) : (
                <Skeleton className="aspect-[1/1.5] md:aspect-[2/1] lg:aspect-[1.5/1] w-full" />
              )}
              
              <SubstitutionBench
                  players={benchPlayers}
              />
            </div>
            <div className="lg:w-1/4">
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

