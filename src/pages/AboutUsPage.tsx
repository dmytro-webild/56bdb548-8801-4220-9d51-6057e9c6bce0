import AboutFeaturesSplit from "@/components/sections/about/AboutFeaturesSplit";
import Button from "@/components/ui/Button";
import TextAnimation from "@/components/ui/TextAnimation";
import ImageOrVideo from "@/components/ui/ImageOrVideo";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function AboutUsPage() {
  return (
    <>
      <div data-webild-section="AboutFeaturesSplit"><AboutFeaturesSplit
        tag="Nossa História"
        title="O Verdadeiro Sabor do Smash Burger Halal"
        description="Com duas lojas em Lisboa, a HB Hamburgueria nasceu da paixão por smash burgers artesanais, hot dogs suculentos e ingredientes 100% Halal e frescos."
        primaryButton={{"text":"Ver Menu","href":"/menu"}}
        secondaryButton={{"text":"Pedir Agora","href":"#order"}}
        items={[{"icon":"Store","title":"Duas Lojas em Lisboa","description":"Espaços acolhedores e modernos para receber a comunidade com paixão."},{"icon":"Award","title":"Certificação Halal","description":"Ingredientes de altíssima qualidade com rigoroso respeito às tradições."},{"icon":"Flame","title":"Smash & Hot Dogs","description":"Crosta estaladiça, carne suculenta e molhos caseiros preparados diariamente."}]}
        imageSrc="https://img.freepik.com/free-photo/side-view-burgers-wooden-board-table_176420-19213.jpg"
        textAnimation="slide-up"
      /></div>
      <div data-webild-section="FeaturesMediaColumns"><section aria-label="Features section" className="py-20"><div className="flex flex-col gap-8 md:gap-10"><div className="flex flex-col items-center w-content-width mx-auto gap-2"><div className="px-3 py-1 mb-1 text-sm card rounded w-fit"><p>A Nossa História</p></div><TextAnimation text="Duas Lojas, a Mesma Paixão pelo Verdadeiro Smash" variant="slide-up" gradientText={true} tag="h2" className="md:max-w-8/10 text-6xl 2xl:text-7xl leading-[1.15] font-semibold text-center text-balance" /><TextAnimation text="Desde o primeiro dia, a HB Hamburgueria nasceu para servir smash hot dogs, hambúrgueres artesanais 100% Halal e sobremesas inesquecíveis com ingredientes frescos." variant="slide-up" gradientText={false} tag="p" className="md:max-w-7/10 text-lg md:text-xl leading-snug text-center text-balance" /><div className="flex flex-wrap justify-center gap-3 mt-2 md:mt-3"><Button text="Ver O Nosso Menu" href="#menu" variant="primary" /><Button text="Certificado Halal" href="#halal" variant="secondary" animationDelay={0.1} /></div></div><ScrollReveal variant="fade"><div className="w-content-width mx-auto grid grid-cols-1 md:grid-cols-2 gap-5"><div key="Loja HB Odivelas" className="flex flex-col gap-3 xl:gap-3.5 2xl:gap-4 h-full"><div className="aspect-square rounded overflow-hidden button-secondary shadow shadow-foreground/5"><ImageOrVideo imageSrc="https://storage.googleapis.com/webild/users/user_3HUqXTiqTl0uKf91cKZXGjmfRHv/uploaded-1786644831460-c3i3nqdd.jpg" /></div><div className="flex flex-col gap-1"><h3 className="text-3xl font-semibold leading-snug">Loja HB Odivelas</h3><p className="text-base leading-snug">O nosso primeiro espaço no coração da cidade, onde começou a magia dos nossos smash burgers e hot dogs artesanais.</p></div></div>
<div key="Loja HB Arroios" className="flex flex-col gap-3 xl:gap-3.5 2xl:gap-4 h-full"><div className="aspect-square rounded overflow-hidden button-secondary shadow shadow-foreground/5"><ImageOrVideo imageSrc="https://storage.googleapis.com/webild/users/user_3HUqXTiqTl0uKf91cKZXGjmfRHv/uploaded-1786644863842-4qp5omqg.jpg" /></div><div className="flex flex-col gap-1"><h3 className="text-3xl font-semibold leading-snug">Loja HB Arroios</h3><p className="text-base leading-snug">O segundo capítulo da nossa história, criado para acolher a comunidade com o mesmo sabor e dedicação diária.</p></div></div>
<div key="Ingredientes Frescos e Halal" className="flex flex-col gap-3 xl:gap-3.5 2xl:gap-4 h-full"><div className="aspect-square rounded overflow-hidden button-secondary shadow shadow-foreground/5"><ImageOrVideo imageSrc="https://img.freepik.com/free-photo/front-view-tasty-meat-burger-with-cheese-french-fries_23-2148816390.jpg" /></div><div className="flex flex-col gap-1"><h3 className="text-3xl font-semibold leading-snug">Ingredientes Frescos e Halal</h3><p className="text-base leading-snug">Carne fresca prensada na hora, molhos de receita própria e certificação Halal garantida em todas as nossas lojas.</p></div></div></div></ScrollReveal></div></section></div>
    </>
  );
}
