"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <header className="relative z-50 bg-qipuy-bg border-b border-qipuy-navy/10">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <a href="#hero" className="text-qipuy-navy text-2xl font-bold tracking-tighter hover:opacity-80 transition-opacity">
          Qipuy<span className="text-qipuy-orange">.</span>
        </a>

        {/* Links de Navegación Directa */}
        <div className="hidden md:flex items-center gap-8 text-qipuy-navy font-semibold text-sm">
          <a href="#como-funciona" className="hover:text-qipuy-orange transition-colors">
            ¿Cómo Funciona?
          </a>
          <a href="#beneficios" className="hover:text-qipuy-orange transition-colors">
            Beneficios
          </a>
          <a href="#tecnologia" className="hover:text-qipuy-orange transition-colors">
            Tecnología
          </a>
        </div>

        {/* Botón Principal (Naranja Mandarina para Acción) */}
        <motion.a 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="#contacto"
          className="bg-qipuy-orange hover:bg-orange-600 text-white font-bold px-5 py-2.5 rounded-xl shadow-md shadow-qipuy-orange/20 text-sm transition-all"
        >
          Unirse a la Red
        </motion.a>

      </nav>
    </header>
  );
}