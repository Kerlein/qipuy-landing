export default function Footer() {
  return (
    <footer className="bg-qipuy-navy border-t border-white/10 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div>
          <div className="text-white text-2xl font-bold tracking-tighter mb-2">
            Qipuy<span className="text-qipuy-orange">.</span>
          </div>
          <p className="text-sm max-w-sm">
            Micro-financiamiento inteligente sobre la red que Bolivia ya utiliza. Impulsando la inclusión financiera.
          </p>
        </div>

        <div className="text-sm text-center md:text-right space-y-1">
          <p>© {new Date().getFullYear()} Qipuy Technologies. Todos los derechos reservados.</p>
          <p className="text-xs text-gray-500">Hecho con para la red de comercios en Bolivia.</p>
        </div>

      </div>
    </footer>
  );
}