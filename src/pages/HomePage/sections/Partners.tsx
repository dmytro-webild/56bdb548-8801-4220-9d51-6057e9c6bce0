import React from 'react';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { Award, Star, ShieldCheck, Utensils, CheckCircle2 } from 'lucide-react';

export default function PartnersSection() {
  const mediaMentions = [
    { name: "Time Out Lisboa", quote: "«Os melhores Smash Burgers da cidade»" },
    { name: "Nit.pt", quote: "«A crosta perfeita e sabor autêntico»" },
    { name: "Observador", quote: "«Top 5 hamburguerias a não perder»" },
    { name: "Expresso", quote: "«Qualidade constante e atendimento 5 estrelas»" },
  ];

  const badges = [
    { icon: Award, label: "Top Rated Uber Eats 2024" },
    { icon: Star, label: "Avaliação 4.9/5 em +2000 Pedidos" },
    { icon: ShieldCheck, label: "100% Carne Bovina Nacional" },
    { icon: Utensils, label: "Certificação de Qualidade HACCP" },
    { icon: CheckCircle2, label: "Parceiro Oficial Glovo & Uber" },
  ];

  return (
    <div data-webild-section="partners" id="partners" className="py-10 bg-background border-y border-black/5">
      <div className="w-content-width mx-auto">
        <ScrollReveal variant="fade-blur">
          <div className="flex flex-col gap-8">
            <div className="flex flex-wrap items-center justify-between gap-6 py-4 px-6 rounded-2xl bg-card border border-black/5">
              {badges.map((badge, idx) => {
                const Icon = badge.icon;
                return (
                  <div key={idx} className="flex items-center gap-2.5 text-foreground font-medium text-xs md:text-sm">
                    <span className="p-1.5 rounded-lg bg-primary-cta text-primary-cta-text flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span>{badge.label}</span>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col items-center text-center gap-4 pt-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                Destaques & Imprensa
              </span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                {mediaMentions.map((media, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-card border border-black/5 flex flex-col items-center justify-center text-center gap-1.5">
                    <span className="font-extrabold text-foreground text-sm tracking-tight uppercase">
                      {media.name}
                    </span>
                    <p className="text-xs text-accent italic">
                      {media.quote}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}