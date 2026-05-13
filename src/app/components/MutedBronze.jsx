"use client";

import { motion } from "framer-motion";
import { Coffee, ArrowUpRight, Star } from "lucide-react";

const PRODUTORES = [
  {
    nome: "Tosta Coffee",
    descricao: "Especializada em torrefação e experiências imersivas ligadas ao café especial.",
    estilo: "md:col-span-2 md:row-span-2 bg-[#2D452F] text-[#F5F1E9]", // Pine Green (Destaque Maior)
    temImagem: true,
    imagem: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1170&auto=format&fit=crop"
  },
  {
    nome: "Take Coffee Brazil",
    descricao: "A cafeteria referência pelos cafés especiais da região.",
    estilo: "md:col-span-1 md:row-span-1 bg-[#A68A64] text-[#3D2B1F]", // Muted Bronze
    temImagem: false,
  },
  {
    nome: "Café Sabor de Garça",
    descricao: "Torrefação artesanal que preserva a essência do grão.",
    estilo: "md:col-span-1 md:row-span-1 bg-white/5 border border-white/10 text-[#F5F1E9] backdrop-blur-md", // Glassmorphism
    temImagem: false,
  },
  {
    nome: "Café Granchelli",
    descricao: "Pura tradição cafeeira local passada de geração em geração.",
    estilo: "md:col-span-1 md:row-span-1 bg-white/5 border border-white/10 text-[#F5F1E9] backdrop-blur-md", // Glassmorphism
    temImagem: false,
  },
  {
    nome: "Família Bosquê",
    descricao: "Valorização do café artesanal e do amor pelo interior paulista.",
    estilo: "md:col-span-2 md:row-span-1 bg-[#F5F1E9] text-[#3D2B1F]", // Linen Cream (Contraste Claro)
    temImagem: false,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  show: { 
    opacity: 1, 
    y: 0, 
    scale: 1, 
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } 
  },
};

export default function CafeteriasGridSection() {
  return (
    <section className="relative w-full bg-[#3D2B1F] py-20 lg:py-32 overflow-hidden">
      
      {/* Elemento Decorativo Typográfico de Fundo */}
      <div className="absolute top-10 -left-10 opacity-5 pointer-events-none select-none overflow-hidden">
        <span className="font-urbanist text-[15rem] font-black text-[#F5F1E9] whitespace-nowrap">
          ARTESANAL
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Cabeçalho */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 lg:mb-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-4"
            >
              <Star className="text-[#A68A64] w-5 h-5 fill-[#A68A64]" />
              <span className="font-urbanist text-sm font-bold uppercase tracking-widest text-[#A68A64]">
                Os Mestres da Torra
              </span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-urbanist text-4xl md:text-5xl font-bold text-[#F5F1E9] leading-tight tracking-tight"
            >
              Onde provar o autêntico <br />
              <span className="text-[#A68A64] italic">café de Garça</span>
            </motion.h2>
          </div>

          <motion.button 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="group flex items-center gap-2 pb-2 border-b border-[#A68A64]/30 text-[#F5F1E9] font-urbanist font-semibold hover:border-[#A68A64] transition-colors w-max"
          >
            Ver mapa completo
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 text-[#A68A64]" />
          </motion.button>
        </div>

        {/* Bento Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 auto-rows-[220px]"
        >
          {PRODUTORES.map((item, index) => (
            <motion.div
              key={item.nome}
              variants={itemVariants}
              whileHover={{ scale: 0.98, transition: { duration: 0.3 } }}
              className={`group relative rounded-4xl p-8 overflow-hidden flex flex-col justify-between cursor-pointer ${item.estilo}`}
            >
              {/* Se tiver imagem, aplica como background com overlay */}
              {item.temImagem && (
                <>
                  <img 
                    src={item.imagem} 
                    alt={item.nome}
                    className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 z-0 transition-opacity group-hover:bg-black/50" />
                  <div className="absolute inset-0 bg-[#2D452F]/20 z-0 mix-blend-multiply" />
                </>
              )}

              <div className="relative z-10">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md mb-6 border border-white/5">
                  <Coffee className="w-5 h-5 opacity-90" />
                </div>
              </div>

              <div className="relative z-10">
                <h3 className="font-urbanist text-2xl lg:text-3xl font-bold mb-2 leading-none">
                  {item.nome}
                </h3>
                <p className="font-urbanist text-sm md:text-base opacity-80 leading-relaxed max-w-[85%]">
                  {item.descricao}
                </p>
              </div>

              {/* Seta indicativa que aparece no hover */}
              <div className="absolute bottom-8 right-8 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 backdrop-blur-md">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}