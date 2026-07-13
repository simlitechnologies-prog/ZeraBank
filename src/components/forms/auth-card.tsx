import { cn } from "@/lib/utils";

interface AuthCardProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export function AuthCard({ title, description, children, className }: AuthCardProps) {
  return (
    <div className={cn("w-full", className)}>
      <h1 className="font-display text-2xl font-extrabold text-primary sm:text-3xl">{title}</h1>
      {description && <p className="mt-2 text-sm text-text-muted">{description}</p>}
      <div className="mt-8">{children}</div>
    </div>
  );
}
