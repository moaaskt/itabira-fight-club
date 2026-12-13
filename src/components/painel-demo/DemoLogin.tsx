import { ShieldAlert, ArrowRight } from "lucide-react";

import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type DemoLoginProps = {
  onEnterDemo: () => void;
};

export function DemoLogin({ onEnterDemo }: DemoLoginProps) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-12 text-foreground">
      {/* Efeito sutil estilo spotlight estático/suave, sem movimento agressivo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_0%,rgba(227,38,46,0.16),transparent_70%)] motion-safe:transition-opacity motion-safe:duration-700"
      />
      <div
        className="technical-grid pointer-events-none absolute inset-0 opacity-20"
        aria-hidden="true"
      />

      <Card className="relative z-10 w-full max-w-md border-border bg-card/95 shadow-2xl backdrop-blur-sm">
        <CardHeader className="space-y-4 pb-4 text-center">
          <div className="mx-auto flex justify-center">
            <BrandLogo className="h-20 md:h-24" />
          </div>
          <div className="space-y-1.5">
            <p className="technical-label text-primary">AMBIENTE DEMONSTRATIVO</p>
            <CardTitle className="editorial-title text-3xl tracking-tight text-foreground md:text-4xl">
              PAINEL ADMINISTRATIVO
            </CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Protótipo interativo para gestão de conteúdos da Escola de Lutas Meu Treino Diário.
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-5">
          <div className="flex items-start gap-3 rounded-md border border-primary/30 bg-primary/10 p-3.5 text-left">
            <ShieldAlert className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <p className="text-xs leading-5 text-muted-foreground">
              <strong className="font-semibold text-foreground">Sem autenticação real:</strong> este
              acesso é apenas demonstrativo e utiliza dados fictícios salvos localmente no seu
              navegador.
            </p>
          </div>

          <Button
            type="button"
            size="lg"
            onClick={onEnterDemo}
            className="w-full font-display text-sm uppercase tracking-wider"
          >
            Entrar no painel demonstrativo
            <ArrowRight className="ml-2 size-4" aria-hidden="true" />
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
