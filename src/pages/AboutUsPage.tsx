import React from "react";
import { routes } from "@/routes";
import NavbarCentered from "@/components/ui/NavbarCentered";
import HeroBillboard from "@/components/sections/hero/HeroBillboard";
import AboutTextSplit from "@/components/sections/about/AboutTextSplit";
import FeaturesMediaGrid from "@/components/sections/features/FeaturesMediaGrid";
import ContactCta from "@/components/sections/contact/ContactCta";
import FooterSimple from "@/components/sections/footer/FooterSimple";

export default function AboutUsPage() {
  const storeItems = [
    {
      title: "Loja 1 - Centro Histórico",
      description: "A nossa primeira casa! Um espaço acolhedor e vibrante, onde a grelha nunca para e o cheiro a smash burger acabadinho de fazer domina o ar.",
      imageSrc: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Loja 2 - Zona Sul",
      description: "Conceito moderno e amplo com esplanada, perfeito para encontrar os amigos, reunir a família e saborear os nossos gelados artesanais.",
      imageSrc: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <NavbarCentered
        logo="HB HAMBURGUERIA"
        navItems={routes.map((r) => ({ name: r.label, href: r.path }))}
        ctaButton={{ text: "Pedir Agora", href: "#" }}
      />

      <HeroBillboard
        tag="Nossa História & Espaços"
        title="HB HAMBURGUERIA"
        description="O verdadeiro de Smash Hot Dogs, Clássicos, Gelados e muito mais. Ingredientes frescos, qualidade constante, experiência memorável."
        primaryButton={{ text: "Pedir Agora", href: "#" }}
        secondaryButton={{ text: "Ver Menu", href: "#" }}
        imageSrc="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80"
        textAnimation="slide-up"
      />

      <AboutTextSplit
        title="Uma paixão servida com ingredientes frescos e sabor autêntico"
        descriptions={[
          "A HB Hamburgueria nasceu da vontade de criar o smash burger perfeito: carne prensada na chapa bem quente para criar aquela crosta estaladiça inconfundível, combinada com pão macio e molhos de receita própria.",
          "Com o passar do tempo, expandimos o nosso menu com Hot Dogs icónicos, porções estaladiças e gelados artesanais deliciosos. Hoje contarmos com duas lojas preparadas para lhe proporcionar uma experiência gastronómica inesquecível.",
        ]}
        primaryButton={{ text: "Conheça o Menu", href: "#" }}
        textAnimation="slide-up"
      />

      <FeaturesMediaGrid
        tag="As Nossas Lojas"
        title="Visite as Nossas Duas Unidades"
        description="Venha conhecer de perto os nossos espaços ou faça o seu pedido online para entrega rápida."
        items={storeItems}
        textAnimation="slide-up"
      />

      <ContactCta
        tag="Apetites de HB?"
        text="O verdadeiro sabor de Smash Hamburgueria espera por si numa das nossas lojas."
        primaryButton={{ text: "Pedir Agora", href: "#" }}
        secondaryButton={{ text: "Ver Menu", href: "#" }}
        textAnimation="slide-up"
      />

      <FooterSimple
        brand="HB HAMBURGUERIA"
        columns={[
          {
            title: "Menu & Lojas",
            items: [
              { label: "Smash Burgers", href: "#" },
              { label: "Loja Centro", href: "#" },
              { label: "Loja Zona Sul", href: "#" },
            ],
          },
          {
            title: "Institucional",
            items: [
              { label: "Sobre Nós", href: "/about-us" },
              { label: "Contactos", href: "#" },
            ],
          },
        ]}
        copyright="© 2025 HB Hamburgueria. Todos os direitos reservados."
        links={[
          { label: "Política de Privacidade", href: "#" },
          { label: "Termos de Uso", href: "#" },
        ]}
      />
    </div>
  );
}