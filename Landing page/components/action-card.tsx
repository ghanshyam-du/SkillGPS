"use client";

import { Button } from "@/components/ui/button";
import type { LucideIcon } from "lucide-react";

interface ActionCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  onClick: () => void;
}

export function ActionCard({
  icon: Icon,
  title,
  description,
  onClick,
}: ActionCardProps) {
  return (
    <Button
      variant="outline"
      onClick={onClick}
      className="group h-auto p-6 flex flex-col items-start gap-3 bg-card hover:bg-secondary border-border hover:border-accent transition-all duration-200 rounded-xl w-full overflow-hidden"
    >
      <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-secondary group-hover:bg-accent/20 transition-colors shrink-0">
        <Icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors" />
      </div>
      <div className="text-left w-full min-w-0">
        <h3 className="font-semibold text-card-foreground text-base wrap-break-word">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm mt-1 wrap-break-word">{description}</p>
      </div>
    </Button>
  );
}
