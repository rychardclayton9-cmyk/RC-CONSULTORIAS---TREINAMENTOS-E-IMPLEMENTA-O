import React, { useState } from 'react';
import fotoImg from '../assets/Foto.png';

export default function LandingPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="antialiased selection:bg-blue-950 selection:text-white">
      {/* Header */}
      <header className="fixed w-full top-0 z-50 glass-nav transition-all duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-20">
                  <div className="flex-shrink-0 flex items-center gap-2">
                      <span className="text-3xl font-bold text-white tracking-tighter">RC<span className="text-amber-500">.</span></span>
                  </div>
                  
                  {/* Desktop Menu */}
                  <nav className="hidden md:flex space-x-8">
                      <a href="#inicio" className="text-blue-100 hover:text-amber-400 font-medium transition-colors">Início</a>
                      <a href="#sobre" className="text-blue-100 hover:text-amber-400 font-medium transition-colors">Sobre Mim</a>
                      <a href="#metodo" className="text-blue-100 hover:text-amber-400 font-medium transition-colors">O Método</a>
                      <a href="#agentes" className="text-blue-100 hover:text-amber-400 font-medium transition-colors">Agentes IA</a>
                      <a href="#contato" className="text-blue-100 hover:text-amber-400 font-medium transition-colors">Contato</a>
                  </nav>

                  <div className="hidden md:flex">
                      <a href="https://wa.me/5592993581078" target="_blank" rel="noreferrer" className="bg-blue-950 hover:bg-amber-600 text-white font-bold py-2 px-6 rounded-full transition-all transform hover:scale-105 flex items-center gap-2">
                          <i className="fab fa-whatsapp text-lg"></i> Falar Agora
                      </a>
                  </div>

                  {/* Mobile menu button */}
                  <div className="md:hidden flex items-center">
                      <button onClick={toggleMobileMenu} className="text-blue-100 hover:text-white focus:outline-none">
                          <i className="fas fa-bars text-2xl"></i>
                      </button>
                  </div>
              </div>
          </div>

          {/* Mobile Menu */}
          <div className={`md:hidden bg-blue-900 border-b border-blue-800 ${isMobileMenuOpen ? 'block' : 'hidden'}`}>
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                  <a href="#inicio" onClick={closeMobileMenu} className="block px-3 py-2 text-base font-medium text-blue-100 hover:text-amber-400">Início</a>
                  <a href="#sobre" onClick={closeMobileMenu} className="block px-3 py-2 text-base font-medium text-blue-100 hover:text-amber-400">Sobre Mim</a>
                  <a href="#metodo" onClick={closeMobileMenu} className="block px-3 py-2 text-base font-medium text-blue-100 hover:text-amber-400">O Método</a>
                  <a href="#agentes" onClick={closeMobileMenu} className="block px-3 py-2 text-base font-medium text-blue-100 hover:text-amber-400">Agentes IA</a>
                  <a href="#contato" onClick={closeMobileMenu} className="block px-3 py-2 text-base font-medium text-blue-100 hover:text-amber-400">Contato</a>
              </div>
          </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
          <div className="absolute inset-0 z-0">
              <div className="absolute inset-0 bg-blue-950 opacity-90 z-10"></div>
              <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" alt="Background AI" className="w-full h-full object-cover" />
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
              <div className="text-center max-w-4xl mx-auto">
                  <h2 className="text-amber-500 font-semibold tracking-wide uppercase text-sm md:text-base mb-4">RC Consultoria, Treinamento e Implementação</h2>
                  <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                      Resultados extraordinários com <span className="gradient-text">agentes ultra inteligentes</span> e estratégias de alto impacto.
                  </h1>
                  <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                      Não para vender consultoria, mas pra ensinar empresas a funcionarem com inteligência e previsibilidade. Porque no fim das contas, não vence quem trabalha mais. Vence quem trabalha certo.
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center gap-4">
                      <a href="https://wa.me/5592993581078" target="_blank" rel="noreferrer" className="bg-blue-950 hover:bg-amber-600 text-white font-bold py-4 px-8 rounded-full text-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg shadow-amber-500/30">
                          <i className="fab fa-whatsapp text-xl"></i> Agendar Diagnóstico
                      </a>
                      <a href="#problema" className="bg-blue-900 hover:bg-blue-800 border border-blue-600 text-white font-semibold py-4 px-8 rounded-full text-lg transition-all flex items-center justify-center gap-2">
                          Entender o Método <i className="fas fa-arrow-down"></i>
                      </a>
                  </div>
              </div>
          </div>
      </section>

      {/* O Problema Section */}
      <section id="problema" className="py-20 bg-blue-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <div>
                      <h3 className="text-amber-500 font-semibold uppercase tracking-wider mb-2">A Mudança Silenciosa</h3>
                      <h2 className="text-3xl md:text-4xl font-bold mb-6">O Que Ninguém Conta Sobre o Mercado</h2>
                      
                      <div className="space-y-6 text-blue-100 text-lg">
                          <p>Às vezes, o que destrói uma empresa não é a crise. É o silêncio entre uma mensagem que não foi respondida e um cliente que nunca mais voltou.</p>
                          <p>Enquanto você lê isso, alguém está fechando uma venda só porque respondeu dois minutos mais rápido. Alguém está ganhando mercado só porque aprendeu a organizar o que você ainda tenta controlar no caderno ou no grupo da equipe.</p>
                          <p>A verdade é dura: o mercado não espera mais. E quem não se estrutura, acaba servindo quem se estruturou.</p>
                          <div className="p-6 bg-blue-950 border-l-4 border-amber-500 rounded-r-lg mt-8">
                              <p className="font-medium text-white italic">"O mercado não está mais competindo por preço — está competindo por eficiência. O cliente não quer mais 'o mais barato', ele quer quem resolve mais rápido."</p>
                          </div>
                      </div>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-6">
                      <div className="bg-blue-800 p-8 rounded-2xl card-hover border border-blue-800">
                          <div className="w-12 h-12 bg-blue-950 rounded-full flex items-center justify-center mb-6 text-amber-500 text-xl">
                              <i className="fas fa-eye-slash"></i>
                          </div>
                          <h4 className="text-xl font-bold text-white mb-3">O Efeito Invisível</h4>
                          <p className="text-blue-200">Caos operacional. É quando todo mundo trabalha muito, mas ninguém sabe dizer exatamente o que deu resultado. Pequenas falhas, repetidas todo dia, viram um buraco no lucro.</p>
                      </div>
                      
                      <div className="bg-blue-800 p-8 rounded-2xl card-hover border border-blue-800">
                          <div className="w-12 h-12 bg-blue-950 rounded-full flex items-center justify-center mb-6 text-amber-500 text-xl">
                              <i className="fas fa-key"></i>
                          </div>
                          <h4 className="text-xl font-bold text-white mb-3">A Virada de Chave</h4>
                          <p className="text-blue-200">O primeiro passo de toda empresa que cresce é simples: organizar o que já existe. Não é sobre investir mais, nem contratar mais. É sobre entender o que está travando o crescimento e corrigir com método.</p>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Impacto Financeiro Section */}
      <section id="impacto" className="py-20 bg-blue-950 border-t border-blue-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-16">
                  <h3 className="text-amber-500 font-semibold uppercase tracking-wider mb-2">A Conta Que Ninguém Faz</h3>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">Exemplos Práticos de Impacto Financeiro</h2>
                  <p className="text-blue-200 text-lg">Para deixar isso claro, vou trazer alguns cenários simples, baseados em situações comuns de distribuidoras e empresas de vendas.</p>
              </div>

              {/* Cards de Impacto */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                  <div className="bg-blue-900 p-6 rounded-2xl border border-blue-800 card-hover">
                      <div className="text-amber-500 mb-4"><i className="fas fa-shopping-cart text-3xl"></i></div>
                      <h4 className="text-white font-bold mb-2">Falta de Recompra</h4>
                      <p className="text-blue-200 text-sm mb-4">Se 50 clientes deixam de fazer uma recompra média de R$ 100/semana.</p>
                      <p className="text-red-400 font-bold text-xl">- R$ 20.000 <span className="text-sm font-normal text-blue-300">/mês</span></p>
                  </div>
                  <div className="bg-blue-900 p-6 rounded-2xl border border-blue-800 card-hover">
                      <div className="text-amber-500 mb-4"><i className="fas fa-comment-dollar text-3xl"></i></div>
                      <h4 className="text-white font-bold mb-2">Atendimento Passivo</h4>
                      <p className="text-blue-200 text-sm mb-4">20 clientes/dia compram só o básico, sem levar R$ 20 a R$ 30 a mais por falta de condução.</p>
                      <p className="text-red-400 font-bold text-xl">- R$ 18.000 <span className="text-sm font-normal text-blue-300">/mês</span></p>
                  </div>
                  <div className="bg-blue-900 p-6 rounded-2xl border border-blue-800 card-hover">
                      <div className="text-amber-500 mb-4"><i className="fas fa-user-clock text-3xl"></i></div>
                      <h4 className="text-white font-bold mb-2">Clientes Inativos</h4>
                      <p className="text-blue-200 text-sm mb-4">Base de 80 a 100 clientes parados com ticket médio de R$ 70 a R$ 100.</p>
                      <p className="text-red-400 font-bold text-xl">- R$ 10.000 <span className="text-sm font-normal text-blue-300">/mês</span></p>
                  </div>
                  <div className="bg-blue-900 p-6 rounded-2xl border border-blue-800 card-hover">
                      <div className="text-amber-500 mb-4"><i className="fas fa-users-slash text-3xl"></i></div>
                      <h4 className="text-white font-bold mb-2">Falta de Padrão</h4>
                      <p className="text-blue-200 text-sm mb-4">Perda de R$ 30 a R$ 50/dia por colaborador em uma equipe de 4 pessoas.</p>
                      <p className="text-red-400 font-bold text-xl">- R$ 6.000 <span className="text-sm font-normal text-blue-300">/mês</span></p>
                  </div>
              </div>

              {/* Total Loss Highlight */}
              <div className="bg-gradient-to-r from-blue-900 to-blue-800 p-8 rounded-2xl border border-red-500/30 text-center mb-16">
                  <p className="text-blue-100 text-lg mb-2">Somando esses cenários de forma conservadora, é possível ter entre</p>
                  <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-4">R$ 30.000 a <span className="text-red-500">R$ 60.000</span> por mês</h3>
                  <p className="text-amber-400 font-medium text-lg">que deixam de ser aproveitados dentro da própria operação.</p>
              </div>

              {/* Solução: Hoje vs Com Organização */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div>
                      <h3 className="text-2xl font-bold text-white mb-4">A correção disso não exige mudança estrutural nem investimento pesado.</h3>
                      <p className="text-blue-100 mb-6">O ajuste está em organizar o que já existe. Na prática, isso envolve passar a ter controle sobre quem compra, quanto compra e quando compra, estruturar o atendimento para conduzir a venda e não apenas responder, criar um padrão para a equipe e estabelecer uma rotina de acompanhamento dos clientes.</p>
                  </div>
                  
                  <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row gap-4 bg-blue-900 p-4 rounded-xl border border-blue-800">
                          <div className="flex-1">
                              <span className="text-red-400 text-xs font-bold uppercase tracking-wider">Hoje</span>
                              <p className="text-blue-200 text-sm mt-1">O cliente compra e depende dele voltar.</p>
                          </div>
                          <div className="hidden sm:flex items-center text-blue-400"><i className="fas fa-arrow-right"></i></div>
                          <div className="flex-1">
                              <span className="text-green-400 text-xs font-bold uppercase tracking-wider">Com Organização</span>
                              <p className="text-white text-sm mt-1">Ele entra num fluxo e passa a ser estimulado a recomprar no momento certo.</p>
                          </div>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-4 bg-blue-900 p-4 rounded-xl border border-blue-800">
                          <div className="flex-1">
                              <span className="text-red-400 text-xs font-bold uppercase tracking-wider">Hoje</span>
                              <p className="text-blue-200 text-sm mt-1">O atendimento responde o que o cliente pede.</p>
                          </div>
                          <div className="hidden sm:flex items-center text-blue-400"><i className="fas fa-arrow-right"></i></div>
                          <div className="flex-1">
                              <span className="text-green-400 text-xs font-bold uppercase tracking-wider">Com Estrutura</span>
                              <p className="text-white text-sm mt-1">Ele responde, sugere, direciona e aumenta o valor da venda.</p>
                          </div>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-4 bg-blue-900 p-4 rounded-xl border border-blue-800">
                          <div className="flex-1">
                              <span className="text-red-400 text-xs font-bold uppercase tracking-wider">Hoje</span>
                              <p className="text-blue-200 text-sm mt-1">As decisões são mais baseadas no dia a dia.</p>
                          </div>
                          <div className="hidden sm:flex items-center text-blue-400"><i className="fas fa-arrow-right"></i></div>
                          <div className="flex-1">
                              <span className="text-green-400 text-xs font-bold uppercase tracking-wider">Com Organização</span>
                              <p className="text-white text-sm mt-1">Passam a ter base em informações simples e claras.</p>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Sobre Mim Section */}
      <section id="sobre" className="py-20 bg-blue-950 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <div className="order-2 lg:order-1 relative">
                      <div className="absolute inset-0 bg-blue-950 rounded-2xl transform translate-x-4 translate-y-4 opacity-20"></div>
                      <img src={fotoImg} alt="Rychard Clayton" className="relative rounded-2xl shadow-2xl w-full object-cover aspect-[4/5] grayscale hover:grayscale-0 transition-all duration-500" />
                      
                      <div className="absolute bottom-6 left-6 right-6 bg-blue-950/90 backdrop-blur p-6 rounded-xl border border-blue-800">
                          <h4 className="text-white font-bold text-xl">Rychard Clayton</h4>
                          <p className="text-amber-400 font-medium">CEO & Especialista em Automação</p>
                      </div>
                  </div>
                  
                  <div className="order-1 lg:order-2">
                      <h3 className="text-amber-500 font-semibold uppercase tracking-wider mb-2">Quem Sou Eu</h3>
                      <h2 className="text-3xl md:text-4xl font-bold mb-6">A base de tudo é a prática.</h2>
                      
                      <div className="space-y-5 text-blue-100">
                          <p>Minha trajetória não começou em escritório, começou na rua. Desde muito novo, precisei aprender na prática o que muita gente só vê na teoria: vender, lidar com pessoas, entender comportamento, se adaptar rápido e resolver problema sem desculpa. Não foi uma escolha, foi necessidade. E foi exatamente isso que construiu a base de tudo.</p>
                          
                          <p>Entrei cedo no trabalho, assumi responsabilidade antes da hora e vivi a pressão que forma ou quebra. No meu caso, formou.</p>
                          
                          <p>Ao longo do caminho, passei por diferentes ambientes, conheci realidades duras e também oportunidades mal aproveitadas. Sempre tive um incômodo muito claro: dava pra fazer melhor. Muito melhor. Com o tempo, entendi que esse incômodo era visão.</p>
                          
                          <p>Foi isso que me deu postura, clareza e, principalmente, um padrão alto. Nunca me comparei com ninguém, porque o meu parâmetro sempre fui eu. Evoluir todos os dias deixou de ser opção e virou compromisso.</p>
                          
                          <p className="font-semibold text-white">A RC Consultoria nasceu desse processo.</p>
                          
                          <p>Não é uma empresa baseada em teoria bonita ou promessa vazia. É construída em cima de vivência real, aplicação prática e resultado. Aqui, estratégia não fica no papel, ela vira ação. E ação vira crescimento.</p>
                          
                          <p>Hoje, ajudamos empresas a organizar, estruturar e escalar suas vendas com inteligência, método e tecnologia. Atuamos direto no problema, ajustando processo, comportamento e performance do time. E isso é só o começo.</p>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Serviços / Habilidades */}
      <section className="py-20 bg-blue-900 border-y border-blue-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-16">O Olhar Que Faltava</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="bg-blue-950 p-10 rounded-2xl border border-blue-800 text-left card-hover">
                      <div className="w-16 h-16 bg-blue-900 rounded-xl flex items-center justify-center mb-6 text-amber-500 text-3xl shadow-lg">
                          <i className="fas fa-users-cog"></i>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-4">Treinamento</h3>
                      <p className="text-amber-400 font-medium mb-4">A Mudança Que Começa Nas Pessoas</p>
                      <p className="text-blue-200">Treinar não é repetir instrução. Treinar é mudar comportamento. Na RC, o treinamento acontece dentro da rotina. A equipe aprende no ambiente onde trabalha, com simulações reais, microaulas curtas e acompanhamento constante. O resultado é um time que trabalha com segurança e autonomia.</p>
                  </div>
                  
                  <div className="bg-blue-950 p-10 rounded-2xl border border-blue-800 text-left card-hover">
                      <div className="w-16 h-16 bg-blue-900 rounded-xl flex items-center justify-center mb-6 text-amber-500 text-3xl shadow-lg">
                          <i className="fas fa-cogs"></i>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-4">Implementação</h3>
                      <p className="text-amber-400 font-medium mb-4">Onde o Plano Vira Resultado</p>
                      <p className="text-blue-200">Depois de diagnosticar e treinar, instalamos os Agentes Inteligentes. Ferramentas práticas que automatizam o que é repetitivo e liberam tempo pro que é estratégico. Nada substitui ninguém — organizamos o que já existe pra funcionar melhor. Velocidade, precisão e previsibilidade.</p>
                  </div>
              </div>
          </div>
      </section>

      {/* Projeto Destaque: Agentes Inteligentes */}
      <section id="agentes" className="py-24 bg-blue-950 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-950 rounded-full mix-blend-multiply filter blur-[128px] opacity-10"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-10"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="text-center max-w-3xl mx-auto mb-16">
                  <h3 className="text-amber-500 font-semibold uppercase tracking-wider mb-2">Tecnologia Aplicada</h3>
                  <h2 className="text-3xl md:text-5xl font-bold mb-6">Os Agentes Inteligentes RC</h2>
                  <p className="text-xl text-blue-200">Eles não bagunçam o que você tem — eles se conectam a tudo o que já funciona para gerar velocidade, precisão e previsibilidade.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  <div className="bg-blue-900 p-8 rounded-2xl border border-blue-800 card-hover relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-950/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                      <div className="text-4xl mb-6">🤝</div>
                      <h4 className="text-xl font-bold text-white mb-3">1. Agente de Atendimento Omnichannel</h4>
                      <p className="text-blue-200 text-sm mb-4">Centraliza WhatsApp, Instagram, e-mail e telefone. Cada mensagem vira um protocolo. O cliente é atendido em segundos.</p>
                      <p className="text-amber-400 text-sm font-medium border-t border-blue-800 pt-4 mt-auto">Resultado: Atendimento veloz, organizado e com histórico completo.</p>
                  </div>

                  <div className="bg-blue-900 p-8 rounded-2xl border border-blue-800 card-hover relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-9500/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                      <div className="text-4xl mb-6">💼</div>
                      <h4 className="text-xl font-bold text-white mb-3">2. Agente Comercial</h4>
                      <p className="text-blue-200 text-sm mb-4">Capta leads automaticamente, qualifica, gera propostas e agenda follow-ups sem depender da memória de ninguém.</p>
                      <p className="text-amber-400 text-sm font-medium border-t border-blue-800 pt-4 mt-auto">Resultado: Mais conversões e um funil de vendas previsível.</p>
                  </div>

                  <div className="bg-blue-900 p-8 rounded-2xl border border-blue-800 card-hover relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-9500/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                      <div className="text-4xl mb-6">💬</div>
                      <h4 className="text-xl font-bold text-white mb-3">3. Agente de Pós-venda e Fidelização</h4>
                      <p className="text-blue-200 text-sm mb-4">Acompanha o processo após a compra: confirma entrega, coleta feedback, ativa garantia e dispara campanhas.</p>
                      <p className="text-amber-400 text-sm font-medium border-t border-blue-800 pt-4 mt-auto">Resultado: Clientes satisfeitos e taxa de recompra maior.</p>
                  </div>

                  <div className="bg-blue-900 p-8 rounded-2xl border border-blue-800 card-hover relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-9500/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                      <div className="text-4xl mb-6">📦</div>
                      <h4 className="text-xl font-bold text-white mb-3">4. Agente de Estoque e Reposição</h4>
                      <p className="text-blue-200 text-sm mb-4">Monitora o estoque em tempo real, prevê rupturas, sugere compras e gera alertas automáticos.</p>
                      <p className="text-amber-400 text-sm font-medium border-t border-blue-800 pt-4 mt-auto">Resultado: Estoque equilibrado e capital de giro saudável.</p>
                  </div>

                  <div className="bg-blue-900 p-8 rounded-2xl border border-blue-800 card-hover relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-9500/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                      <div className="text-4xl mb-6">📣</div>
                      <h4 className="text-xl font-bold text-white mb-3">5. Agente de Marketing e Engajamento</h4>
                      <p className="text-blue-200 text-sm mb-4">Cria pautas, gera rascunhos de posts, campanhas segmentadas e mede resultados automaticamente.</p>
                      <p className="text-amber-400 text-sm font-medium border-t border-blue-800 pt-4 mt-auto">Resultado: Mais presença digital e geração contínua de leads.</p>
                  </div>

                  <div className="bg-blue-900 p-8 rounded-2xl border border-blue-800 card-hover relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-9500/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                      <div className="text-4xl mb-6">🧾</div>
                      <h4 className="text-xl font-bold text-white mb-3">6. Agente Administrativo & Processos</h4>
                      <p className="text-blue-200 text-sm mb-4">Padroniza tarefas repetitivas, envia documentos, cria relatórios e mantém histórico automático das rotinas.</p>
                      <p className="text-amber-400 text-sm font-medium border-t border-blue-800 pt-4 mt-auto">Resultado: Menos retrabalho e equipe focada no que importa.</p>
                  </div>
              </div>

              <div className="mt-8 bg-gradient-to-r from-blue-900 to-blue-800 p-8 md:p-12 rounded-2xl border border-amber-500/30 flex flex-col md:flex-row items-center gap-8">
                  <div className="text-6xl md:text-8xl">📊</div>
                  <div>
                      <h4 className="text-2xl font-bold text-white mb-3">7. Agente de Inteligência Estratégica</h4>
                      <p className="text-blue-100 mb-4">Transforma dados em visão. Analisa informações de vendas, estoque, marketing e atendimento, entregando relatórios inteligentes. É como se tivesse um painel de controle do próprio negócio — prático, direto e visual.</p>
                      <p className="text-amber-400 font-bold">Resultado: Decisões rápidas, gestão clara e crescimento sustentado.</p>
                  </div>
              </div>

              <div className="mt-12 text-center">
                  <div className="inline-block bg-blue-900 border border-blue-800 rounded-full px-6 py-3">
                      <span className="text-2xl mr-2">🔗</span>
                      <span className="font-bold text-white">Sistema Vivo RC:</span>
                      <span className="text-blue-200 ml-2">Todos os agentes se conectam, aprendem e melhoram a rotina a cada semana.</span>
                  </div>
              </div>
          </div>
      </section>

      {/* O Método RC Section */}
      <section id="metodo" className="py-20 bg-blue-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-16">
                  <h3 className="text-amber-500 font-semibold uppercase tracking-wider mb-2">Passo a Passo</h3>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">O Método RC de Implementação</h2>
                  <p className="text-blue-200 text-lg">Nada de planos confusos ou relatórios que ninguém lê. Cada etapa tem um propósito, um prazo e um resultado real.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  <div className="bg-blue-950 p-8 rounded-2xl border border-blue-800 relative">
                      <div className="absolute -top-5 -left-5 w-12 h-12 bg-blue-950 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">1</div>
                      <h4 className="text-xl font-bold text-white mb-3 mt-2">Imersão Rápida</h4>
                      <p className="text-amber-400 text-sm mb-3">Escutar antes de mexer</p>
                      <p className="text-blue-200 text-sm">Mergulho na rotina: observo o atendimento, as conversas, o jeito que a equipe se movimenta. Em poucos dias, os gargalos aparecem e o mapa da virada começa a se desenhar.</p>
                  </div>

                  <div className="bg-blue-950 p-8 rounded-2xl border border-blue-800 relative">
                      <div className="absolute -top-5 -left-5 w-12 h-12 bg-blue-9500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">2</div>
                      <h4 className="text-xl font-bold text-white mb-3 mt-2">Blueprint Sob Medida</h4>
                      <p className="text-amber-400 text-sm mb-3">Desenhar o sistema</p>
                      <p className="text-blue-200 text-sm">Montamos o projeto operacional identificando o que precisa ser automatizado, o que precisa de gente e o que precisa de processo. Tudo criado de acordo com a cultura do negócio.</p>
                  </div>

                  <div className="bg-blue-950 p-8 rounded-2xl border border-blue-800 relative">
                      <div className="absolute -top-5 -left-5 w-12 h-12 bg-blue-9500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">3</div>
                      <h4 className="text-xl font-bold text-white mb-3 mt-2">Piloto Controlado</h4>
                      <p className="text-amber-400 text-sm mb-3">Testar e provar em 30 dias</p>
                      <p className="text-blue-200 text-sm">Escolho de 1 a 3 áreas de impacto e ativo os primeiros agentes. Em 30 dias, o cliente já vê o efeito: resposta mais rápida, retrabalho caindo, dados fluindo.</p>
                  </div>

                  <div className="bg-blue-950 p-8 rounded-2xl border border-blue-800 relative">
                      <div className="absolute -top-5 -left-5 w-12 h-12 bg-blue-9500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">4</div>
                      <h4 className="text-xl font-bold text-white mb-3 mt-2">Treinamento Prático</h4>
                      <p className="text-amber-400 text-sm mb-3">Gente que sabe o que faz</p>
                      <p className="text-blue-200 text-sm">Treinamento em microlearning — aulas rápidas e aplicadas ao dia a dia. Ensino o vendedor a conduzir conversa, o atendimento a responder com precisão.</p>
                  </div>

                  <div className="bg-blue-950 p-8 rounded-2xl border border-blue-800 relative">
                      <div className="absolute -top-5 -left-5 w-12 h-12 bg-blue-9500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">5</div>
                      <h4 className="text-xl font-bold text-white mb-3 mt-2">Escalonamento</h4>
                      <p className="text-amber-400 text-sm mb-3">Crescer com controle</p>
                      <p className="text-blue-200 text-sm">Ampliamos o sistema pro restante da operação. Nascem os rituais de decisão: reuniões rápidas semanais, com base em dados. O caos dá lugar à confiança.</p>
                  </div>

                  <div className="bg-blue-950 p-8 rounded-2xl border border-blue-800 relative">
                      <div className="absolute -top-5 -left-5 w-12 h-12 bg-blue-9500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">6</div>
                      <h4 className="text-xl font-bold text-white mb-3 mt-2">Autonomia e Legado</h4>
                      <p className="text-amber-400 text-sm mb-3">A empresa crescendo sozinha</p>
                      <p className="text-blue-200 text-sm">O sistema funciona mesmo sem o dono presente. Entregamos o Playbook RC: manuais e checklists que garantem a continuidade. Não é dependência, é liberdade.</p>
                  </div>
              </div>
          </div>
      </section>

      {/* Convite / CTA Section */}
      <section id="contato" className="py-24 bg-blue-950 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/80 to-transparent"></div>
          
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-8">A Decisão</h2>
              <p className="text-xl text-blue-100 mb-8">
                  Toda virada começa com uma escolha. E a escolha que você tem hoje é simples: continuar repetindo os mesmos erros — ou construir um sistema que trabalha por você.
              </p>
              
              <div className="bg-blue-900/80 backdrop-blur-md p-10 rounded-3xl border border-amber-500/30 shadow-2xl mb-12">
                  <div className="text-5xl mb-6">📖</div>
                  <h3 className="text-2xl font-bold text-white mb-4">O Convite</h3>
                  <p className="text-blue-100 mb-6">Meu nome é Rychard Clayton, e o que eu te ofereço aqui não é uma consultoria. É um acordo de transformação. Eu entro no seu negócio pra entender, organizar e ativar tudo o que pode te levar a outro nível.</p>
                  <p className="text-amber-400 font-semibold text-lg mb-8">Sem promessas mágicas, sem enrolação, sem palavras bonitas que não viram ação.</p>
                  
                  <a href="https://wa.me/5592993581078" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold py-5 px-10 rounded-full text-xl transition-all transform hover:scale-105 shadow-lg shadow-green-500/30 w-full sm:w-auto">
                      <i className="fab fa-whatsapp text-3xl"></i>
                      (92) 99358-1078
                  </a>
                  <p className="mt-4 text-sm text-blue-200">Agende agora mesmo uma consultoria gratuita comigo.</p>
              </div>
          </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-950 py-12 border-t border-blue-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
                  <div>
                      <span className="text-3xl font-bold text-white tracking-tighter mb-4 block">RC<span className="text-amber-500">.</span></span>
                      <p className="text-blue-200 max-w-md">Resultados extraordinários com agentes ultra inteligentes e estratégias de alto impacto.</p>
                  </div>
                  <div>
                      <h4 className="text-white font-bold text-lg mb-4">Epílogo – O Legado</h4>
                      <p className="text-blue-200 text-sm mb-4">Toda revolução começa com um olhar diferente. O meu começou quando percebi que a tecnologia não veio pra substituir pessoas — veio pra potencializar resultados e libertar tempo pra viver melhor.</p>
                      <p className="text-blue-200 text-sm">Hoje, a RC não é apenas uma consultoria. É um movimento. E se você leu até aqui, já faz parte disso. Agora, o próximo passo é só agir. Porque o futuro não espera — e o seu sucesso também não.</p>
                  </div>
              </div>
              
              <div className="pt-8 border-t border-blue-700 flex flex-col md:flex-row justify-between items-center gap-4">
                  <p className="text-blue-300 text-sm">
                      &copy; 2026 RC Consultoria, Treinamento e Implementação. Todos os direitos reservados.
                  </p>
                  <div className="flex space-x-6">
                      <a href="https://wa.me/5592993581078" target="_blank" rel="noreferrer" className="text-blue-200 hover:text-amber-500 text-xl transition-colors">
                          <i className="fab fa-whatsapp"></i>
                      </a>
                      <a href="https://www.instagram.com/01rcconsultoria?igsh=andya2Z3ODh3bHd2" target="_blank" rel="noreferrer" className="text-blue-200 hover:text-amber-500 text-xl transition-colors">
                          <i className="fab fa-instagram"></i>
                      </a>
                      <a href="#" className="text-blue-200 hover:text-amber-500 text-xl transition-colors">
                          <i className="fab fa-linkedin"></i>
                      </a>
                  </div>
              </div>
          </div>
      </footer>
    </div>
  );
}
