export function Login() {
  return (
    <section id="login" className="section section--tight relative py-24 lg:py-32 bg-[#0a0a0a]">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block mb-4 px-4 py-2 border border-[#1a4d5c]/30 bg-[#1a4d5c]/5">
              <span className="text-xs tracking-[0.2em] uppercase text-[#1a4d5c]">
                Acesso Restrito
              </span>
            </div>
            <h2 className="mb-6 text-white/95">
              Entrar na Plataforma
            </h2>
            <p className="text-lg text-white/60 max-w-md mx-auto">
              Faça login para acompanhar projetos, documentos e atualizações.
            </p>
          </div>

          <div className="bg-[#121212] border border-white/5 p-8">
            <form className="space-y-6">
              <div>
                <label htmlFor="login-email" className="block text-sm text-white/70 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="login-email"
                  autoComplete="email"
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-white/10 text-white text-sm focus:outline-none focus:border-[#1a4d5c]/50 transition-colors duration-200"
                  placeholder="seu@email.com"
                />
              </div>

              <div>
                <label htmlFor="login-password" className="block text-sm text-white/70 mb-2">
                  Senha
                </label>
                <input
                  type="password"
                  id="login-password"
                  autoComplete="current-password"
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-white/10 text-white text-sm focus:outline-none focus:border-[#1a4d5c]/50 transition-colors duration-200"
                  placeholder="Sua senha"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#1a4d5c] text-white text-sm tracking-wide hover:bg-[#246070] transition-colors duration-200 group"
              >
                Entrar
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

