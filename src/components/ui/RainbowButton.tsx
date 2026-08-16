import React from "react";
import { cn } from "../../lib/utils";

export interface RainbowButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
}

export const RainbowButton = React.forwardRef<
  HTMLButtonElement,
  RainbowButtonProps
>(({ children, className, ...props }, ref) => {
  return (
    <button
      ref={ref}
      className={cn(
        "group relative inline-flex h-11 animate-rainbow cursor-pointer items-center justify-center rounded-xl border-0 bg-[length:200%] px-7 py-2 font-medium text-white transition-colors [background-clip:padding-box,border-box,border-box] [background-origin:border-box] [border:calc(0.08*1rem)_solid_transparent] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-emerald-400 disabled:pointer-events-none disabled:opacity-50",
        "before:absolute before:bottom-[-20%] before:left-1/2 before:z-0 before:h-1/5 before:w-3/5 before:-translate-x-1/2 before:animate-rainbow before:bg-[linear-gradient(90deg,hsl(142,76%,36%),hsl(173,80%,40%),hsl(217,91%,60%),hsl(262,83%,58%),hsl(142,76%,36%))] before:[filter:blur(0.8rem)]",
        "bg-[linear-gradient(#090d16,#090d16),linear-gradient(#090d16_50%,rgba(9,13,22,0.6)_80%,rgba(9,13,22,0)),linear-gradient(90deg,hsl(142,76%,36%),hsl(173,80%,40%),hsl(217,91%,60%),hsl(262,83%,58%),hsl(142,76%,36%))]",
        "hover:scale-[1.02] active:scale-[0.98] transition-transform duration-200",
        className
      )}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
});

RainbowButton.displayName = "RainbowButton";
