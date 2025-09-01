"use client";

import type { Player } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { BatteryMedium, Footprints, Shield, TrendingUp } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import React from "react";

interface PlayerCardProps {
  player: Player;
  onClick?: () => void;
  isSelected?: boolean;
}

export function PlayerCard({ player, onClick, isSelected }: PlayerCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { currentTarget: card } = e;
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    const rotateX = (y / height - 0.5) * -20;
    const rotateY = (x / width - 0.5) * 20;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
    }
  };

  return (
    <Card
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "bg-card/80 backdrop-blur-sm rounded-xl overflow-hidden transition-all duration-300 ease-out transform-style-preserve-3d",
        "hover:shadow-2xl hover:shadow-primary/20",
        isSelected ? "ring-2 ring-accent" : "ring-1 ring-border",
        onClick ? "cursor-pointer" : ""
      )}
    >
      <CardContent className="p-2 text-center">
        <Image
          src={player.avatarUrl}
          alt={player.playerName}
          width={48}
          height={48}
          className="rounded-full border-2 border-primary/50 mx-auto"
          data-ai-hint="player avatar"
        />
        <p className="font-bold text-sm mt-2 truncate">{player.playerName}</p>
        <p className="text-xs text-muted-foreground">{player.position}</p>
        <Progress value={player.energyLevel} className="h-1 mt-1" />
      </CardContent>
    </Card>
  );
}
