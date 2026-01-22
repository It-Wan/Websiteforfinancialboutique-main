import { motion } from 'motion/react';
import { ArrowRight, Mail, Phone } from 'lucide-react';

export function CTA() {
  return (
    <section className="section section--cta relative bg-[#0a0a0a]">
      <div className="container mx-auto">
        <div className="max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-white/95 text-center">
              Pronto para estruturar seu projeto?
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
              Entre em contato com nossa equipe para uma análise preliminar. 
              Discutiremos seu projeto e apresentaremos nossa abordagem estratégica.
            </p>
          </motion.div>

          <div 
            className="grid items-start"
            style={{ 
              display: 'grid',
              gridTemplateColumns: '2fr 1fr',
              gap: '2rem',
              alignItems: 'start'
            }}
          >
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label htmlFor="cta-name" className="block text-base text-white/70 tracking-wide">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    id="cta-name"
                    className="w-full px-8 py-6 bg-[#121212] border border-white/10 text-white text-base focus:outline-none focus:border-[#1a4d5c]/50 transition-colors duration-200 placeholder:text-white/30"
                    placeholder="Seu nome"
                  />
                </div>

                <div>
                  <label htmlFor="cta-email" className="block text-base text-white/70 tracking-wide">
                    Email Corporativo
                  </label>
                  <input
                    type="email"
                    id="cta-email"
                    className="w-full px-8 py-6 bg-[#121212] border border-white/10 text-white text-base focus:outline-none focus:border-[#1a4d5c]/50 transition-colors duration-200 placeholder:text-white/30"
                    placeholder="seu@empresa.com"
                  />
                </div>

                <div>
                  <label htmlFor="cta-company" className="block text-base text-white/70 tracking-wide">
                    Empresa
                  </label>
                  <input
                    type="text"
                    id="cta-company"
                    className="w-full px-8 py-6 bg-[#121212] border border-white/10 text-white text-base focus:outline-none focus:border-[#1a4d5c]/50 transition-colors duration-200 placeholder:text-white/30"
                    placeholder="Nome da incorporadora, fundo ou instituição"
                  />
                </div>

                <div>
                  <label htmlFor="cta-message" className="block text-base text-white/70 tracking-wide">
                    Descreva seu Projeto
                  </label>
                  <textarea
                    id="cta-message"
                    rows={10}
                    className="w-full px-8 py-8 bg-[#121212] border border-white/10 text-white text-base focus:outline-none focus:border-[#1a4d5c]/50 transition-colors duration-200 resize-none placeholder:text-white/30"
                    placeholder="Breve descrição do projeto, necessidade de capital ou tipo de operação"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center px-8 py-6 bg-[#1a4d5c] text-white text-base tracking-wide hover:bg-[#246070] transition-colors duration-200 group"
                >
                  Iniciar Conversa
                  <ArrowRight 
                    size={16} 
                    className="transition-transform duration-200 group-hover:translate-x-1" 
                  />
                </button>
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex flex-col"
              style={{ textAlign: 'left' }}
            >
              <div>
                <h3 className="text-4xl text-white/95">
                  Contato Direto
                </h3>
                <p className="text-xl text-white/60 leading-relaxed">
                  Preferimos conversas estruturadas. Nossa equipe retorna contatos em até 24 horas 
                  úteis para discutir viabilidade e escopo de trabalho.
                </p>
              </div>

              <div>
                <div className="flex items-start">
                  <div className="w-20 h-20 bg-[#1a4d5c]/10 flex items-center justify-center flex-shrink-0">
                    <Mail size={32} className="text-[#1a4d5c]" />
                  </div>
                  <div>
                    <p className="text-base text-white/50 tracking-wide uppercase">
                      Email
                    </p>
                    <a
                      href="mailto:contato@strategia.com.br"
                      className="text-lg text-white/90 hover:text-[#1a4d5c] transition-colors duration-200"
                    >
                      contato@strategia.com.br
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-20 h-20 bg-[#1a4d5c]/10 flex items-center justify-center flex-shrink-0">
                    <Phone size={32} className="text-[#1a4d5c]" />
                  </div>
                  <div>
                    <p className="text-base text-white/50 tracking-wide uppercase">
                      Telefone
                    </p>
                    <a
                      href="tel:+551131234567"
                      className="text-lg text-white/90 hover:text-[#1a4d5c] transition-colors duration-200"
                    >
                      +55 (11) 3123-4567
                    </a>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/5">
                <p className="text-base text-white/40 leading-relaxed">
                  Todos os projetos são analisados sob regime de confidencialidade. 
                  NDAs podem ser assinados previamente à discussão de detalhes técnicos.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, #ffffff 2px, #ffffff 3px),
                             repeating-linear-gradient(90deg, transparent, transparent 2px, #ffffff 2px, #ffffff 3px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>
    </section>
  );
}

