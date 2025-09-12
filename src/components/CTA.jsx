import { motion } from "framer-motion";
import { FaInstagram } from "react-icons/fa"; // import do ícone do Instagram

function CTA() {
  return (
    <section className="bg-gradient-to-r from-purple-600 to-indigo-500 py-20 text-center text-white">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto px-4"
      >
        <h2 className="text-4xl font-bold mb-4">
          Quer ter sua arte exclusiva?
        </h2>
        <p className="mb-8 text-lg">
          Criamos peças personalizadas e únicas para você. Entre em contato
          agora e transforme sua ideia em realidade!
        </p>
        <a
          href="https://www.instagram.com/pagej_aa/"
          target="_blank"
          className="inline-flex items-center justify-center bg-white text-purple-600 font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-gray-100 transition-colors duration-300 gap-2"
        >
          <FaInstagram size={20} />
          Solicite Agora
        </a>
      </motion.div>
    </section>
  );
}

export default CTA;
