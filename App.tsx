import React, { useState, useEffect } from 'react';
import { FEATURES, PRICING_PLANS, FAQS } from './constants';
import { getDailyBibleStory } from './services/geminiService';
import { Check, X, Star, Heart, ShieldCheck, Printer, BookOpen, Sparkles, Zap, Smartphone, Quote, User, Gift } from 'lucide-react';

const App: React.FC = () => {
  const [dailyStory, setDailyStory] = useState<{ title: string; story: string; moral: string } | null>(null);
  const [loadingStory, setLoadingStory] = useState(true);
  const [showUpsell, setShowUpsell] = useState(false);

  useEffect(() => {
    const fetchStory = async () => {
      const story = await getDailyBibleStory();
      setDailyStory(story);
      setLoadingStory(false);
    };
    fetchStory();
  }, []);

  const handleCheckout = (planId: string, url?: string) => {
    if (planId === 'basic') {
      setShowUpsell(true);
    } else if (url && url !== '#') {
      window.open(url, '_blank');
    }
  };

  return (
    <div className="min-h-screen selection:bg-pink-100 overflow-x-hidden pb-10">
      {/* Header Compacto */}
      <nav className="p-3 flex justify-center items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-1.5 bg-white/50 px-3 py-1 rounded-full border border-pink-100">
          <div className="w-6 h-6 bg-pink-500 rounded-md flex items-center justify-center text-white font-bold text-xs">B</div>
          <span className="font-bold text-sm text-slate-700">Bobby Goods <span className="text-cyan-500">Cristão</span></span>
        </div>
      </nav>

      {/* Seção Principal (Hero) */}
      <section className="px-4 pt-2 pb-6 max-w-4xl mx-auto flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-1.5 bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tight mb-3 border border-cyan-200">
          <Sparkles size={12} fill="currentColor" /> ACESSO LIBERADO: CONTEÚDO VITALÍCIO
        </div>
        
        <h1 className="text-3xl md:text-5xl font-black text-slate-800 leading-[1.1] mb-6">
          O Jeito Mais Doce de <span className="text-pink-500">Ensinar a Bíblia</span>:<br />
          Conheça o <span className="text-cyan-500">App Completo</span><br />
          Bobby Goods Cristão!
        </h1>

        <div className="w-full max-w-2xl aspect-video bg-white p-1 rounded-2xl bobby-border shadow-lg shadow-pink-100 overflow-hidden mb-6">
          <div className="w-full h-full relative overflow-hidden rounded-xl bg-black">
            <video 
              src="https://uzpacihajonvacqlbltj.supabase.co/storage/v1/object/public/videos/7c4073e8-4931-4727-b2e7-03c8d315b965.mp4" 
              controls
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
              title="Vídeo de Vendas"
            >
              Seu navegador não suporta a reprodução de vídeos.
            </video>
          </div>
        </div>

        <div className="w-full max-w-sm flex flex-col items-center gap-2">
          <button 
            onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            className="pulse-gold btn-buy w-full text-white text-lg md:text-xl py-4 rounded-2xl font-black transition-all flex items-center justify-center gap-2"
          >
            QUERO O ACESSO COMPLETO
          </button>
          <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-400 uppercase tracking-widest">
            <ShieldCheck size={12} className="text-green-500" /> Compra Segura • Garantia de 7 Dias
          </div>
        </div>
      </section>

      {/* Ícones de Benefícios Rápidos */}
      <section className="bg-white py-8 px-4 border-y-2 border-pink-50">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-2">
          <div className="flex flex-col items-center text-center">
            <div className="w-10 h-10 bg-pink-50 rounded-xl flex items-center justify-center mb-1.5"><Smartphone size={20} className="text-pink-500" /></div>
            <p className="text-[9px] font-black text-slate-700 leading-none">PINTE NO CELULAR</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-10 h-10 bg-cyan-50 rounded-xl flex items-center justify-center mb-1.5"><BookOpen size={20} className="text-cyan-500" /></div>
            <p className="text-[9px] font-black text-slate-700 leading-none">HISTÓRIAS BÍBLICAS</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-10 h-10 bg-yellow-50 rounded-xl flex items-center justify-center mb-1.5"><Printer size={20} className="text-yellow-600" /></div>
            <p className="text-[9px] font-black text-slate-700 leading-none">PDFS PARA IMPRIMIR</p>
          </div>
        </div>
      </section>

      {/* SEÇÃO: RECOMENDAÇÕES */}
      <section className="py-12 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-[10px] font-black text-cyan-500 uppercase tracking-[0.3em]">Curadoria Bobby Goods</span>
            <h2 className="text-2xl font-black text-slate-800 mt-2 italic">Olha só isso:</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-pink-50/50 p-6 rounded-[2rem] border-2 border-pink-100 relative">
              <Quote className="text-pink-200 absolute top-4 right-4" size={24} />
              <p className="text-xs font-bold text-slate-600 leading-relaxed mb-4">
                "Você vai receber desenhos lindos que ensinam sobre o amor de Deus de um jeito que as crianças não esquecem. É um material que realmente toca o coração."
              </p>
              <div className="flex items-center gap-3">
                <img src="https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=150&h=150" className="w-10 h-10 rounded-full border-2 border-pink-200 shadow-sm object-cover" alt="Ana" />
                <div className="text-[11px] font-black text-slate-800 uppercase tracking-tight">Ana Clara</div>
              </div>
            </div>
            <div className="bg-cyan-50/50 p-6 rounded-[2rem] border-2 border-cyan-100 relative">
              <Quote className="text-cyan-200 absolute top-4 right-4" size={24} />
              <p className="text-xs font-bold text-slate-600 leading-relaxed mb-4">
                "Você vai amar a facilidade de ver seu filho pintando e aprendendo sobre Jesus ao mesmo tempo. É prático e muito seguro para os pequenos."
              </p>
              <div className="flex items-center gap-3">
                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150" className="w-10 h-10 rounded-full border-2 border-cyan-200 shadow-sm object-cover" alt="Mariana" />
                <div className="text-[11px] font-black text-slate-800 uppercase tracking-tight">Mariana F.</div>
              </div>
            </div>
            <div className="bg-yellow-50/50 p-6 rounded-[2rem] border-2 border-yellow-100 relative">
              <Quote className="text-yellow-200 absolute top-4 right-4" size={24} />
              <p className="text-xs font-bold text-slate-600 leading-relaxed mb-4">
                "O diferencial é o conteúdo! Ter as histórias aliadas à pintura digital torna o aprendizado leve. Sua família terá um conteúdo de alta qualidade!"
              </p>
              <div className="flex items-center gap-3">
                <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150" className="w-10 h-10 rounded-full border-2 border-yellow-200 shadow-sm object-cover" alt="Carla" />
                <div className="text-[11px] font-black text-slate-800 uppercase tracking-tight">Carla Souza</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO: O QUE SEU FILHO VAI APRENDER */}
      <section className="py-16 px-6 bg-gradient-to-b from-[#FFF9F5] to-white">
        <div className="max-w-xl mx-auto text-center">
          <div className="inline-block bg-pink-100 text-pink-600 px-4 py-1 rounded-full text-[10px] font-black mb-4 uppercase tracking-widest">Educação com Propósito</div>
          <h3 className="text-2xl font-black text-slate-800 mb-8 leading-tight">Um gostinho do que espera por você dentro do App:</h3>
          
          <div className="bg-white p-8 rounded-[2.5rem] bobby-border shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-2 h-full bg-pink-400"></div>
            <Heart size={60} className="absolute -bottom-6 -right-6 text-pink-50 group-hover:text-pink-100 transition-colors" fill="currentColor" />
            
            {loadingStory ? (
               <div className="animate-pulse flex flex-col items-center py-4">
                  <div className="h-6 bg-slate-100 w-2/3 mb-4 rounded-full"></div>
                  <div className="h-4 bg-slate-50 w-full mb-2 rounded-full"></div>
                  <div className="h-4 bg-slate-50 w-3/4 rounded-full"></div>
               </div>
            ) : dailyStory && (
              <div className="relative z-10 text-left">
                <h4 className="text-xl font-black text-pink-500 mb-4">{dailyStory.title}</h4>
                <p className="text-slate-600 font-medium italic mb-6 leading-relaxed text-lg">"{dailyStory.story}"</p>
                <div className="inline-flex items-center gap-2 text-[11px] font-black text-cyan-600 bg-cyan-50 px-5 py-2 rounded-2xl border border-cyan-100">
                  <Star size={14} fill="currentColor" /> LIÇÃO: {dailyStory.moral}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Benefícios Detalhados */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-black text-center text-slate-800 mb-12 italic">"A maneira mais criativa de plantar a <span className="text-pink-500">Palavra de Deus</span> no coração deles."</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-[2rem] border-2 border-slate-50 shadow-sm flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-pink-500 rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg shadow-pink-100"><Smartphone size={28} /></div>
              <h4 className="font-black text-slate-800 mb-2">App Interativo</h4>
              <p className="text-xs font-medium text-slate-500 leading-relaxed">Ferramentas de pintura digital que estimulam a criatividade.</p>
            </div>
            <div className="bg-white p-6 rounded-[2rem] border-2 border-slate-50 shadow-sm flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-cyan-500 rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg shadow-cyan-100"><BookOpen size={28} /></div>
              <h4 className="font-black text-slate-800 mb-2">Histórias Doces</h4>
              <p className="text-xs font-medium text-slate-500 leading-relaxed">Textos educativos que ensinam valores bíblicos.</p>
            </div>
            <div className="bg-white p-6 rounded-[2rem] border-2 border-slate-50 shadow-sm flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-yellow-500 rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg shadow-yellow-100"><Printer size={28} /></div>
              <h4 className="font-black text-slate-800 mb-2">PDFs Premium</h4>
              <p className="text-xs font-medium text-slate-500 leading-relaxed">Material em alta resolução para imprimir e colorir.</p>
            </div>
          </div>
        </div>
      </section>

      {/* OFERTAS */}
      <section id="pricing" className="py-20 px-4 bg-[#FFF2F0]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-slate-800">Escolha o Acesso do seu Pequeno:</h2>
            <p className="text-sm font-bold text-slate-400 mt-2 uppercase tracking-widest">Sem assinaturas. Acesso vitalício.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {PRICING_PLANS.map((plan) => (
              <div 
                key={plan.id}
                className={`bg-white p-8 rounded-[3rem] border-4 transition-all relative flex flex-col ${
                  plan.recommended 
                    ? 'border-cyan-400 scale-105 shadow-2xl shadow-cyan-100 z-10' 
                    : 'border-slate-100 translate-y-4'
                }`}
              >
                {plan.recommended && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-cyan-500 text-white px-6 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase shadow-xl">
                    OPÇÃO MAIS COMPLETA ⭐
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-black text-slate-800 leading-tight">{plan.name}</h3>
                </div>
                <div className="flex justify-center items-baseline gap-1 mb-8">
                  <span className="text-slate-400 font-bold text-lg">R$</span>
                  <span className="text-6xl font-black text-slate-800">{plan.price.toFixed(2).replace('.', ',')}</span>
                  <span className="text-slate-400 text-sm font-bold">/ Único</span>
                </div>
                <ul className="space-y-4 mb-10 flex-grow">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm font-bold text-slate-700">
                      <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center shrink-0 mt-0.5"><Check size={12} className="text-green-600" /></div>
                      {f}
                    </li>
                  ))}
                  {plan.missingFeatures?.map((f, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm font-bold text-slate-500">
                      <div className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center shrink-0 mt-0.5"><X size={12} className="text-red-500" /></div>
                      {f}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => handleCheckout(plan.id, plan.checkoutUrl)}
                  className={`w-full py-5 rounded-2xl font-black text-lg transition-all shadow-lg btn-buy text-white ${
                    plan.recommended ? 'pulse-gold' : ''
                  }`}
                >
                  {plan.buttonText}
                </button>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center gap-5">
            <div className="flex gap-6 opacity-30 grayscale hover:grayscale-0 transition-all">
               <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-5" />
               <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-5" />
               <img src="https://upload.wikimedia.org/wikipedia/commons/b/b7/MasterCard_Logo.svg" className="h-5" />
               <div className="font-bold text-sm text-slate-900 border-2 border-slate-900 px-2 rounded tracking-tighter">PIX</div>
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Compra 100% Protegida pela Criptografia SSL</p>
          </div>
        </div>
      </section>

      {/* POP-UP DE UPSELL/DOWNSELL */}
      {showUpsell && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white max-w-md w-full rounded-[3rem] bobby-border shadow-2xl p-8 relative animate-in zoom-in-95 duration-300">
            <button 
              onClick={() => setShowUpsell(false)}
              className="absolute top-4 right-6 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X size={24} />
            </button>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-yellow-100 text-yellow-500 rounded-full flex items-center justify-center mb-4">
                <Gift size={32} />
              </div>
              <h2 className="text-2xl font-black text-slate-800 leading-tight mb-2 uppercase">Espera! Oferta Especial</h2>
              <p className="text-sm font-bold text-slate-500 mb-6">
                Por que levar apenas os PDFs se você pode ter o <span className="text-cyan-500">App Completo</span> por apenas <span className="text-pink-500">mais R$ 3,00?</span>
              </p>
              
              <div className="bg-pink-50 w-full p-6 rounded-3xl mb-6 border-2 border-pink-100">
                <div className="text-xs font-black text-pink-400 uppercase tracking-widest mb-1">De R$ 17,90 por:</div>
                <div className="flex items-center justify-center gap-1">
                  <span className="text-slate-400 font-bold text-lg">R$</span>
                  <span className="text-5xl font-black text-slate-800">13,00</span>
                </div>
                <p className="text-[10px] font-bold text-slate-400 mt-2 italic">Acesso Vitalício + Todos os PDFs</p>
              </div>

              <button 
                onClick={() => window.open('https://pay.kirvano.com/98e195f1-c21e-4313-9773-afa3fb2bda15', '_blank')}
                className="pulse-gold btn-buy w-full text-white text-lg py-4 rounded-2xl font-black transition-all flex items-center justify-center gap-2 mb-4"
              >
                QUERO O APP POR R$ 13,00
              </button>
              
              <button 
                onClick={() => window.open('https://pay.kirvano.com/99ce7c7d-ce3c-4901-b1e1-4f608553df2b', '_blank')}
                className="text-[10px] font-black text-slate-600 hover:text-slate-800 uppercase tracking-widest underline decoration-2 underline-offset-4 transition-colors"
              >
                Não, prefiro pagar R$ 10,00 só pelos desenhos
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FAQ Final */}
      <section className="py-20 px-6 max-w-2xl mx-auto">
        <h2 className="text-2xl font-black text-center mb-10 text-slate-800">Dúvidas Frequentes</h2>
        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <div key={idx} className="bg-white p-6 rounded-3xl border-2 border-slate-50 hover:border-pink-100 transition-all group">
              <h4 className="font-bold text-slate-800 text-base mb-2 group-hover:text-pink-500 transition-colors">{faq.question}</h4>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Rodapé */}
      <footer className="bg-slate-900 text-white py-16 px-6 text-center">
        <div className="flex justify-center items-center gap-2 mb-6">
          <div className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center text-sm font-bold">B</div>
          <span className="font-bold text-lg uppercase tracking-tight">Bobby Goods <span className="text-cyan-400">Cristão</span></span>
        </div>
        <p className="text-xs text-slate-400 max-w-sm mx-auto mb-8 font-medium leading-relaxed">Transformando o entretenimento digital em momentos de fé.</p>
        <div className="w-full h-px bg-slate-800 mb-8 max-w-xs mx-auto"></div>
        <p className="text-[9px] text-slate-600 uppercase tracking-widest font-bold">© {new Date().getFullYear()} Bobby Goods Cristão</p>
      </footer>
    </div>
  );
};

export default App;