import logoTreino from "@/assets/logo-treino.svg";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
};

export function BrandLogo({ className }: BrandLogoProps) {
  return (
    <img
      src={logoTreino}
      alt="Meu Treino Diário — Escola de Lutas"
      className={cn("h-12 w-auto object-contain md:h-14", className)}
    />
  );
}
