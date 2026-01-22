import { motion } from 'motion/react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Linkedin } from 'lucide-react';

const leaders = [
  {
    name: 'Priscila Martins',
    role: 'Founder & Managing Partner',
    image: '/priscila.PNG',
    bio: 'Priscila Martins é executiva com mais de 15 anos de atuação em finanças e estruturação de empreendimentos imobiliários, responsável pela modelagem econômico-financeira de mais de R$ 7 bilhões em projetos voltados à tomada de decisão estratégica, governança, previsibilidade de caixa e estrutura de capital para incorporadoras.\n\nComo Founder & Managing Partner da BIIG – Brasil Inteligência Imobiliária e Gestão, lidera a estruturação financeira de empreendimentos imobiliários, com histórico institucional de viabilização de operações de captação de recursos para projetos com VGV superior a R$ 1,3 bilhão, contratadas junto à Caixa Econômica Federal, atendendo integralmente às exigências técnicas, normativas e institucionais.',
    credentials: 'Contabilidade e Administração UEA | MBA Gestão Financeira, Controladoria e Auditoria FGV | MBA Incorporação e Construção Imobiliária FGV',
  },
  {
    name: 'Patricia Almeida',
    role: 'Sócia e Diretora de Operações',
    image: 'https://images.unsplash.com/photo-1522206038088-8698bcefa6a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGV4ZWN1dGl2ZXxlbnwxfHx8fDE3NjkwMDg0Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    bio: 'Trajetória consolidada em financiamento habitacional e relacionamento institucional. Atuou 15 anos na Caixa Econômica Federal em posições executivas, responsável por carteira corporativa de R$ 8 bilhões. Reconhecida expertise em negociação de garantias e enquadramento de operações complexas.',
    credentials: 'Engenheira Civil USP | MBA FGV',
  },
];

export function Leadership() {
  return (
    <section className="section relative py-24 lg:py-32 bg-[#f5f5f5]">
      <div className="w-full flex justify-center">
        <div className="max-w-6xl w-full px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ textAlign: 'center', marginBottom: '4rem' }}
          >
            <div className="inline-block mb-4 px-4 py-2 border border-[#1a4d5c]/20 bg-white">
              <span className="text-xs tracking-[0.2em] uppercase text-[#1a4d5c]">
                Liderança
              </span>
            </div>
            <h2 className="mb-6 text-[#0a0a0a]" style={{ textAlign: 'center' }}>
              Experiência Institucional
            </h2>
            <p className="text-lg text-[#0a0a0a]/60 max-w-2xl mx-auto" style={{ textAlign: 'center', marginLeft: 'auto', marginRight: 'auto' }}>
              Nossa equipe reúne profissionais com trajetória consolidada em instituições 
              financeiras de primeira linha, grandes incorporadoras e consultorias globais.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
            {leaders.map((leader, index) => (
            <motion.div
              key={leader.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-white border border-[#0a0a0a]/5 hover:border-[#1a4d5c]/20 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-[380px] overflow-hidden bg-[#e5e5e5]">
                <ImageWithFallback
                  src={leader.image}
                  alt={leader.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-3xl text-[#0a0a0a] mb-2">
                      {leader.name}
                    </h3>
                    <p className="text-base text-[#1a4d5c] tracking-wide uppercase">
                      {leader.role}
                    </p>
                  </div>
                  <a
                    href="#linkedin"
                    className="text-[#0a0a0a]/40 hover:text-[#1a4d5c] transition-colors duration-200"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={20} />
                  </a>
                </div>

                <p className="text-base text-[#0a0a0a]/70 leading-relaxed" style={{ whiteSpace: 'pre-line', marginBottom: '1rem' }}>
                  {leader.bio}
                </p>

                <div className="border-t border-[#0a0a0a]/5" style={{ paddingTop: '1rem' }}>
                  <p className="text-sm text-[#0a0a0a]/50 tracking-wide">
                    {leader.credentials}
                  </p>
                </div>
              </div>
            </motion.div>
            ))}
          </div>

          {/* Bottom Note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-center"
            style={{ marginTop: '4rem' }}
          >
            <div className="inline-block px-8 py-5 border border-[#0a0a0a]/10 bg-white">
              <p className="text-base text-[#0a0a0a]/60 tracking-wide max-w-3xl">
                Nosso time combina décadas de experiência em bancos de investimento, gestão de 
                ativos imobiliários e auditoria estratégica, garantindo visão multidisciplinar e 
                execução técnica de excelência.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

