"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Coffee, MapPin } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

export default function HeroCoffeeGarca() {
  return (
    <section className="relative min-h-screen w-full flex items-center overflow-hidden bg-[#F5F1E9] py-16 lg:py-20">
      
      {/* Elementos de Design Orgânico no Fundo */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#2D452F]/3 -skew-x-12 transform origin-top-right" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#3D2B1F]/2 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Conteúdo de Texto (Lado Esquerdo) */}
          <div className="lg:col-span-7 text-center lg:text-left">
            
            <motion.div
              custom={0}
              initial="initial"
              animate="animate"
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#A68A64]/30 bg-[#A68A64]/10 mb-6"
            >
              <Coffee className="w-4 h-4 text-[#A68A64]" />
              <span className="font-urbanist text-[10px] uppercase tracking-[0.2em] font-bold text-[#3D2B1F]">
                Indicação Geográfica Reconhecida
              </span>
            </motion.div>

            <motion.h1
              custom={1}
              initial="initial"
              animate="animate"
              variants={fadeUp}
              className="font-urbanist text-4xl md:text-5xl lg:text-6xl xl:text-[4.2rem] font-bold leading-[1.1] text-[#3D2B1F] tracking-tight"
            >
              O sabor único dos <br />
              <span className="text-[#2D452F] italic">Cafés de Garça</span>
            </motion.h1>

            <motion.p
              custom={2}
              initial="initial"
              animate="animate"
              variants={fadeUp}
              className="mt-8 max-w-xl mx-auto lg:mx-0 font-urbanist text-base md:text-lg leading-relaxed text-[#3D2B1F]/70"
            >
              Reconhecida como um dos maiores polos produtores de São Paulo, a região de Garça celebra a conquista da Indicação de Procedência, vinculando história, clima e solo a um café encorpado com notas de chocolate e caramelo.
            </motion.p>

            <motion.div
              custom={3}
              initial="initial"
              animate="animate"
              variants={fadeUp}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              {/* Botão Principal - Pine Green */}
              <a 
                href="https://www.garca.sp.gov.br/turismo" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group relative overflow-hidden bg-[#2D452F] px-8 py-4 rounded-full font-urbanist font-bold text-[#F5F1E9] transition-all duration-300 hover:shadow-2xl hover:shadow-[#2D452F]/30 w-full sm:w-auto text-center"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Explorar Rota do Café
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </a>

              {/* Botão Secundário - Dark Chocolate Outline */}
              <a 
                href="https://www.gov.br/inpi/pt-br/central-de-conteudo/noticias/inpi-reconhece-regiao-de-garca-como-indicacao-geografica-para-cafe"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full border-2 border-[#3D2B1F]/20 font-urbanist font-bold text-[#3D2B1F] transition-all duration-300 hover:bg-[#3D2B1F] hover:text-[#F5F1E9] w-full sm:w-auto text-center"
              >
                Ver Notícia do Selo IG
              </a>
            </motion.div>

            {/* Tags de Localização */}
            <motion.div
              custom={4}
              initial="initial"
              animate="animate"
              variants={fadeUp}
              className="mt-12 flex flex-wrap justify-center lg:justify-start gap-6 pt-8 border-t border-[#3D2B1F]/10"
            >
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#2D452F]" />
                <span className="font-urbanist text-sm font-semibold text-[#3D2B1F]/60">15 Municípios</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#A68A64]" />
                <span className="font-urbanist text-sm font-semibold text-[#3D2B1F]/60">Selo Inpi</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#A68A64]" />
                <span className="font-urbanist text-sm font-semibold text-[#3D2B1F]/60">Turismo Rural</span>
              </div>
            </motion.div>
          </div>

          {/* Espaço para Imagem / Elemento Visual (Lado Direito) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="lg:col-span-5 relative"
          >
            <div className="aspect-4/5 rounded-4xl bg-[#3D2B1F] overflow-hidden shadow-2xl relative">
               <img 
                 src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1287&auto=format&fit=crop" 
                 alt="Cafezais de Garça"
                 className="absolute inset-0 w-full h-full object-cover opacity-80"
               />
               <div className="absolute inset-0 bg-linear-to-t from-[#3D2B1F] via-transparent to-transparent z-10" />
               
               {/* Selo Flutuante de IG */}
               <motion.div 
                 animate={{ y: [0, -10, 0] }}
                 transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                 className="absolute -right-6 top-10 z-20 bg-[#A68A64] p-6 rounded-2xl shadow-xl border-4 border-[#F5F1E9]"
               >
                 <p className="font-urbanist font-black text-[#3D2B1F] text-center leading-none uppercase text-xs tracking-widest">
                   Registro <br/> <span className="text-2xl italic">IG</span> <br/> Inpi
                 </p>
               </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}