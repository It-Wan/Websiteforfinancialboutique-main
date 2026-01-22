import { motion } from 'motion/react';

const methodologySteps = [
  {
    number: '01',
    title: 'Diagnóstico',
    description: 'Mapeamento de premissas, análise de riscos e validação de viabilidade preliminar. Identificamos gaps estruturais e oportunidades de otimização antes da estruturação.',
  },
  {
    number: '02',
    title: 'Escopo de Trabalho',
    description: 'Definição clara de entregáveis, cronograma e governança do projeto. Alinhamento contratual com stakeholders sobre metodologia, prazos e responsabilidades.',
  },
  {
    number: '03',
    title: 'Desenvolvimento',
    description: 'Modelagem financeira, estruturação jurídica e negociação com instituições. Execução técnica com checkpoints periódicos e gestão ativa de desvios.',
  },
  {
    number: '04',
    title: 'Entrega',
    description: 'Apresentação executiva de resultados, recomendações estratégicas e plano de ação. Documentação completa e transferência de conhecimento para equipes internas.',
  },
  {
    number: '05',
    title: 'Revisão',
    description: 'Acompanhamento pós-entrega, ajustes de execução e monitoramento de indicadores. Garantia de implementação conforme estratégia acordada.',
  },
];

export function Methodology() {
  return (
    <section className="section relative py-24 lg:py-32 bg-[#121212]">
      <style>{`
        @media (min-width: 1024px) {
          .methodology-card {
            padding-left: 3rem !important;
            padding-right: 3rem !important;
            min-width: 260px !important;
          }
        }
        .methodology-card {
          z-index: 1;
        }
        .methodology-card:hover {
          z-index: 50 !important;
          transform: scale(1.05);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
        }
      `}</style>
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
          style={{ marginBottom: '4.5rem' }}
        >
          <div className="inline-block mb-4 px-4 py-2 border border-[#1a4d5c]/30 bg-[#1a4d5c]/5">
            <span className="text-xs tracking-[0.2em] uppercase text-[#1a4d5c]">
              Metodologia
            </span>
          </div>
          <h2 className="mb-6 text-white/95">
            Processo Estruturado
          </h2>
          <p 
            className="text-lg text-white/60"
            style={{ 
              maxWidth: '42rem', 
              margin: '0 auto', 
              textAlign: 'center' 
            }}
          >
            Nossa abordagem combina rigor analítico, governança transparente e execução 
            orientada a resultados mensuráveis.
          </p>
        </motion.div>

        {/* Desktop Timeline - Horizontal */}
        <div className="hidden lg:block">
          {/* Timeline Line */}
          <div className="relative mb-16">
            <div className="absolute top-8 left-0 right-0 h-px bg-white/10" />
            <div className="relative flex justify-between">
              {methodologySteps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="w-16 h-16 bg-[#0a0a0a] border border-white/10 flex items-center justify-center">
                    <span className="text-sm text-[#1a4d5c] tracking-wider">
                      {step.number}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-5 gap-32 lg:gap-40">
            {methodologySteps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative"
              >
                <div 
                  className="h-full py-8 lg:py-10 bg-[#0a0a0a]/60 backdrop-blur-sm border border-white/5 hover:border-[#1a4d5c]/30 transition-all duration-300 methodology-card relative hover:scale-105 hover:z-50"
                  style={{
                    paddingLeft: '2.5rem',
                    paddingRight: '2.5rem',
                    minWidth: '240px'
                  }}
                >
                  <h3 className="mb-4 text-xl lg:text-2xl text-white/95 text-center">
                    {step.title}
                  </h3>
                  <p className="text-base lg:text-lg text-white/60 leading-relaxed text-justify">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline - Vertical */}
        <div className="lg:hidden space-y-12">
          {methodologySteps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative pl-20"
            >
              {/* Number Badge */}
              <div className="absolute left-0 top-0">
                <div className="w-14 h-14 bg-[#0a0a0a] border border-white/10 flex items-center justify-center">
                  <span className="text-sm text-[#1a4d5c] tracking-wider">
                    {step.number}
                  </span>
                </div>
              </div>

              {/* Vertical Line */}
              {index < methodologySteps.length - 1 && (
                <div className="absolute left-7 top-14 bottom-0 w-px bg-white/10 -mb-12" />
              )}

              {/* Card */}
              <div 
                className="py-8 bg-[#0a0a0a]/60 backdrop-blur-sm border border-white/5"
                style={{
                  paddingLeft: '2.5rem',
                  paddingRight: '2.5rem'
                }}
              >
                <h3 className="mb-4 text-xl text-white/95 text-center">
                  {step.title}
                </h3>
                <p className="text-base text-white/60 leading-relaxed text-justify">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
          style={{ marginTop: '4.5rem' }}
        >
          <div className="inline-block px-6 py-4 border border-white/5 bg-[#0a0a0a]/40 backdrop-blur-sm">
            <p className="text-sm text-white/50 tracking-wide">
              Cada projeto é conduzido com governança dedicada, relatórios periódicos e 
              controle rigoroso de qualidade.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none">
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

