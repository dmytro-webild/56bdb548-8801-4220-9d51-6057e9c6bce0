import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Gift, X, Sparkles, CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function LeadCaptureSection() {
  const [isOpen, setIsOpen] = useState(true);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <div data-webild-section="lead-capture" id="lead-capture">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 z-50 w-[calc(100vw-3rem)] max-w-md p-6 rounded-2xl bg-foreground text-secondary-cta-text shadow-2xl border border-white/10"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Fechar"
            >
              <X className="w-5 h-5" />
            </button>

            {!submitted ? (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <span className="p-2 rounded-xl bg-primary-cta text-primary-cta-text">
                    <Gift className="w-5 h-5" />
                  </span>
                  <span className="text-xs font-semibold tracking-wider uppercase text-primary-cta flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Oferta Especial HB
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white leading-snug">
                    Receba 15% OFF no seu primeiro pedido!
                  </h3>
                  <p className="text-sm text-white/70 mt-1">
                    Insira o seu e-mail para receber o cupão de desconto instantâneo e o nosso Guia Secreto de Smash Burgers.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-3 mt-1">
                  <Input
                    type="email"
                    required
                    placeholder="O seu melhor e-mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-primary-cta rounded-xl"
                  />
                  <Button
                    text="Garantir 15% OFF + Guia"
                    variant="primary"
                    className="w-full justify-center font-bold"
                  />
                </form>

                <p className="text-[10px] text-white/40 text-center">
                  Sem spam. Pode cancelar a subscrição a qualquer momento.
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center text-center py-4 gap-3">
                <div className="p-3 rounded-full bg-primary-cta/20 text-primary-cta">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-white">Cupão Enviado com Sucesso!</h3>
                <p className="text-sm text-white/70">
                  Enviámos o código de <strong className="text-primary-cta">15% OFF</strong> e o Guia em PDF para <span className="underline">{email}</span>.
                </p>
                <button
                  onClick={() => setIsOpen(false)}
                  className="mt-2 text-xs font-semibold text-primary-cta hover:underline"
                >
                  Fechar janela
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}