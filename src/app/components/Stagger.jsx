"use client";

import { motion } from "framer-motion";
import { Coffee, Map, Users } from "lucide-react";

// Dados extraídos da notícia para preencher os cards
const CARDS_DATA = [
  {
    id: 1,
    title: "Sabor Inconfundível",
    description: "Um café encorpado de acidez equilibrada e doçura natural. Revela notas intensas de chocolate e caramelo, com um retrogosto marcante e persistente.",
    icon: Coffee,
  },
  {
    id: 2,
    title: "Origem Privilegiada",
    description: "Cultivado em 15 municípios do centro-oeste paulista, o grão ganha características únicas graças à combinação perfeita de clima, solo e altitude da região.",
    icon: Map,
  },
  {
    id: 3,
    title: "Força da Comunidade",
    description: "A tradição cafeeira e a Indicação de Procedência são frutos do trabalho dedicado de mais de 400 famílias que vivem e preservam a cultura do café.",
    icon: Users,
  },
];

// Animação do container para o efeito cascata
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // Atraso de 0.2s entre cada card
    },
  },
};

// Animação individual de entrada e de hover para cada card
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  },
  hover: {
    y: -10,
    scale: 1.02,
    boxShadow: "0px 20px 40px -10px rgba(45, 69, 47, 0.15)", // Sombra verde suave
    borderColor: "rgba(166, 138, 100, 0.5)", // Borda bronze fica mais forte
    transition: { duration: 0.3, ease: "easeInOut" },
  },
};

export default function IgFeaturesSection() {
  return (
    <section className="relative w-full bg-[#F5F1E9] py-20 lg:py-32 overflow-hidden">
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho da Seção */}
        <div className="text-center mb-16 lg:mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="font-urbanist text-3xl md:text-4xl lg:text-5xl font-bold text-[#3D2B1F] tracking-tight"
          >
            A Riqueza por Trás do Selo
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 max-w-2xl mx-auto font-urbanist text-base md:text-lg text-[#3D2B1F]/70"
          >
            O que faz o café de Garça ser reconhecido oficialmente pelo INPI?
          </motion.p>
        </div>

        {/* Grid de Cards */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {CARDS_DATA.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                variants={cardVariants}
                whileHover="hover"
                className="group relative flex flex-col items-center text-center p-8 lg:p-10 rounded-4xl bg-white/50 border border-[#A68A64]/20 backdrop-blur-sm cursor-pointer"
              >
                {/* Ícone com animação de pulso no hover */}
                <motion.div 
                  className="mb-6 flex items-center justify-center w-16 h-16 rounded-full bg-[#2D452F]/10 text-[#2D452F]"
                  variants={{
                    hover: { scale: 1.1, rotate: 5, backgroundColor: "rgba(45, 69, 47, 0.15)" }
                  }}
                >
                  <Icon className="w-8 h-8" strokeWidth={1.5} />
                </motion.div>

                <h3 className="font-urbanist text-xl lg:text-2xl font-bold text-[#3D2B1F] mb-4">
                  {card.title}
                </h3>
                
                <p className="font-urbanist text-[15px] lg:text-base text-[#3D2B1F]/70 leading-relaxed">
                  {card.description}
                </p>

                {/* Linha decorativa que cresce no hover */}
                <motion.div 
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1 w-0 bg-[#A68A64] rounded-t-full"
                  variants={{
                    hover: { w: "40%", width: "40%" }
                  }}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}