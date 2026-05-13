"use client";

import { motion } from "framer-motion";
import { Trees, Leaf, MapPin, Compass } from "lucide-react";

const DESTINOS = [
  {
    nome: "Fazenda São Ramiro",
    subtitulo: "Lazer e Tradição",
    descricao: "Um refúgio que oferece contato direto com a natureza e experiências típicas do campo. O espaço perfeito para quem busca o autêntico lazer rural e a paz das antigas fazendas paulistas.",
    tags: ["Natureza", "Lazer Rural", "História"],
    color: "#2D452F", // Pine Green
    // Imagem representativa de fazenda clássica de Garça (estilo São Ramiro)
    imagem: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1332&auto=format&fit=crop"
  },
  {
    nome: "Recanto de Querência",
    subtitulo: "Sustentabilidade e Cultura",
    descricao: "Onde o turismo rural encontra a consciência ecológica. Com trilhas interpretativas e hospedagem aconchegante, o local foca na produção artesanal e na educação ambiental.",
    tags: ["Trilhas", "Hospedagem", "Sustentabilidade"],
    color: "#A68A64", // Muted Bronze
    // Imagem de refúgio rural ecológico (estilo Recanto de Querência)
    imagem: "https://images.unsplash.com/photo-1510797215324-95aa89f43c33?q=80&w=1310&auto=format&fit=crop"
  },
  {
    nome: "Sítio Santa Clara",
    subtitulo: "Aventura e Gastronomia",
    descricao: "Referência no turismo do café. Oferece visitas monitoradas aos cafezais, camping, rapel e o famoso almoço caipira, conectando aventura à produção artesanal de qualidade.",
    tags: ["Camping", "Rapel", "Almoço Caipira"],
    color: "#3D2B1F", // Dark Chocolate
    // Imagem de plantação de café com foco em qualidade (estilo Santa Clara)
    imagem: "https://images.unsplash.com/photo-1524350876685-274059332603?q=80&w=1287&auto=format&fit=crop"
  }
];

// Animação de flutuação contínua (Efeito "Vivo")
const floatingAnimation = {
  y: ["0%", "-5%", "0%"],
  transition: {
    duration: 6,
    repeat: Infinity,
    ease: "easeInOut"
  }
};

export default function RuralTourismSection() {
  return (
    <section className="relative w-full bg-[#F5F1E9] py-20 lg:py-32 overflow-hidden">
      
      {/* Background Decorativo com Movimento Lento */}
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3] 
        }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute top-0 right-0 w-125 h-125 bg-[#2D452F]/5 blur-[120px] rounded-full"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Cabeçalho */}
        <div className="max-w-3xl mb-20 lg:mb-32">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-4"
          >
            <Compass className="text-[#A68A64] w-6 h-6 animate-spin-slow" style={{ animationDuration: '8s' }} />
            <span className="font-urbanist text-sm font-bold uppercase tracking-widest text-[#A68A64]">Vivências no Campo</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-urbanist text-4xl md:text-5xl lg:text-6xl font-bold text-[#3D2B1F] leading-tight"
          >
            Destinos que contam <br /> <span className="italic text-[#2D452F]">nossa história</span>
          </motion.h2>
        </div>

        {/* Lista de Destinos Alternada */}
        <div className="space-y-32 lg:space-y-48">
          {DESTINOS.map((destino, index) => (
            <div 
              key={destino.nome}
              className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-24 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              
              {/* Lado Visual: Imagem com Elementos Flutuantes */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="relative flex-1 w-full"
              >
                {/* Frame Principal da Imagem */}
                <motion.div 
                  animate={floatingAnimation}
                  className="relative aspect-4/3 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white"
                >
                  <img 
                    src={destino.imagem} 
                    alt={destino.nome}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-[#3D2B1F]/10 z-10" />
                </motion.div>

                {/* Elemento Decorativo Flutuante (Atrás) */}
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-12 -right-12 w-48 h-48 border-2 border-dashed border-[#A68A64]/30 rounded-full -z-10"
                />

                {/* Badge de Atividade (Frente) */}
                <motion.div 
                  animate={{ y: [0, 20, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -bottom-10 right-10 bg-white p-6 rounded-2xl shadow-xl z-20 border border-[#F5F1E9]"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-[#F5F1E9] rounded-xl">
                      <Trees className="w-6 h-6 text-[#2D452F]" />
                    </div>
                    <div>
                      <p className="font-urbanist text-xs font-bold text-[#3D2B1F]/40 uppercase tracking-tighter">Experiência</p>
                      <p className="font-urbanist font-bold text-[#3D2B1F]">Turismo Rural</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Lado do Conteúdo */}
              <div className="flex-1 text-center lg:text-left">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <h3 className="font-urbanist text-sm font-black uppercase tracking-[0.3em] text-[#A68A64] mb-4">
                    {destino.subtitulo}
                  </h3>
                  <h4 className="font-urbanist text-3xl md:text-4xl font-bold text-[#3D2B1F] mb-6">
                    {destino.nome}
                  </h4>
                  <p className="font-urbanist text-base md:text-lg text-[#3D2B1F]/70 leading-relaxed mb-8">
                    {destino.descricao}
                  </p>

                  {/* Tags com Micro-animação de entrada */}
                  <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                    {destino.tags.map((tag, i) => (
                      <motion.span 
                        key={tag}
                        initial={{ opacity: 0, scale: 0.5 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="px-4 py-2 rounded-full border border-[#3D2B1F]/10 bg-white font-urbanist text-xs font-bold text-[#3D2B1F]/60"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>

                  {/* Botão com Seta Animada Contínua */}
                  <motion.button 
                    className="mt-10 group flex items-center gap-3 font-urbanist font-bold text-[#2D452F] mx-auto lg:mx-0"
                  >
                    Saber mais sobre este destino
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <Compass className="w-5 h-5" />
                    </motion.span>
                  </motion.button>
                </motion.div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}