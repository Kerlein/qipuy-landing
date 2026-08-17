"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Store, Building2, CheckCircle2 } from "lucide-react";

export default function CTASection() {
  const [role, setRole] = useState<"merchant" | "investor">("merchant");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="bg-qipuy-navy py-24 text-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Encabezado animado */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-4 mb-12"
        >
          <span className="text-qipuy-orange font-semibold uppercase tracking-wider text-sm">Únete a Qipuy</span>
          <h2 className="text-4xl font-extrabold">Forma parte del futuro del micro-crédito</h2>
          <p className="text-gray-300 max-w-lg mx-auto">
            Déjanos tus datos y nos pondremos en contacto contigo en menos de 24 horas.
          </p>
        </motion.div>

        {/* Selector Comercio vs Inversor */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex justify-center mb-8"
        >
          <div className="bg-white/10 p-1.5 rounded-xl flex gap-2 border border-white/10">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => { setRole("merchant"); setSubmitted(false); }}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${
                role === "merchant"
                  ? "bg-qipuy-orange text-white shadow-lg"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              <Store size={18} />
              Soy Comercio
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => { setRole("investor"); setSubmitted(false); }}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${
                role === "investor"
                  ? "bg-qipuy-orange text-white shadow-lg"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              <Building2 size={18} />
              Soy Inversor / Banco
            </motion.button>
          </div>
        </motion.div>

        {/* Tarjeta del Formulario animada */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white text-qipuy-navy p-8 md:p-10 rounded-3xl shadow-2xl"
        >
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="text-center py-12 space-y-4"
              >
                <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto" />
                <h3 className="text-2xl font-bold">¡Mensaje recibido!</h3>
                <p className="text-gray-600 max-w-md mx-auto">
                  Gracias por tu interés en Qipuy. Un ejecutivo de nuestro equipo te contactará muy pronto.
                </p>
              </motion.div>
            ) : (
              <motion.form 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit} 
                className="space-y-6"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold mb-2">Nombre completo</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. Carlos Mamani"
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-qipuy-orange transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">
                      {role === "merchant" ? "Nombre del negocio" : "Institución / Fondo"}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={role === "merchant" ? "Ej. Importadora El Sol" : "Ej. Banco o VC"}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-qipuy-orange transition-colors"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold mb-2">Correo electrónico</label>
                    <input
                      type="email"
                      required
                      placeholder="contacto@ejemplo.com"
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-qipuy-orange transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">Teléfono / WhatsApp</label>
                    <input
                      type="tel"
                      required
                      placeholder="+591 70000000"
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-qipuy-orange transition-colors"
                    />
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-qipuy-orange hover:bg-orange-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-qipuy-orange/30 transition-all flex items-center justify-center gap-2 text-lg cursor-pointer"
                >
                  <Send size={20} />
                  Enviar Solicitud
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}