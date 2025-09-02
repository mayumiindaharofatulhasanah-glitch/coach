
import type { FormationLayout } from "@/lib/types";
import { cn } from "@/lib/utils";

interface FormationIconProps {
  formation: FormationLayout;
  className?: string;
}

const positionOrder: (keyof FormationLayout)[] = ['FWD', 'AM', 'MID', 'DEF', 'GK'];

export function FormationIcon({ formation, className }: FormationIconProps) {
  return (
    <div className={cn("flex flex-col justify-around items-center bg-muted/20 p-1 rounded-sm border border-border/50", className)}>
      {positionOrder.map(group => {
        const count = formation[group] || 0;
        if (count === 0) return null;
        
        return (
          <div key={group} className="flex-1 flex w-full justify-around items-center">
            {Array.from({ length: count }).map((_, i) => (
              <div key={i} className="w-1 h-1 bg-foreground rounded-full" />
            ))}
          </div>
        )
      })}
    </div>
  );
}
