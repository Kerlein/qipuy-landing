"use client";

import { motion } from "framer-motion";
import { ScanLine, Bot, Wallet, CalendarCheck } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: <ScanLine className="text-qipuy-orange w-8 h-8" />,
      title: "1. Escanea el QR",
      desc: "El cliente elige pagar en cuotas y escanea el Simple QR del comercio."
    },
    {
      icon: <Bot className="text-qipuy-orange w-8 h-8" />,
      title: "2. IA Evalúa al Instante",
      desc: "Sin papeleo. Nuestro algoritmo evalúa el perfil digital en menos de 30 segundos."
    },
    {
      icon: <Wallet className="text-qipuy-orange w-8 h-8" />,
      title: "3. El Comercio Cobra",
      desc: "Qipuy le paga al comercio el 100% de la venta al contado en Bolivianos."
    },
    {
      icon: <CalendarCheck className="text-qipuy-orange w-8 h-8" />,
      title: "4. Cliente Paga a Cuotas",
      desc: "El cliente nos devuelve el dinero en fracciones cómodas mes a mes."
    }
  ];

  return (
    <section id="como-funciona" className="bg-qipuy-navy text-white py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <span className="text-qipuy-orange font-semibold uppercase tracking-wider text-sm">Proceso Cero Fricción</span>
          <h2 className="text-4xl md:text-5xl font-bold">
            El 70% de Bolivia no tiene historial. <span className="text-qipuy-orange">Nosotros lo solucionamos.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-qipuy-orange transition-all"
            >
              <div className="bg-white/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-gray-300 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}