
"use client";

import { useState, useEffect, useRef } from "react";
import type { Player } from "@/lib/types";
import { initialPlayers, formations } from "@/lib/data";
import { TeamRoster } from "@/components/team-roster";
import { SubstitutionBench } from "@/components/substitution-bench";
import { SubstitutionSuggestionTool } from "@/components/substitution-suggestion-tool";
import { ChevronDown, ShieldCheck, Download, FileImage, FileText, Video } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Formation } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { FormationIcon } from "@/components/formation-icon";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { AuthButton } from "@/components/auth-button";
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';


export default function Home() {
  const [players, setPlayers] = useState<Player[]>(initialPlayers);
  const [formation, setFormation] = useState<Formation>("4-3-3");
  const [isClient, setIsClient] = useState(false);
  const { toast } = useToast();
  const rosterRef = useRef<HTMLDivElement>(null);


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

  const handleDownload = async (format: 'jpg' | 'pdf') => {
    if (!rosterRef.current) {
        toast({ title: "Error", description: "Could not find the roster element to capture.", variant: "destructive" });
        return;
    }
    toast({ title: "Generating Download", description: `Creating your ${format.toUpperCase()} file...` });

    try {
        const canvas = await html2canvas(rosterRef.current, { 
            useCORS: true,
            backgroundColor: null, // Use transparent background
            scale: 2 // Increase scale for better quality
        });
        
        const imgData = canvas.toDataURL('image/png');

        if (format === 'jpg') {
            const link = document.createElement('a');
            link.download = `formation-${formation}.jpg`;
            link.href = imgData;
            link.click();
        } else if (format === 'pdf') {
            const pdf = new jsPDF({
                orientation: 'landscape',
                unit: 'px',
                format: [canvas.width, canvas.height]
            });
            pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
            pdf.save(`formation-${formation}.pdf`);
        }
    } catch (error) {
        console.error("Failed to generate download:", error);
        toast({ title: "Download Failed", description: "An error occurred while generating the file.", variant: "destructive" });
    }
  };

  const handleVideoGeneration = () => {
    toast({
        title: "Coming Soon!",
        description: "Video generation is not yet available but will be in a future update.",
    });
  };


  return (
    <div className="bg-background min-h-screen">
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-14 items-center justify-between space-x-2 px-4 sm:h-16 sm:space-x-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 sm:space-x-4">
            <ShieldCheck className="h-7 w-7 text-primary sm:h-8 sm:w-8" />
            <h1 className="text-xl sm:text-2xl font-bold tracking-tighter text-foreground">
              Field Commander
            </h1>
          </div>
          <AuthButton />
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col space-y-8">
            <div className="space-y-6">
                <div className="flex items-center justify-between flex-wrap gap-2">
                    <h2 className="text-lg sm:text-xl font-semibold">Team Formation</h2>
                    <div className="flex items-center gap-2">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" size="sm" className="h-9">
                                    <FormationIcon formation={formations[formation]} className="h-6 w-8 mr-2" />
                                    <span>{formation}</span>
                                    <ChevronDown className="h-4 w-4 ml-2" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-80 p-2">
                                <ScrollArea className="w-full whitespace-nowrap relative">
                                    <div className="flex w-max space-x-2 pb-2">
                                        {(Object.keys(formations) as Formation[]).map(f => (
                                            <DropdownMenuItem 
                                                key={f} 
                                                onSelect={() => handleFormationChange(f)} 
                                                className={cn("p-0 focus:bg-transparent cursor-pointer rounded-lg overflow-hidden", formation === f && "ring-2 ring-primary")}
                                            >
                                                <div 
                                                    className="p-2 w-32 flex flex-col items-center justify-center text-center transition-all duration-200 h-full relative"
                                                    style={{ 
                                                        background: 'radial-gradient(ellipse at center, #4a7d4a, #3a5d3b)',
                                                    }}
                                                >
                                                    <div className="absolute inset-0 opacity-20 pointer-events-none">
                                                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[50%] border-2 border-white rounded-full"></div>
                                                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white rounded-full"></div>
                                                      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white"></div>
                                                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[25%] border-x-2 border-b-2 border-white rounded-b-lg"></div>
                                                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] h-[25%] border-x-2 border-t-2 border-white rounded-t-lg"></div>
                                                    </div>
                                                    <FormationIcon formation={formations[f]} className="h-12 w-16 mb-2 bg-transparent border-none" />
                                                    <p className="text-sm font-semibold text-white z-10">{f}</p>
                                                </div>
                                            </DropdownMenuItem>
                                        ))}
                                    </div>
                                    <ScrollBar orientation="horizontal" />
                                </ScrollArea>
                            </DropdownMenuContent>
                        </DropdownMenu>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" size="icon" className="h-9 w-9">
                                    <Download className="h-4 w-4" />
                                    <span className="sr-only">Print As</span>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem onSelect={() => handleDownload('jpg')}>
                                    <FileImage className="mr-2 h-4 w-4" />
                                    <span>Download as JPG</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => handleDownload('pdf')}>
                                    <FileText className="mr-2 h-4 w-4" />
                                    <span>Download as PDF</span>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onSelect={handleVideoGeneration}>
                                    <Video className="mr-2 h-4 w-4" />
                                    <span>Generate Video</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>

              {isClient ? (
                <TeamRoster
                  ref={rosterRef}
                  players={onFieldPlayers}
                  onPlayerDrop={handlePlayerDrop}
                  formation={formations[formation]}
                />
              ) : (
                <Skeleton className="w-full aspect-[1.4/1] md:aspect-[1.5/1]" />
              )}
              
              <SubstitutionBench
                  players={benchPlayers}
              />
            </div>
            <div className="">
              {isClient ? (
                <SubstitutionSuggestionTool allPlayers={players} />
              ) : (
                <Skeleton className="h-full w-full" />
              )}
            </div>
        </div>
      </main>
    </div>
  );
}

    