import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-md)] text-sm font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-secondary text-white shadow-[0_4px_14px_-2px_rgba(37,99,235,0.4)] hover:bg-secondary-dark hover:shadow-[0_6px_20px_-2px_rgba(37,99,235,0.5)] active:scale-[0.98]",
        dark:
          "bg-primary text-white shadow-[var(--shadow-card)] hover:bg-primary-light active:scale-[0.98]",
        accent:
          "bg-accent text-primary shadow-[0_4px_14px_-2px_rgba(56,189,248,0.4)] hover:bg-accent-dark active:scale-[0.98]",
        outline:
          "border border-[var(--color-border)] bg-white text-primary hover:bg-bg-muted active:scale-[0.98]",
        ghost: "text-primary hover:bg-bg-muted active:scale-[0.98]",
        success: "bg-success text-white hover:opacity-90 active:scale-[0.98]",
        danger: "bg-danger text-white hover:opacity-90 active:scale-[0.98]",
        link: "text-secondary underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-3.5 text-[13px]",
        md: "h-11 px-5",
        lg: "h-[3.25rem] px-7 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, loading, children, disabled, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin" />
            {children}
          </>
        ) : (
          children
        )}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
