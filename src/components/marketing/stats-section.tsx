import { Users, Banknote, Globe2, Star } from "lucide-react";
import { StatisticCard } from "@/components/banking/statistic-card";

export function StatsSection() {
  return (
    <section className="bg-bg-muted py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          <StatisticCard
            icon={<Users className="size-5" />}
            value="2.4M+"
            label="Active customers"
            delay={0}
          />
          <StatisticCard
            icon={<Banknote className="size-5" />}
            value="€8.1B"
            label="Processed annually"
            delay={0.1}
          />
          <StatisticCard
            icon={<Globe2 className="size-5" />}
            value="42"
            label="Countries supported"
            delay={0.2}
          />
          <StatisticCard
            icon={<Star className="size-5" />}
            value="4.9/5"
            label="Average app rating"
            delay={0.3}
          />
        </div>
      </div>
    </section>
  );
}
