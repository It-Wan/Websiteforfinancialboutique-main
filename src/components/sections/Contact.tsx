import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export function Contact() {
  return (
    <section className="section relative py-24 lg:py-32 bg-[#0a0a0a]">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-block mb-4 px-4 py-2 border border-[#1a4d5c]/30 bg-[#1a4d5c]/5">
              <span className="text-xs tracking-[0.2em] uppercase text-[#1a4d5c]">
                Contato
              </span>
            </div>
            <h2 className="mb-6 text-white/95">
              Estruture seu Próximo Projeto
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Entre em contato para discutir como podemos apoiar suas decisões estratégicas 
              e acelerar seus projetos imobiliários.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#1a4d5c]/10 flex items-center justify-center flex-shrink-0">
                  <Mail size={20} className="text-[#1a4d5c]" />
                </div>
                <div>
                  <h3 className="mb-2 text-white/95 text-lg">
                    Email
                  </h3>
                  <a
                    href="mailto:contato@strategia.com.br"
                    className="text-white/60 hover:text-[#1a4d5c] transition-colors duration-200 text-sm"
                  >
                    contato@strategia.com.br
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#1a4d5c]/10 flex items-center justify-center flex-shrink-0">
                  <Phone size={20} className="text-[#1a4d5c]" />
                </div>
                <div>
                  <h3 className="mb-2 text-white/95 text-lg">
                    Telefone
                  </h3>
                  <a
                    href="tel:+551131234567"
                    className="text-white/60 hover:text-[#1a4d5c] transition-colors duration-200 text-sm"
                  >
                    +55 (11) 3123-4567
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#1a4d5c]/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} className="text-[#1a4d5c]" />
                </div>
                <div>
                  <h3 className="mb-2 text-white/95 text-lg">
                    Endereço
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    Av. Brigadeiro Faria Lima, 3477<br />
                    Itaim Bibi, São Paulo - SP<br />
                    CEP 04538-133
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-[#121212] border border-white/5 p-8"
            >
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm text-white/70 mb-2">
                    Nome
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-white/10 text-white text-sm focus:outline-none focus:border-[#1a4d5c]/50 transition-colors duration-200"
                    placeholder="Seu nome completo"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm text-white/70 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-white/10 text-white text-sm focus:outline-none focus:border-[#1a4d5c]/50 transition-colors duration-200"
                    placeholder="seu@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm text-white/70 mb-2">
                    Mensagem
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-white/10 text-white text-sm focus:outline-none focus:border-[#1a4d5c]/50 transition-colors duration-200 resize-none"
                    placeholder="Descreva seu projeto ou necessidade"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#1a4d5c] text-white text-sm tracking-wide hover:bg-[#246070] transition-colors duration-200 group"
                >
                  Enviar Mensagem
                  <ArrowRight 
                    size={16} 
                    className="transition-transform duration-200 group-hover:translate-x-1" 
                  />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

