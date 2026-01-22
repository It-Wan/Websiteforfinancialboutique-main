import { motion } from 'motion/react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const stats = [
  { value: 'R$ 8.5B+', label: 'Volume Transacionado' },
  { value: '150+', label: 'Projetos Estruturados' },
  { value: '25+', label: 'Clientes Institucionais' },
  { value: '15 Anos', label: 'Experiência Consolidada' },
];

export function Stats() {
  return (
    <section className="section relative py-24 lg:py-32 bg-[#0a0a0a] overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1750810908078-a4729905bf4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMHNreWxpbmUlMjBuaWdodHxlbnwxfHx8fDE3NjkwMTQ4ODR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Urban Skyline"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/80 to-[#0a0a0a]" />
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="mb-6 text-white/95">
            Resultados em Números
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Nossa expertise se reflete em transações de alto valor e relacionamentos 
            duradouros com as principais instituições do setor.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="mb-3 text-4xl lg:text-5xl text-white/95 tracking-tight">
                {stat.value}
              </div>
              <div className="text-sm text-white/50 tracking-wide uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

