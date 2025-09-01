"use client";

import type { MatchEvent } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowRightLeft, Goal, RectangleVertical } from "lucide-react";
import { cn } from "@/lib/utils";

interface MatchTimelineProps {
  events: MatchEvent[];
}

const eventIcons = {
  goal: Goal,
  "yellow-card": RectangleVertical,
  "red-card": RectangleVertical,
  substitution: ArrowRightLeft,
};

const eventColors = {
    goal: "text-green-400",
    "yellow-card": "text-yellow-400 fill-yellow-400/20",
    "red-card": "text-red-500 fill-red-500/20",
    substitution: "text-blue-400",
}

export function MatchTimeline({ events }: MatchTimelineProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Match Timeline</CardTitle>
        <CardDescription>Key events from the current match.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative space-y-6 pl-6 border-l-2 border-dashed border-border">
          {events.slice().reverse().map((event, index) => {
            const Icon = eventIcons[event.type];
            return (
              <div key={index} className="relative flex items-start gap-4">
                <div className="absolute -left-[35px] top-1.5 flex items-center justify-center">
                    <span className="absolute h-6 w-6 rounded-full bg-background"></span>
                    <Icon className={cn("h-5 w-5 z-10", eventColors[event.type])} />
                </div>
                <div>
                  <p className="font-mono text-sm text-muted-foreground">{event.time}</p>
                  <p className="font-medium">{event.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
