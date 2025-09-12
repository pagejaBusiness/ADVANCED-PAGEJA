import React from "react";
import { motion } from "framer-motion";
import { FaRocket, FaUsers, FaComments } from "react-icons/fa";

function WhyLandingPage() {
  const sections = [
    {
      icon: <FaRocket className="w-12 h-12 text-white" />,
      title: "Não perca vendas",
      description:
        "Cada visitante perdido é uma oportunidade desperdiçada. Uma landing page transforma visitantes em clientes.",
      color: "from-pink-500 to-orange-400",
    },
    {
      icon: <FaUsers className="w-12 h-12 text-white" />,
      title: "Construa confiança",
      description:
        "Clientes confiam em empresas que apresentam produtos de forma profissional e moderna.",
      color: "from-purple-500 to-indigo-500",
    },
    {
      icon: <FaComments className="w-12 h-12 text-white" />,
      title: "Comunique-se rapidamente",
      description:
        "Facilite o contato com seus clientes e resolva dúvidas imediatamente, aumentando chances de venda.",
      color: "from-green-400 to-teal-500",
    },
  ];

  return (
    <section className="relative bg-gray-100 py-32 overflow-hidden">
      {/* Elementos decorativos animados */}
      <motion.div
        className="absolute -top-20 -left-20 w-72 h-72 bg-pink-300 rounded-full opacity-30"
        animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-24 -right-16 w-96 h-96 bg-indigo-300 rounded-full opacity-20"
        animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
        transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-6 text-center">
        <motion.h2
          className="text-4xl lg:text-5xl font-bold mb-20 text-gray-900"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          Por que sua empresa{" "}
          <span className="text-gradient bg-gradient-to-r from-pink-500 to-orange-400 bg-clip-text text-transparent">
            precisa de uma landing page
          </span>
        </motion.h2>

        <motion.p
          className="text-lg lg:text-xl mb-16 text-gray-700 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Cada dia sem uma landing page é uma oportunidade de vendas perdida.
          Seus concorrentes já estão online – e você?
        </motion.p>

        <div className="flex flex-col lg:flex-row gap-10 justify-center">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              className={`flex-1 rounded-3xl p-10 shadow-2xl bg-gradient-to-br ${section.color} transform hover:scale-105 transition-transform duration-500 cursor-pointer`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: index * 0.2 }}
            >
              <div className="flex flex-col items-center text-center">
                {/* Círculo transparente com glow e animação de bounce */}
                <motion.div
                  className="rounded-full p-4 mb-6 bg-white/10 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                    ease: "easeInOut",
                  }}
                >
                  {section.icon}
                </motion.div>

                <h3 className="text-2xl font-bold text-white mb-3">
                  {section.title}
                </h3>
                <p className="text-white/90">{section.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyLandingPage;
