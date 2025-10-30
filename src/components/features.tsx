"use client";

import { Box, Lock, Search, Settings, Sparkles } from "lucide-react";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { cn } from "@/lib/utils";

export function GlowingEffectDemo() {
  return (
    <ul className="grid grid-cols-2 grid-rows-2 gap-4 auto-rows-fr">
      {/* --- KNN --- */}
      <GridItem
        area="auto"
        icon={<Box className="h-5 w-5 text-blue-400" />}
        title="KNN Classifier"
        description={
          <div className="space-y-2 text-sm">
            <p>🤖 <strong>Model Type:</strong> Supervised (Classification)</p>
            <p>🎯 <strong>Accuracy:</strong> 92%</p>
            <p>🚦 <strong>Use:</strong> Predicts Low, Medium, or High traffic levels.</p>
          </div>
        }
      />

      {/* --- K-Means --- */}
      <GridItem
        area="auto"
        icon={<Settings className="h-5 w-5 text-purple-400" />}
        title="K-Means Clustering"
        description={
          <div className="space-y-2 text-sm">
            <p>📊 <strong>Model Type:</strong> Unsupervised (Clustering)</p>
            <p>🧭 <strong>Clusters:</strong> Free-Flowing, Moderate, Congested, Gridlocked</p>
            <p>🛰️ <strong>Purpose:</strong> Detects similar traffic behavior patterns.</p>
          </div>
        }
      />

      {/* --- Apriori --- */}
      <GridItem
        area="auto"
        icon={<Sparkles className="h-5 w-5 text-yellow-400" />}
        title="Apriori Algorithm"
        description={
          <div className="space-y-2 text-sm">
            <p>🔗 <strong>Model Type:</strong> Association Rule Mining</p>
            <p>🏆 <strong>Best Rule:</strong> High Rain → High Congestion</p>
            <p>📈 <strong>Confidence:</strong> 84% • <strong>Lift:</strong> 1.6</p>
          </div>
        }
      />

      {/* --- Scaler & Config --- */}
      <GridItem
        area="auto"
        icon={<Search className="h-5 w-5 text-teal-400" />}
        title="Scaler & Config"
        description={
          <div className="space-y-2 text-sm">
            <p>⚙️ <strong>Tool:</strong> StandardScaler</p>
            <p>🧩 <strong>Role:</strong> Normalizes features before model training.</p>
            <p>💾 <strong>Config:</strong> JSON-driven setup ensures consistent preprocessing.</p>
          </div>
        }
      />
    </ul>
  );
}



interface GridItemProps {
  area: string;
  icon: React.ReactNode;
  title: string;
  description: React.ReactNode;
}

const GridItem = ({ area, icon, title, description }: GridItemProps) => {
  return (
    <li className={cn("min-h-[14rem] list-none", area)}>
      <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-border p-2 md:rounded-[1.5rem] md:p-3">
        <GlowingEffect
          spread={40}
          glow={true}
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
          borderWidth={3}
        />
        <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] bg-background p-6 shadow-sm dark:shadow-[0px_0px_27px_0px_rgba(45,45,45,0.3)] md:p-6">
          <div className="relative flex flex-1 flex-col justify-between gap-3">
            <div className="w-fit rounded-lg border-[0.75px] border-border bg-muted p-2">
              {icon}
            </div>
            <div className="space-y-3">
              <h3 className="pt-0.5 text-xl leading-[1.375rem] font-semibold font-sans tracking-[-0.04em] md:text-2xl md:leading-[1.875rem] text-balance text-foreground">
                {title}
              </h3>
              <h2 className="[&_b]:md:font-semibold [&_strong]:md:font-semibold font-sans text-sm leading-[1.125rem] md:text-base md:leading-[1.375rem] text-muted-foreground">
                {description}
              </h2>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
};
