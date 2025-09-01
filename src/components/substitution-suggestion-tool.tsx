"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { getSubstitutionSuggestions } from "@/app/actions";
import { Loader2, Wand2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import type { Player, SubstitutionSuggestion } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface SubstitutionSuggestionToolProps {
  allPlayers: Player[];
}

export function SubstitutionSuggestionTool({
  allPlayers,
}: SubstitutionSuggestionToolProps) {
  const [matchSituation, setMatchSituation] = useState("We are drawing 1-1 with 20 minutes to go. The opponent is pressing high and we are struggling to maintain possession in midfield.");
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<SubstitutionSuggestion[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSuggestions([]);

    const playerStats = allPlayers.map(
      ({
        playerName,
        position,
        passCompletionRate,
        tackles,
        distanceCovered,
        energyLevel,
        onBench,
      }) => ({
        playerName,
        position,
        passCompletionRate,
        tackles,
        distanceCovered,
        energyLevel,
        onBench,
      })
    );

    const response = await getSubstitutionSuggestions({
      playerStats,
      matchSituation,
    });
    setIsLoading(false);

    if (response.success && response.data) {
      setSuggestions(response.data.substitutionSuggestions);
      setIsDialogOpen(true);
    } else {
      toast({
        title: "Error",
        description: response.error || "Failed to get suggestions.",
        variant: "destructive",
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wand2 className="text-primary" />
          AI Substitution Suggestions
        </CardTitle>
        <CardDescription>
          Describe the match situation to get tactical advice from your AI
          assistant.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            placeholder="e.g., We are winning 1-0 but our left-back looks tired..."
            value={matchSituation}
            onChange={(e) => setMatchSituation(e.target.value)}
            rows={4}
            className="bg-background"
          />
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              "Get Suggestions"
            )}
          </Button>
        </form>
      </CardContent>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px] md:max-w-lg lg:max-w-xl">
          <DialogHeader>
            <DialogTitle>AI Substitution Suggestions</DialogTitle>
            <DialogDescription>
              Based on the current match situation and player stats.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto">
            {suggestions.length > 0 ? (
                suggestions.map((suggestion, index) => (
                    <Alert key={index} className="bg-muted/50">
                        <AlertTitle className="font-bold">
                            OUT: {suggestion.playerOut} | IN: {suggestion.playerIn}
                        </AlertTitle>
                        <AlertDescription>{suggestion.reason}</AlertDescription>
                    </Alert>
                ))
            ) : (
                <p>No substitutions recommended at this time.</p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
