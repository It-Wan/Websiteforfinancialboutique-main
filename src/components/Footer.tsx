import React from 'react';
import { Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#121212] border-t border-white/5">
      <div 
        className="container mx-auto px-6 lg:px-8"
        style={{ 
          paddingTop: '12rem',
          paddingBottom: '12rem'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6rem' }}>
          <div 
            className="grid md:grid-cols-3 items-start"
            style={{ 
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '6rem'
            }}
          >
            {/* Brand */}
            <div>
              <div className="mb-8">
                <img 
                  src="/logo1.png" 
                  alt="Stratégia" 
                  className="h-20 w-auto"
                />
              </div>
              <p className="text-sm text-white/50 leading-relaxed">
                Consultoria estratégica e financeira para o mercado imobiliário corporativo.
              </p>
            </div>

            {/* Links */}
            <div>
              <h3 className="text-xs text-white/90 mb-4 tracking-wide">
                Navegação
              </h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    to="/"
                    className="text-xs text-white/50 hover:text-white transition-colors duration-200"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/servicos"
                    className="text-xs text-white/50 hover:text-white transition-colors duration-200"
                  >
                    Serviços
                  </Link>
                </li>
                <li>
                  <Link
                    to="/sobre"
                    className="text-xs text-white/50 hover:text-white transition-colors duration-200"
                  >
                    Sobre
                  </Link>
                </li>
              </ul>
            </div>

            {/* Social */}
            <div>
              <h3 className="text-xs text-white/90 mb-4 tracking-wide">
                Redes Sociais
              </h3>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-white/50 hover:text-white transition-colors duration-200"
              >
                <Linkedin size={16} />
                LinkedIn
              </a>
            </div>
          </div>

          <div 
            className="border-t border-white/5 flex flex-col md:flex-row justify-between items-center"
            style={{ 
              paddingTop: '1rem',
              gap: '0.5rem'
            }}
          >
            <p className="text-xs text-white/40">
              © {currentYear} Stratégia. Todos os direitos reservados.
            </p>
            <div className="flex gap-4">
              <a
                href="#privacidade"
                className="text-xs text-white/40 hover:text-white/70 transition-colors duration-200"
              >
                Política de Privacidade
              </a>
              <a
                href="#termos"
                className="text-xs text-white/40 hover:text-white/70 transition-colors duration-200"
              >
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
