import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-3 whitespace-nowrap font-display text-sm uppercase tracking-[0.08em] transition-[background-color,color,border-color,transform,box-shadow] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-brand active:scale-[0.97] pointer-fine:hover:-translate-y-0.5 hover:bg-primary/90",
        hero: "bg-primary text-primary-foreground shadow-brand active:scale-[0.97] pointer-fine:hover:-translate-y-0.5 hover:bg-primary/90",
        outline:
          "border border-foreground/35 bg-background/20 text-foreground backdrop-blur-sm active:scale-[0.97] pointer-fine:hover:-translate-y-0.5 hover:border-foreground hover:bg-foreground hover:text-background",
        secondary: "bg-secondary text-secondary-foreground active:scale-[0.97] hover:bg-secondary/80",
        ghost: "text-foreground active:scale-[0.97] hover:bg-secondary",
        link: "h-auto justify-start p-0 font-body normal-case tracking-normal text-primary underline-offset-4 hover:underline",
        steel: "border border-border bg-secondary text-secondary-foreground active:scale-[0.97] hover:border-foreground/40 hover:bg-muted",
      },
      size: {
        default: "min-h-12 px-6 py-3",
        sm: "min-h-9 px-4 py-2 text-xs",
        lg: "min-h-14 px-7 py-4 text-base",
        icon: "size-11 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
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
