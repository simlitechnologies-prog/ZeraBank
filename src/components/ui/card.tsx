import * as React from "react";
import { cn } from "@/lib/utils";

function Card({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  variant?: "default" | "glass" | "elevated" | "outline";
}) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-lg)] bg-white text-primary",
        variant === "default" && "shadow-[var(--shadow-card)] border border-[var(--color-border)]",
        variant === "glass" && "glass shadow-[var(--shadow-soft)]",
        variant === "elevated" && "shadow-[var(--shadow-elevated)] border border-[var(--color-border)]",
        variant === "outline" && "border border-[var(--color-border)]",
        className
      )}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col gap-1 p-6 pb-4", className)} {...props} />;
}

function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn("text-lg font-bold text-primary", className)} {...props} />;
}

function CardDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("text-sm text-text-muted", className)} {...props} />;
}

function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-6 pt-0", className)} {...props} />;
}

function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex items-center p-6 pt-4", className)} {...props} />;
}

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
