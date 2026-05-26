import type { LucideIcon } from "lucide-react";

type FeatureCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <article className="glass rounded-lg p-6">
      <div className="grid size-12 place-items-center rounded-md bg-neon text-ink">
        <Icon size={24} />
      </div>
      <h3 className="mt-5 text-xl font-black text-white">{title}</h3>
      <p className="mt-3 leading-7 text-emerald-50/70">{description}</p>
    </article>
  );
}
