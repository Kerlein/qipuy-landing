"use client";

import { motion } from "framer-motion";
import { ArrowRight, QrCode } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="hero" className="max-w-7xl mx-auto px-6 pt-12 lg:pt-20 pb-20 flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
      
      {/* Texto Principal */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="lg:w-1/2 space-y-8"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-qipuy-navy/10 rounded-full text-qipuy-navy font-semibold text-sm">
          <QrCode size={18} className="text-qipuy-orange" />
          Integrado 100% con Simple QR
        </div>

        <h1 className="text-5xl lg:text-6xl font-extrabold text-qipuy-navy leading-tight">
          Impulsa las ventas de tu negocio con <span className="text-qipuy-orange">pagos en cuotas.</span>
        </h1>
        
        <p className="text-lg text-qipuy-navy/80 max-w-lg leading-relaxed">
          Micro-financiamiento inteligente sobre la red que Bolivia ya utiliza. 
          Tú cobras el 100% al instante en Bolivianos, tus clientes pagan a su ritmo.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <motion.a 
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="#contacto"
            className="bg-qipuy-orange hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg shadow-qipuy-orange/30 transition-all"
          >
            Quiero ser comercio aliado
            <ArrowRight size={20} />
          </motion.a>
          
          <motion.a 
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="#beneficios"
            className="border-2 border-qipuy-navy text-qipuy-navy hover:bg-qipuy-navy hover:text-white px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center"
          >
            Saber Más
          </motion.a>
        </div>
      </motion.div>

      {/* Tarjeta con Animación Flotante Infinita */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="lg:w-1/2 relative w-full max-w-md"
      >
        <div className="aspect-square bg-qipuy-navy rounded-[3rem] shadow-2xl flex items-center justify-center relative overflow-hidden p-8">
          
          <motion.div 
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
            className="bg-white p-6 rounded-2xl shadow-2xl w-full z-20 border border-gray-100"
          >
            <div className="flex justify-between items-center mb-4">
              <span className="font-bold text-qipuy-navy">Simulación de Pago</span>
              <QrCode className="text-qipuy-orange" />
            </div>
            <div className="text-3xl font-extrabold text-qipuy-navy mb-1">Bs. 875</div>
            <div className="text-sm text-gray-500 mb-4">Cuota 1 de 4 • Laptop Dell</div>
            <div className="w-full bg-green-100 text-green-700 text-center py-2.5 rounded-xl font-bold text-sm">
              ¡Aprobado al instante!
            </div>
          </motion.div>

        </div>
      </motion.div>

    </section>
  );
}