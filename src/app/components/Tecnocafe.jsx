"use client";

import { motion } from "framer-motion";
import { Calendar, Cpu, Award, ArrowRight, Ticket } from "lucide-react";

const DESTAQUES_EVENTO = [
  {
    titulo: "Tecnologia e Maquinário",
    descricao: "Exposição das últimas inovações agrícolas para a lavoura.",
    icone: Cpu,
  },
  {
    titulo: "Concursos de Qualidade",
    descricao: "Premiação dos melhores grãos produzidos na região de Garça.",
    icone: Award,
  },
];

export default function TecnoCafeSection() {
  return (
    <section className="relative w-full bg-[#F5F1E9] py-20 lg:py-32 overflow-hidden">
      
      {/* Círculos decorativos de fundo */}
      <div className="absolute top-0 right-0 w-150 h-150 bg-[#2D452F]/3 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-100 h-100 bg-[#A68A64]/5 rounded-full blur-2xl translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="bg-[#2D452F] rounded-[2.5rem] lg:rounded-[3rem] overflow-hidden shadow-2xl relative">
          
          {/* Texturas e Padrões internos do Card */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#F5F1E9_1px,transparent_1px)] bg-size-[24px_24px]" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Lado Esquerdo - Informações do Evento */}
            <div className="p-10 md:p-14 lg:p-20 flex flex-col justify-center">
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5F1E9]/10 border border-[#F5F1E9]/20 text-[#F5F1E9] w-max mb-8 backdrop-blur-md"
              >
                <Calendar className="w-4 h-4 text-[#A68A64]" />
                <span className="font-urbanist text-xs font-bold uppercase tracking-widest">
                  Evento Anual
                </span>
              </motion.div>

              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="font-urbanist text-4xl md:text-5xl lg:text-6xl font-bold text-[#F5F1E9] leading-tight tracking-tight mb-6"
              >
                Tecnocafé <br />
                <span className="text-[#A68A64] italic font-medium">Garça</span>
              </motion.h2>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="font-urbanist text-base md:text-lg text-[#F5F1E9]/80 leading-relaxed mb-10 max-w-lg"
              >
                A maior feira regional de tecnologia cafeeira. Um ponto de encontro para produtores, especialistas e amantes do café, unindo palestras, inovação e degustações imersivas.
              </motion.p>

              <motion.a 
                href="https://www.tecnocafegarca.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="group flex items-center justify-center gap-3 bg-[#A68A64] text-[#3D2B1F] px-8 py-4 rounded-full font-urbanist font-bold hover:bg-[#F5F1E9] transition-colors w-full sm:w-max"
              >
                <Ticket className="w-5 h-5" />
                Garantir Participação
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </motion.a>

            </div>

            {/* Lado Direito - Destaques e Imagem */}
            <div className="relative bg-[#1f3121] p-10 md:p-14 lg:p-20 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-[#F5F1E9]/10">
              <div className="space-y-12">
                {DESTAQUES_EVENTO.map((destaque, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * idx }}
                    className="flex gap-6"
                  >
                    <div className="shrink-0 w-12 h-12 rounded-2xl bg-[#A68A64]/20 flex items-center justify-center">
                      <destaque.icone className="w-6 h-6 text-[#A68A64]" />
                    </div>
                    <div>
                      <h3 className="font-urbanist text-xl font-bold text-[#F5F1E9] mb-2">
                        {destaque.titulo}
                      </h3>
                      <p className="font-urbanist text-[#F5F1E9]/60 leading-relaxed">
                        {destaque.descricao}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
