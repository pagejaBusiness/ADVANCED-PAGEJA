import mockup from "../assets/mockup.png";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="relative bg-[#0A0A23] overflow-hidden">
      {/* Elementos de fundo neon */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-400/25 rounded-full blur-2xl"></div>

      <div className="container mx-auto px-6 py-28 flex flex-col-reverse lg:flex-row items-center relative z-10">
        {/* Texto */}
        <motion.div
          className="w-full lg:w-1/2 text-center lg:text-left"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-4xl lg:text-5xl font-extrabold mb-6 leading-tight text-white">
            Sua empresa merece uma{" "}
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
              landing page profissional
            </span>
          </h1>
          <p className="mb-8 text-lg lg:text-xl text-gray-300 max-w-xl mx-auto lg:mx-0">
            Não perca mais clientes por falta de presença digital. Uma landing
            page bem estruturada transforma visitantes em oportunidades reais —
            e transmite a credibilidade que o seu negócio precisa.
          </p>
          <motion.a
            href="#contact"
            className="inline-block bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 text-white font-semibold px-8 py-4 rounded-xl shadow-[0_0_20px_rgba(255,0,255,0.5),0_0_40px_rgba(0,255,255,0.3)] hover:shadow-[0_0_25px_rgba(255,0,255,0.6),0_0_50px_rgba(0,255,255,0.4)] transition-all duration-300"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
          >
            🚀 Crie sua landing page agora
          </motion.a>
        </motion.div>

        {/* Imagem / Mockup */}
        <motion.div
          className="w-full lg:w-1/2 mb-14 lg:mb-0 flex justify-center"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        >
          <motion.img
            src={mockup}
            alt="Exemplo de landing page"
            className="w-2/3 lg:w-3/5 rounded-2xl shadow-[0_0_30px_rgba(255,0,255,0.4),0_0_50px_rgba(0,255,255,0.3)]"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
