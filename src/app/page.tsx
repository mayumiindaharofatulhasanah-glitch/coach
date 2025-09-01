"use client";

import { useState } from "react";
import type { Player } from "@/lib/types";
import { initialPlayers, matchEvents as initialMatchEvents } from "@/lib/data";
import { TeamRoster } from "@/components/team-roster";
import { SubstitutionBench } from "@/components/substitution-bench";
import { MatchTimeline } from "@/components/match-timeline";
import { SubstitutionSuggestionTool } from "@/components/substitution-suggestion-tool";
import { Dna } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [players, setPlayers] = useState<Player[]>(initialPlayers);
  const [matchEvents, setMatchEvents] = useState(initialMatchEvents);
  const [selectedBenchPlayer, setSelectedBenchPlayer] = useState<Player | null>(
    null
  );
  const { toast } = useToast();

  const onFieldPlayers = players.filter((p) => !p.onBench);
  const benchPlayers = players.filter((p) => p.onBench);

  const handleSelectBenchPlayer = (player: Player) => {
    setSelectedBenchPlayer((current) => (current?.id === player.id ? null : player));
  };

  const handleSelectFieldPlayer = (fieldPlayer: Player) => {
    if (!selectedBenchPlayer) {
      toast({
        title: "Select a player from the bench first.",
        variant: "default",
      })
      return;
    }

    if (!selectedBenchPlayer.onBench || fieldPlayer.onBench) return;

    setPlayers((currentPlayers) =>
      currentPlayers.map((p) => {
        if (p.id === fieldPlayer.id) return { ...p, onBench: true };
        if (p.id === selectedBenchPlayer.id) return { ...p, onBench: false };
        return p;
      })
    );
    
    setMatchEvents(prevEvents => [
        ...prevEvents,
        {
            time: "72'",
            type: "substitution",
            description: `${selectedBenchPlayer.playerName} IN, ${fieldPlayer.playerName} OUT`
        }
    ]);

    toast({
        title: "Substitution Made",
        description: `${selectedBenchPlayer.playerName} is now on the field.`,
        variant: "default",
      })

    setSelectedBenchPlayer(null);
  };

  return (
    <div className="bg-background min-h-screen">
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center space-x-4 px-4 sm:px-6 lg:px-8">
          <Dna className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold tracking-tighter text-foreground">
            Field Commander
          </h1>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-8">
          <div className="lg:col-span-2">
            <TeamRoster
              players={onFieldPlayers}
              onPlayerClick={handleSelectFieldPlayer}
              selectedPlayerId={null}
            />
          </div>

          <div className="space-y-8 mt-8 lg:mt-0">
            <SubstitutionSuggestionTool allPlayers={players} />
            <MatchTimeline events={matchEvents} />
          </div>
        </div>
      </main>

      <footer className="sticky bottom-0 z-40 w-full border-t bg-background/95 backdrop-blur">
        <SubstitutionBench
          players={benchPlayers}
          onPlayerClick={handleSelectBenchPlayer}
          selectedPlayerId={selectedBenchPlayer?.id ?? null}
        />
      </footer>
    </div>
  );
}
