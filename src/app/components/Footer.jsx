"use client";

import { motion } from "framer-motion";
import { Coffee, Mail, MapPin, ArrowRight } from "lucide-react";

const LINKS_RAPIDOS = ["A Indicação Geográfica", "Nossa História", "Turismo Rural", "Produtores Locais", "Tecnocafé"];

export default function FooterSection() {
  return (
    <footer className="relative w-full bg-[#3D2B1F] pt-20 pb-10 lg:pt-32 overflow-hidden selection:bg-[#A68A64] selection:text-[#3D2B1F]">
      
      {/* Detalhe de fundo tipográfico bem sutil */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden flex justify-center pointer-events-none opacity-[0.02] select-none">
        <span className="font-urbanist text-[20vw] font-black text-[#F5F1E9] leading-none translate-y-1/4">
          GARÇA
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16 lg:mb-24">
          
          {/* Coluna 1: Marca e Descrição (Ocupa 5 colunas no desktop) */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-12 h-12 rounded-full border border-[#A68A64]/30 flex items-center justify-center bg-[#A68A64]/10">
                <Coffee className="w-6 h-6 text-[#A68A64]" />
              </div>
              <span className="font-urbanist text-2xl font-bold text-[#F5F1E9] tracking-tight">
                Cafés de Garça
              </span>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-urbanist text-[#F5F1E9]/70 leading-relaxed max-w-sm mb-8"
            >
              Tradição, qualidade e respeito à terra. O autêntico café do centro-oeste paulista com selo oficial de Indicação Geográfica.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-4"
            >
              <a 
                href="https://www.instagram.com/con.garca/" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#F5F1E9]/20 flex items-center justify-center text-[#F5F1E9] hover:bg-[#A68A64] hover:border-[#A68A64] hover:text-[#3D2B1F] transition-all"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-instagram"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a 
                href="mailto:contato@cafedegarca.com.br" 
                className="w-10 h-10 rounded-full border border-[#F5F1E9]/20 flex items-center justify-center text-[#F5F1E9] hover:bg-[#A68A64] hover:border-[#A68A64] hover:text-[#3D2B1F] transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          {/* Coluna 2: Links Rápidos (Ocupa 3 colunas) */}
          <div className="lg:col-span-3">
            <h4 className="font-urbanist text-lg font-bold text-[#F5F1E9] mb-6">Explore</h4>
            <ul className="space-y-4">
              {LINKS_RAPIDOS.map((link, i) => (
                <motion.li 
                  key={link}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + (i * 0.05) }}
                >
                  <a href="#" className="group flex items-center gap-2 font-urbanist text-[#F5F1E9]/70 hover:text-[#A68A64] transition-colors w-max">
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                    <span>{link}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Coluna 3: Contato e Endereço (Ocupa 4 colunas) */}
          <div className="lg:col-span-4">
            <h4 className="font-urbanist text-lg font-bold text-[#F5F1E9] mb-6">Visite a Região</h4>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-start gap-3 mb-6"
            >
              <MapPin className="w-5 h-5 text-[#A68A64] shrink-0 mt-1" />
              <p className="font-urbanist text-[#F5F1E9]/70 leading-relaxed">
                Circuito Turístico Alta Paulista <br />
                Garça e mais 14 municípios, SP <br />
                Brasil
              </p>
            </motion.div>

            {/* Card do Selo IG */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-5 rounded-2xl bg-[#2D452F] border border-[#A68A64]/20 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-lg bg-[#F5F1E9] flex items-center justify-center shrink-0">
                 <span className="font-urbanist font-black text-[#3D2B1F] text-xl italic">IG</span>
              </div>
              <div>
                <p className="font-urbanist text-xs font-bold text-[#A68A64] uppercase tracking-wider mb-1">Certificação Oficial</p>
                <p className="font-urbanist text-sm text-[#F5F1E9]/90 leading-tight">Registro de Indicação de Procedência (INPI)</p>
              </div>
            </motion.div>

          </div>
        </div>

        {/* Linha de Copyright */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="pt-8 border-t border-[#F5F1E9]/10 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="font-urbanist text-sm text-[#F5F1E9]/50 text-center md:text-left">
            &copy; {new Date().getFullYear()} Cafés da Região de Garça. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6 text-sm text-[#F5F1E9]/50 font-urbanist">
            <a href="#" className="hover:text-[#A68A64] transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-[#A68A64] transition-colors">Termos de Uso</a>
          </div>
        </motion.div>

      </div>
    </footer>
  );
}