import mockup from "../assets/mockup.png";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-gray-50 to-white overflow-hidden">
      {/* elementos de fundo */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-200/20 rounded-full blur-2xl"></div>

      <div className="container mx-auto px-6 py-28 flex flex-col-reverse lg:flex-row items-center relative z-10">
        {/* Texto */}
        <motion.div
          className="w-full lg:w-1/2 text-center lg:text-left"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-4xl lg:text-5xl font-extrabold mb-6 leading-tight text-gray-900">
            Sua empresa merece uma{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
              landing page profissional
            </span>
          </h1>
          <p className="mb-8 text-lg lg:text-xl text-gray-700 max-w-xl mx-auto lg:mx-0">
            Não perca mais clientes por falta de presença digital. Uma landing
            page bem estruturada transforma visitantes em oportunidades reais —
            e transmite a credibilidade que o seu negócio precisa.
          </p>
          <motion.a
            href="#contact"
            className="inline-block bg-gradient-to-r from-indigo-600 to-blue-500 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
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
            className="w-2/3 lg:w-3/5 rounded-2xl shadow-2xl"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
