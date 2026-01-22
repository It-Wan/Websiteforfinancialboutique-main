import { motion } from 'motion/react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const services = [
  {
    title: 'Captação de Capital',
    description: 'Estruturamos ofertas para investidores qualificados e institucionais. Modelagem de equity, mezzanino e dívida sênior com condições competitivas e alinhamento estratégico entre incorporadoras e fontes de capital.',
    image: 'https://images.unsplash.com/photo-1496180470114-6ef490f3ff22?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzY5MDY4MDg4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    imagePosition: 'right' as const,
  },
  {
    title: 'Operações com a Caixa',
    description: 'Assessoria especializada em financiamentos habitacionais, produção e aquisição junto à Caixa Econômica Federal. Navegamos processos complexos, garantindo aprovação ágil e condições otimizadas para incorporadoras e investidores.',
    image: 'https://images.unsplash.com/photo-1768942236414-989ecf39d859?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3Zlcm5tZW50JTIwYnVpbGRpbmclMjBpbnN0aXR1dGlvbmFsfGVufDF8fHx8MTc2OTA4NzAzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    imagePosition: 'left' as const,
  },
  {
    title: 'Estruturação Financeira',
    description: 'Desenvolvemos arquitetura de capital para projetos complexos. SPEs, holding, regime de tributação, garantias e governança corporativa alinhados à estratégia fiscal e operacional do empreendimento.',
    image: 'https://images.unsplash.com/photo-1744782211816-c5224434614f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBjaGFydHMlMjBkYXRhfGVufDF8fHx8MTY5MDgwNDkxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    imagePosition: 'right' as const,
  },
  {
    title: 'Viabilidade Econômico-Financeira',
    description: 'Análise técnica de viabilidade com projeções de fluxo de caixa, sensibilidade de premissas e stress tests. Modelagem que orienta decisões de go/no-go com base em métricas consolidadas: TIR, VPL, payback e múltiplos sobre equity.',
    image: 'https://images.unsplash.com/photo-1723987251277-18fc0a1effd0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGFuYWx5c2lzJTIwcGxhbm5pbmd8ZW58MXx8fHwxNzY5MDg3MDM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    imagePosition: 'left' as const,
  },
];

export function Services() {
  return (
    <section id="servicos" className="section relative py-24 lg:py-32 bg-[#0a0a0a]">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
          style={{ marginBottom: '5rem' }}
        >
          <div className="inline-block mb-4 px-4 py-2 border border-[#1a4d5c]/30 bg-[#1a4d5c]/5">
            <span className="text-xs tracking-[0.2em] uppercase text-[#1a4d5c]">
              Nossos Serviços
            </span>
          </div>
        </motion.div>

        <div className="space-y-24 lg:space-y-32">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className={index === 0 || index === 2
                ? "grid lg:grid-cols-2 lg:grid-rows-2 gap-8 lg:gap-16"
                : `grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
                    service.imagePosition === 'left' ? 'lg:grid-flow-dense' : ''
                  }`
              }
              style={index === 0 ? { marginTop: '3rem' } : {}}
            >
              {index === 0 || index === 2 ? (
                <>
                  {index === 0 ? (
                    <>
                      {/* Texto no quadrante superior esquerdo */}
                      <div className="flex items-center lg:col-start-1 lg:row-start-1">
                        <div className="max-w-xl">
                          <h2 className="mb-6 text-white/95 text-3xl lg:text-4xl">
                            Soluções Estratégicas
                          </h2>
                          <p className="text-lg text-white/60 leading-relaxed">
                            Assessoria técnica e financeira para estruturação e execução de operações 
                            complexas no mercado imobiliário corporativo.
                          </p>
                        </div>
                      </div>

                      {/* Imagem no quadrante superior direito */}
                      <div className="relative h-[400px] lg:h-[500px] lg:col-start-2 lg:row-start-1">
                        <div className="absolute inset-0 border border-white/5" />
                        <div className="absolute inset-0 bg-gradient-to-br from-[#1a4d5c]/10 to-transparent z-10" />
                        <ImageWithFallback
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover"
                        />
                        
                        {/* Service Number */}
                        <div className="absolute top-6 right-6 z-20">
                          <div className="w-16 h-16 border border-white/20 flex items-center justify-center bg-[#0a0a0a]/80 backdrop-blur-sm">
                            <span className="text-2xl text-white/40 font-light">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Título e descrição no quadrante inferior esquerdo */}
                      <div className="flex items-center lg:col-start-1 lg:row-start-2">
                        <div className="max-w-xl">
                          <h3 className="mb-6 text-white/95 text-3xl lg:text-4xl">
                            {service.title}
                          </h3>
                          <p className="text-white/60 text-base lg:text-lg leading-relaxed mb-8">
                            {service.description}
                          </p>
                          <div className="h-px w-24 bg-[#1a4d5c]" />
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Texto no quadrante superior esquerdo para Estruturação Financeira */}
                      <div className="flex items-center lg:col-start-1 lg:row-start-1">
                        <div className="max-w-xl">
                          <h3 className="mb-6 text-white/95 text-3xl lg:text-4xl">
                            {service.title}
                          </h3>
                          <p className="text-white/60 text-base lg:text-lg leading-relaxed">
                            {service.description}
                          </p>
                        </div>
                      </div>

                      {/* Imagem no quadrante superior direito */}
                      <div className="relative h-[400px] lg:h-[500px] lg:col-start-2 lg:row-start-1">
                        <div className="absolute inset-0 border border-white/5" />
                        <div className="absolute inset-0 bg-gradient-to-br from-[#1a4d5c]/10 to-transparent z-10" />
                        <ImageWithFallback
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover"
                        />
                        
                        {/* Service Number */}
                        <div className="absolute top-6 right-6 z-20">
                          <div className="w-16 h-16 border border-white/20 flex items-center justify-center bg-[#0a0a0a]/80 backdrop-blur-sm">
                            <span className="text-2xl text-white/40 font-light">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </>
              ) : (
                <>
                  {/* Image */}
                  <div
                    className={`relative h-[400px] lg:h-[500px] ${
                      service.imagePosition === 'left' ? 'lg:col-start-1' : 'lg:col-start-2'
                    }`}
                  >
                    <div className="absolute inset-0 border border-white/5" />
                    <div className="absolute inset-0 bg-gradient-to-br from-[#1a4d5c]/10 to-transparent z-10" />
                    <ImageWithFallback
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Service Number */}
                    <div className="absolute top-6 right-6 z-20">
                      <div className="w-16 h-16 border border-white/20 flex items-center justify-center bg-[#0a0a0a]/80 backdrop-blur-sm">
                        <span className="text-2xl text-white/40 font-light">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div
                    className={`flex ${
                      service.imagePosition === 'left' ? 'lg:col-start-2' : 'lg:col-start-1'
                    }`}
                    style={index === 2 
                      ? { 
                          alignItems: 'flex-start', 
                          justifyContent: 'center',
                          alignSelf: 'start'
                        } 
                      : { 
                          alignItems: 'center', 
                          justifyContent: 'center',
                          minHeight: '100%' 
                        }
                    }
                  >
                    <div className="max-w-xl">
                      <h3 className="mb-6 text-white/95 text-3xl lg:text-4xl">
                        {service.title}
                      </h3>
                      <p className="text-white/60 text-base lg:text-lg leading-relaxed mb-8">
                        {service.description}
                      </p>
                      <div className="h-px w-24 bg-[#1a4d5c]" />
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Grid Pattern */}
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

