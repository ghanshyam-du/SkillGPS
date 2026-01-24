"use client";

import { Button } from "@/components/ui/button";
import { Compass } from "lucide-react";
import Link from 'next/link';

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-accent">
              <Compass className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xl font-semibold text-primary-foreground">
              SkillGPS
            </span>
          </div>

          {/* CTA Button */}
          <Button
            className="bg-accent text-primary hover:bg-accent/90 font-medium"
            onClick={() => alert("Get Started clicked!")}
          >
            Get Started
          </Button>
        </div>
      </div>
    </header>
  );
}
