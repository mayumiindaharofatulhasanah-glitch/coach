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
      <CardHeader className="flex flex-row items-center gap-4 p-4">
        <Image
          src={player.avatarUrl}
          alt={player.playerName}
          width={64}
          height={64}
          className="rounded-full border-2 border-primary/50"
          data-ai-hint="player avatar"
        />
        <div className="flex-1">
          <CardTitle className="text-lg font-bold leading-tight">
            {player.playerName}
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-primary">#{player.jerseyNumber}</span> | {player.position}
          </p>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0 space-y-3">
        <div className="text-xs space-y-2">
            <StatItem icon={BatteryMedium} label="Energy" value={player.energyLevel} />
            <StatItem icon={TrendingUp} label="Pass %" value={player.passCompletionRate} />
            <StatItem icon={Shield} label="Tackles" value={player.tackles} maxValue={10} />
            <StatItem icon={Footprints} label="Distance" value={player.distanceCovered} maxValue={14000} isDistance />
        </div>
      </CardContent>
    </Card>
  );
}

function StatItem({ icon: Icon, label, value, maxValue = 100, isDistance = false }: {
    icon: React.ElementType,
    label: string,
    value: number,
    maxValue?: number,
    isDistance?: boolean
}) {
    const displayValue = isDistance ? `${(value / 1000).toFixed(1)}km` : value;
    const progressValue = (value / maxValue) * 100;
    
    let progressColor = "bg-primary";
    if (label === "Energy") {
        if (progressValue < 30) progressColor = "bg-destructive";
        else if (progressValue < 60) progressColor = "bg-yellow-500";
    }

    return (
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-muted-foreground" />
          <span className="w-16 shrink-0 text-muted-foreground">{label}</span>
          <div className="flex-1">
            <Progress value={progressValue} className="h-2" indicatorClassName={progressColor} />
          </div>
          <span className="w-12 text-right font-mono text-foreground">{displayValue}</span>
        </div>
    );
}

const ProgressIndicator = Progress.Indicator
