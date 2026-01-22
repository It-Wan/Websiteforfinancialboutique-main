import { CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const expertiseAreas = [
  'Incorporadoras de médio e grande porte',
  'Fundos de investimento imobiliário',
  'Family offices e investidores qualificados',
  'Instituições financeiras e securitizadoras',
  'Gestoras de recursos imobiliários',
  'Private equity focado em real estate',
];

export function Expertise() {
  return (
    <section className="section relative py-24 lg:py-32 bg-[#0a0a0a]">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[400px] lg:h-[500px] order-2 lg:order-1"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#1a4d5c]/20 to-transparent z-10" />
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1673551799304-b81cce68c308?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0b3dlcnxlbnwxfHx8fDE3NjkwMzMxNDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Modern Office Tower"
              className="w-full h-full object-cover"
            />
            
            {/* Decorative Border */}
            <div className="absolute inset-0 border border-[#1a4d5c]/20 z-20 pointer-events-none" />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <div className="inline-block mb-6 px-4 py-2 border border-[#1a4d5c]/30 bg-[#1a4d5c]/5">
              <span className="text-xs tracking-[0.2em] uppercase text-[#1a4d5c]">
                Expertise
              </span>
            </div>

            <h2 className="mb-6 text-white/95">
              Clientes & Segmentos
            </h2>

            <p className="text-lg text-white/60 mb-10 leading-relaxed">
              Atuamos exclusivamente com clientes institucionais e investidores qualificados 
              que buscam excelência técnica e rigor analítico em suas decisões estratégicas.
            </p>

            <div className="space-y-4">
              {expertiseAreas.map((area, index) => (
                <motion.div
                  key={area}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 
                    size={20} 
                    className="text-[#1a4d5c] mt-0.5 flex-shrink-0" 
                  />
                  <span className="text-white/70 text-sm">
                    {area}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

