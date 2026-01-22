import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function Hero() {
  return (
    <section id="home" className="section section--hero relative min-h-screen flex items-center bg-[#0a0a0a]">
      <div className="container mx-auto px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-10"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="inline-block mb-6 px-4 py-2 border border-[#1a4d5c]/30 bg-[#1a4d5c]/5"
            >
              <span className="text-xs tracking-[0.2em] uppercase text-[#1a4d5c]">
                Consultoria Estratégica
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mb-6 text-white/95"
            >
              Conectamos capital, viabilidade e execução para transformar projetos em negócios sólidos.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg text-white/60 mb-10 max-w-xl leading-relaxed"
            >
              Aceleramos projetos imobiliários de alto valor com assessoria financeira e 
              estratégica especializada para grandes incorporadoras, investidores institucionais 
              e instituições financeiras.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                to="/servicos"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#1a4d5c] text-white text-sm tracking-wide hover:bg-[#246070] transition-colors duration-200 group"
              >
                Nossos Serviços
                <ArrowRight 
                  size={16} 
                  className="transition-transform duration-200 group-hover:translate-x-1" 
                />
              </Link>
              
              <Link
                to="/sobre"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/10 text-white/90 text-sm tracking-wide hover:bg-white/5 transition-colors duration-200"
              >
                Sobre Nós
              </Link>
            </motion.div>
          </motion.div>

          {/* Image Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative h-[500px] lg:h-[600px]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#1a4d5c]/20 to-transparent z-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent z-10" />
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1718066236074-13f8cf7ae93e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZ3xlbnwxfHx8fDE3NjkwODY4MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Corporate Architecture"
              className="w-full h-full object-cover"
            />
            
            {/* Decorative Elements */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-l-2 border-b-2 border-[#1a4d5c]/30 z-20" />
            <div className="absolute -top-4 -right-4 w-24 h-24 border-r-2 border-t-2 border-[#1a4d5c]/30 z-20" />
          </motion.div>
        </div>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, #ffffff 2px, #ffffff 3px),
                           repeating-linear-gradient(90deg, transparent, transparent 2px, #ffffff 2px, #ffffff 3px)`,
          backgroundSize: '60px 60px'
        }} />
      </div>
    </section>
  );
}

