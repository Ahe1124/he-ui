import type { ComponentPropsWithRef } from "react";
import { cn } from "../../utils/cn";
import { Surface, type SurfaceProps } from "./Surface";

export interface CardProps extends SurfaceProps {}

function CardRoot({ className, children, ...rest }: CardProps) {
  return (
    <Surface data-slot="card" className={cn("he-card", className)} {...rest}>
      {children}
    </Surface>
  );
}

function CardHeader({ className, children, ...rest }: ComponentPropsWithRef<"div">) {
  return (
    <div data-slot="card-header" className={cn("he-card__header", className)} {...rest}>
      {children}
    </div>
  );
}

function CardTitle({ className, children, ...rest }: ComponentPropsWithRef<"h3">) {
  return (
    <h3 data-slot="card-title" className={cn("he-card__title", className)} {...rest}>
      {children}
    </h3>
  );
}

function CardDescription({ className, children, ...rest }: ComponentPropsWithRef<"p">) {
  return (
    <p data-slot="card-desc" className={cn("he-card__desc", className)} {...rest}>
      {children}
    </p>
  );
}

function CardContent({ className, children, ...rest }: ComponentPropsWithRef<"div">) {
  return (
    <div data-slot="card-content" className={cn("he-card__content", className)} {...rest}>
      {children}
    </div>
  );
}

function CardFooter({ className, children, ...rest }: ComponentPropsWithRef<"div">) {
  return (
    <div data-slot="card-footer" className={cn("he-card__footer", className)} {...rest}>
      {children}
    </div>
  );
}

export const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Title: CardTitle,
  Description: CardDescription,
  Content: CardContent,
  Footer: CardFooter,
});
