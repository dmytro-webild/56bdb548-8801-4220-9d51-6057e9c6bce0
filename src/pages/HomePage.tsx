import AboutText from '@/components/sections/about/AboutText';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqTwoColumn from '@/components/sections/faq/FaqTwoColumn';
import FeaturesBorderGlow from '@/components/sections/features/FeaturesBorderGlow';
import FeaturesImageBento from '@/components/sections/features/FeaturesImageBento';
import HeroSplitVerticalMarqueeTall from '@/components/sections/hero/HeroSplitVerticalMarqueeTall';
import MetricsFeatureCards from '@/components/sections/metrics/MetricsFeatureCards';
import SocialProofMarquee from '@/components/sections/social-proof/SocialProofMarquee';
import TeamOverlayCards from '@/components/sections/team/TeamOverlayCards';
import TestimonialMarqueeCards from '@/components/sections/testimonial/TestimonialMarqueeCards';
import { Flame, Shield, Zap } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroSplitVerticalMarqueeTall
      tag="HB HAMBURGUERIA"
      title="O verdadeiro sabor de Smash"
      description="Hot Dogs, Smash Burgers, Gelados e muito mais. Ingredientes frescos, qualidade constante, experiência memorável."
      primaryButton={{
        text: "Pedir Agora",
        href: "#contact",
      }}
      secondaryButton={{
        text: "Ver Menu",
        href: "#menu",
      }}
      leftItems={[
        {
          imageSrc: "https://storage.googleapis.com/webild/users/user_3HUqXTiqTl0uKf91cKZXGjmfRHv/uploaded-1786041619434-bexiy83o.jpg",
        },
        {
          imageSrc: "https://storage.googleapis.com/webild/users/user_3HUqXTiqTl0uKf91cKZXGjmfRHv/uploaded-1786041668984-3xc9qipo.jpg",
        },
        {
          imageSrc: "https://storage.googleapis.com/webild/users/user_3HUqXTiqTl0uKf91cKZXGjmfRHv/uploaded-1786041697896-u8eke56a.jpg",
        },
        {
          imageSrc: "https://storage.googleapis.com/webild/users/user_3HUqXTiqTl0uKf91cKZXGjmfRHv/uploaded-1786040910848-sc69s6yf.jpg",
        },
        {
          imageSrc: "https://storage.googleapis.com/webild/users/user_3HUqXTiqTl0uKf91cKZXGjmfRHv/uploaded-1786040940209-ewleunx3.jpg",
        },
        {
          imageSrc: "https://storage.googleapis.com/webild/users/user_3HUqXTiqTl0uKf91cKZXGjmfRHv/uploaded-1786041929455-e8z2dbhe.png",
        },
      ]}
      rightItems={[
        {
          imageSrc: "https://storage.googleapis.com/webild/users/user_3HUqXTiqTl0uKf91cKZXGjmfRHv/uploaded-1786041792057-lw8mx51n.jpg",
        },
        {
          imageSrc: "https://storage.googleapis.com/webild/users/user_3HUqXTiqTl0uKf91cKZXGjmfRHv/uploaded-1786041837825-0z7v26ke.jpg",
        },
        {
          imageSrc: "https://storage.googleapis.com/webild/users/user_3HUqXTiqTl0uKf91cKZXGjmfRHv/uploaded-1786041985472-xka4ml46.jpg",
        },
        {
          imageSrc: "https://storage.googleapis.com/webild/users/user_3HUqXTiqTl0uKf91cKZXGjmfRHv/uploaded-1786040989406-tkcfiv4u.jpg",
        },
        {
          imageSrc: "https://storage.googleapis.com/webild/users/user_3HUqXTiqTl0uKf91cKZXGjmfRHv/uploaded-1786041050243-0emtw3iv.jpg",
        },
        {
          imageSrc: "https://storage.googleapis.com/webild/users/user_3HUqXTiqTl0uKf91cKZXGjmfRHv/uploaded-1786041085055-x6a1w76o.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutText
      title="A nossa essência"
      primaryButton={{
        text: "Saber Mais",
        href: "#",
      }}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="features" data-section="features">
    <SectionErrorBoundary name="features">
          <FeaturesBorderGlow
      tag="DIFERENCIAIS"
      title="Por que nos escolher?"
      description="Combinamos o sabor autêntico com a máxima qualidade."
      features={[
        {
          icon: Flame,
          title: "Ingredientes Frescos",
          description: "Seleção diária de carne e vegetais.",
        },
        {
          icon: Zap,
          title: "Entrega Rápida",
          description: "O seu pedido sempre quente e pronto.",
        },
        {
          icon: Shield,
          title: "Higiene Garantida",
          description: "Normas de segurança rigorosas em toda a cozinha.",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="menu" data-section="menu">
    <SectionErrorBoundary name="menu">
          <FeaturesImageBento
      tag="MENU"
      title="Descubra os nossos favoritos"
      description="Uma seleção única preparada com carinho."
      items={[
        {
          title: "Smash Burger",
          description: "O clássico que nunca falha.",
          imageSrc: "https://storage.googleapis.com/webild/users/user_3HUqXTiqTl0uKf91cKZXGjmfRHv/uploaded-1786041216053-ean6tzdb.jpg",
        },
        {
          title: "All the burgers",
          description: "Sabor autêntico dos EUA.",
          imageSrc: "https://storage.googleapis.com/webild/users/user_3HUqXTiqTl0uKf91cKZXGjmfRHv/uploaded-1786040818368-td5vcfcm.jpg",
        },
        {
          title: "Salada Garden",
          description: "Opção fresca e saudável.",
          imageSrc: "https://storage.googleapis.com/webild/users/user_3HUqXTiqTl0uKf91cKZXGjmfRHv/uploaded-1786041473130-702t57rz.jpg",
        },
        {
          title: "Milkshake Especial",
          description: "Para terminar com doçura.",
          imageSrc: "https://storage.googleapis.com/webild/users/user_3HUqXTiqTl0uKf91cKZXGjmfRHv/uploaded-1786042481588-eioftket.jpg",
        },
        {
          title: "Batata Frita Crispy",
          description: "O acompanhamento perfeito.",
          imageSrc: "https://storage.googleapis.com/webild/users/user_3HUqXTiqTl0uKf91cKZXGjmfRHv/uploaded-1786042578226-ig7ekgco.jpg",
        },
        {
          title: "Combo HB",
          description: "A experiência completa.",
          imageSrc: "https://storage.googleapis.com/webild/users/user_3HUqXTiqTl0uKf91cKZXGjmfRHv/uploaded-1786042539236-fxx7664c.jpg",
        },
        {
          title: "Bebida Gaseificada",
          description: "Refrescância máxima.",
          imageSrc: "https://storage.googleapis.com/webild/users/user_3HUqXTiqTl0uKf91cKZXGjmfRHv/uploaded-1786042427283-grtdoy2y.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsFeatureCards
      tag="HB EM NÚMEROS"
      title="Qualidade Comprovada"
      description="Veja o impacto do nosso trabalho diário."
      metrics={[
        {
          value: "10k+",
          title: "Clientes Satisfeitos",
          features: [
            "Avaliação 4.8",
            "Entrega eficiente",
          ],
        },
        {
          value: "5+",
          title: "Cidades",
          features: [
            "Presença nacional",
            "Expansão contínua",
          ],
        },
        {
          value: "20+",
          title: "Pratos no Menu",
          features: [
            "Receitas únicas",
            "Sazonalidade",
          ],
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="team" data-section="team">
    <SectionErrorBoundary name="team">
          <TeamOverlayCards
      tag="EQUIPA"
      title="Conheça quem faz acontecer"
      description="A nossa equipa dedicada à sua melhor experiência."
      members={[
        {
          name: "João Silva",
          role: "Gerente Geral",
          imageSrc: "http://img.b2bpic.net/free-photo/dentist-smiling-office_1328-4082.jpg",
        },
        {
          name: "Maria Sousa",
          role: "Chef Executiva",
          imageSrc: "http://img.b2bpic.net/free-photo/crazy-chef-happy-expression_1194-1414.jpg",
        },
        {
          name: "Pedro Costa",
          role: "Serviço de Mesa",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-girl-barista-cafe-preparing-cappuccino-coffee-machine-steaming-milk-wearing-uniform_1258-199307.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialMarqueeCards
      tag="CLIENTES"
      title="O que dizem sobre nós"
      description="Histórias e opiniões de quem já provou."
      testimonials={[
        {
          name: "Ana Ribeiro",
          role: "Estudante",
          quote: "O melhor hambúrguer que já provei, voltarei sempre!",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-street-food-fest_23-2151543762.jpg",
        },
        {
          name: "Carlos Mendes",
          role: "Consultor",
          quote: "A rapidez de entrega é inacreditável.",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-woman-park-eating-burger_23-2148718926.jpg",
        },
        {
          name: "Sofia Lima",
          role: "Designer",
          quote: "Ambiente fantástico e comida deliciosa.",
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-blonde-woman-sitting-cafe_273609-6399.jpg",
        },
        {
          name: "Ricardo Alves",
          role: "Gestor",
          quote: "Atendimento de primeira, recomendo vivamente.",
          imageSrc: "http://img.b2bpic.net/free-photo/have-some-lemonade_1098-14642.jpg",
        },
        {
          name: "Lucia Rocha",
          role: "Arquiteta",
          quote: "A qualidade dos ingredientes é notória.",
          imageSrc: "http://img.b2bpic.net/free-photo/watching-funny-video-internet-with-coworkers-cafe-terrace-with-tasty-food_8353-10265.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="social-proof" data-section="social-proof">
    <SectionErrorBoundary name="social-proof">
          <SocialProofMarquee
      tag="PARCEIROS"
      title="Quem confia na HB"
      description="As melhores marcas garantem a nossa qualidade."
      names={[
        "Uber Eats",
        "Glovo",
        "Bolt Food",
        "Zomato",
        "Coca-Cola",
        "Nestlé",
        "Hellmann's",
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqTwoColumn
      tag="DÚVIDAS"
      title="Perguntas Frequentes"
      description="Tudo o que precisa de saber sobre o nosso serviço."
      items={[
        {
          question: "Como posso fazer um pedido online?",
          answer: "Através das nossas plataformas parceiras ou do nosso site.",
        },
        {
          question: "Quais são as opções vegetarianas?",
          answer: "Temos saladas e o nosso hambúrguer vegetariano exclusivo.",
        },
        {
          question: "Realizam entregas ao domicílio?",
          answer: "Sim, entregamos em toda a área metropolitana.",
        },
        {
          question: "Qual é o tempo de espera habitual?",
          answer: "Entre 30 a 45 minutos dependendo da sua localização.",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="CONTACTO"
      text="Pronto para provar o verdadeiro sabor americano? Faça já o seu pedido."
      primaryButton={{
        text: "Pedir Agora",
        href: "https://wa.me/351900000000",
      }}
      secondaryButton={{
        text: "Contactar via WhatsApp",
        href: "https://wa.me/351900000000",
      }}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
