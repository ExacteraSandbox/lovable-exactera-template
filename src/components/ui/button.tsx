import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-md text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Primary Style
        primary: "bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-600 shadow-sm",
        "primary-positive": "bg-success text-success-foreground hover:bg-success-600 active:bg-success-700 shadow-sm",
        "primary-destructive": "bg-error text-error-foreground hover:bg-error-600 active:bg-error-700 shadow-sm",
        
        // Outlined Style
        outlined: "border-2 border-neutral-600 bg-transparent text-neutral-900 hover:bg-neutral-100 active:bg-neutral-200",
        "outlined-positive": "border-2 border-success-600 bg-transparent text-success-700 hover:bg-success-50 active:bg-success-100",
        "outlined-destructive": "border-2 border-error-600 bg-transparent text-error-700 hover:bg-error-50 active:bg-error-100",
        
        // Text Style
        text: "bg-transparent text-neutral-800 hover:bg-neutral-100 active:bg-neutral-200",
        "text-positive": "bg-transparent text-success-700 hover:bg-success-50 active:bg-success-100",
        "text-destructive": "bg-transparent text-error-700 hover:bg-error-50 active:bg-error-100",
        
        // Link Style
        link: "bg-transparent text-info underline-offset-4 hover:underline hover:text-info-600 active:text-info-700",
        "link-positive": "bg-transparent text-success underline-offset-4 hover:underline hover:text-success-600 active:text-success-700",
        "link-destructive": "bg-transparent text-error underline-offset-4 hover:underline hover:text-error-600 active:text-error-700",
        
        // Legacy variants for compatibility
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
      },
      size: {
        sm: "h-[var(--spacing-3)] px-3 text-sm",
        default: "h-[var(--spacing-4)] px-4 text-sm",
        lg: "h-[var(--spacing-5)] px-6 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
