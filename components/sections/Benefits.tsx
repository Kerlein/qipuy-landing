"use client";

import { motion } from "framer-motion";
import { TrendingUp, ShieldCheck, Zap, Cpu, Lock, Cloud } from "lucide-react";

export default function Benefits() {
  const merchantBenefits = [
    {
      icon: <TrendingUp className="text-qipuy-orange w-6 h-6" />,
      title: "Incrementa tus Ventas",
      desc: "Permite que tus clientes paguen en cuotas sin que tú asumas el riesgo de impago."
    },
    {
      icon: <Zap className="text-qipuy-orange w-6 h-6" />,
      title: "Cobro al Instante",
      desc: "Recibes el 100% del valor del producto en Bolivianos inmediatamente vía Simple QR."
    },
    {
      icon: <ShieldCheck className="text-qipuy-orange w-6 h-6" />,
      title: "Cero Complicaciones",
      desc: "Sin contratos complejos ni terminales bancarias costosas. Todo desde tu celular."
    }
  ];

  const techFeatures = [
    {
      icon: <Cpu className="text-qipuy-navy w-6 h-6" />,
      title: "IA & Scoring Alternativo",
      desc: "Evaluación en tiempo real analizando comportamiento digital en lugar de boletas de sueldo."
    },
    {
      icon: <Lock className="text-qipuy-navy w-6 h-6" />,
      title: "Smart Contracts en Back-End",
      desc: "Infraestructura sobre stablecoins (USDT) para reducir costos operativos a fracciones de centavo."
    },
    {
      icon: <Cloud className="text-qipuy-navy w-6 h-6" />,
      title: "Huawei Cloud Infrastructure",
      desc: "Modelos predictivos alojados en la nube para garantizar máxima velocidad y seguridad."
    }
  ];

  return (
    <section className="py-24 max-w-7xl mx-auto px-6 space-y-24">
      
      {/* Bloque 1: Beneficios Comercios */}
      <div>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16 space-y-4"
        >
          <span className="text-qipuy-orange font-semibold tracking-wider uppercase text-sm">Para Negocios</span>
          <h2 className="text-4xl font-extrabold text-qipuy-navy">
            ¿Por qué sumarte a la red Qipuy?
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {merchantBenefits.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 hover:shadow-xl hover:border-qipuy-orange/40 transition-all"
            >
              <div className="bg-qipuy-orange/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-qipuy-navy mb-3">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bloque 2: Infraestructura Técnica */}
      <motion.div 
        id="tecnologia"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="bg-white/80 backdrop-blur-sm p-10 md:p-16 rounded-3xl border border-qipuy-navy/10 shadow-lg"
      >
        <div className="max-w-2xl mb-12 space-y-3">
          <span className="text-qipuy-navy font-semibold tracking-wider uppercase text-sm">Tecnología de Fondo</span>
          <h2 className="text-3xl md:text-4xl font-bold text-qipuy-navy">
            Rieles financieros de última generación.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {techFeatures.map((tech, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.4, delay: index * 0.15 }}
              className="space-y-4 p-4 rounded-2xl hover:bg-qipuy-bg/50 transition-colors"
            >
              <div className="bg-qipuy-navy/10 w-12 h-12 rounded-xl flex items-center justify-center shadow-sm">
                {tech.icon}
              </div>
              <h3 className="text-lg font-bold text-qipuy-navy">{tech.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{tech.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

    </section>
  );
}