import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import cn from "@core/utils/tailwind";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";

export interface ButtonProps
  extends ComponentProps<"button">, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const buttonVariants = cva(
  "bg-button-bg relative flex cursor-pointer flex-col place-content-center items-center border-transparent px-[calc(var(--button-padding-x)+var(--button-border-width,0px))] py-[calc(var(--button-padding-y)+var(--button-border-width,0px))] text-[1em] font-semibold [--button-padding-x:1.2em] [--button-padding-y:0.6em] before:pointer-events-none before:absolute before:inset-0 before:box-content before:rounded-[inherit] before:[border-width:var(--button-border-width)] before:border-transparent before:opacity-0 before:transition-opacity before:duration-250 before:content-[''] hover:before:opacity-100",
  {
    variants: {
      variant: {
        default:
          "before:border-button-border-hover [--button-border-width:0.2em]",
        menu: "bg-menu-button-bg hover:bg-menu-button-bg-hover relative flex-row rounded-[0.375em] transition-[background-color] duration-100 ease-linear",
        "menu-danger":
          "bg-danger-menu-button-bg hover:bg-danger-menu-button-bg-hover text-danger-menu-button-text relative flex-row rounded-[0.375em] transition-[background-color] duration-100 ease-linear",
        tab: "bg-tab-button-bg hover:bg-tab-button-bg-hover relative rounded-[0.75em] transition-[background-color] duration-100 ease-linear",
        link: "box-border flex-row gap-[0.5em] rounded-[0.375em] transition-[background-color] [--button-padding-y:0.5em] [&_img]:h-[1em]",
        "menu-toggle":
          "bg-open-menu-button-bg hover:bg-open-menu-button-bg-hover aspect-square h-full rounded-[0.5em] p-0 transition-[background-color] duration-100 ease-linear [--button-border-width:0px]",
      },
      size: {
        md: "text-[1em]",
        lg: "text-[1.125em]",
        xl: "text-[1.25em]",
      },
    },
  },
);

function Button({
  className,
  asChild,
  variant = "default",
  size = "md",
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export default Button;
