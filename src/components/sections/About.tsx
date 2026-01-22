import { motion } from 'motion/react';
import { Shield, Award, Target } from 'lucide-react';

const values = [
  {
    icon: Shield,
    title: 'Integridade',
    description: 'Compromisso total com ética, transparência e confidencialidade em todas as operações.',
  },
  {
    icon: Award,
    title: 'Excelência',
    description: 'Rigor técnico e analítico, com padrões institucionais de qualidade e entrega.',
  },
  {
    icon: Target,
    title: 'Resultado',
    description: 'Foco em execução eficiente e geração de valor mensurável para nossos clientes.',
  },
];

export function About() {
  return (
    <section id="sobre" className="section relative py-24 lg:py-32 bg-[#121212]">
      <div className="w-full flex justify-center">
        <div className="max-w-4xl w-full px-6 lg:px-8" style={{ textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ textAlign: 'center', marginBottom: '5rem' }}
          >
            <div className="inline-block px-4 py-2 border border-[#1a4d5c]/30 bg-[#1a4d5c]/5" style={{ marginBottom: '2.5rem' }}>
              <span className="text-xs tracking-[0.2em] uppercase text-[#1a4d5c]">
                Sobre Nós
              </span>
            </div>
            <h2 className="text-white/95" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              Especialização e Credibilidade
            </h2>
            <p className="text-xl text-white/60 leading-relaxed" style={{ textAlign: 'center' }}>
              Somos uma boutique de consultoria estratégica e financeira voltada exclusivamente 
              ao mercado imobiliário corporativo. Nossa equipe reúne profissionais com trajetória 
              em instituições financeiras de primeira linha, fundos de investimento e grandes 
              incorporadoras, trazendo visão multidisciplinar e rigor técnico para cada projeto.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8" style={{ marginBottom: '5rem' }}>
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
              >
                <div className="mb-4 w-16 h-16 bg-[#1a4d5c]/10 flex items-center justify-center" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
                  <value.icon size={28} className="text-[#1a4d5c]" />
                </div>
                <h3 className="mb-3 text-2xl text-white/95" style={{ textAlign: 'center', width: '100%' }}>
                  {value.title}
                </h3>
                <p className="text-white/60 text-base leading-relaxed" style={{ textAlign: 'center' }}>
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="border border-white/5 p-8 lg:p-10 bg-[#0a0a0a]"
            style={{ textAlign: 'center' }}
          >
            <p className="text-white/70 text-lg leading-relaxed" style={{ textAlign: 'center' }}>
              Operamos com discrição e foco em resultados, apoiando decisões estratégicas 
              que envolvem centenas de milhões de reais em capital imobiliário. Nossa abordagem 
              é técnica, direta e orientada por dados.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

