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
      gradient: "from-pink-500 via-purple-500 to-cyan-400",
    },
    {
      icon: <FaUsers className="w-12 h-12 text-white" />,
      title: "Construa confiança",
      description:
        "Clientes confiam em empresas que apresentam produtos de forma profissional e moderna.",
      gradient: "from-purple-500 via-indigo-500 to-blue-400",
    },
    {
      icon: <FaComments className="w-12 h-12 text-white" />,
      title: "Comunique-se rapidamente",
      description:
        "Facilite o contato com seus clientes e resolva dúvidas imediatamente, aumentando chances de venda.",
      gradient: "from-green-400 via-teal-400 to-cyan-400",
    },
  ];

  return (
    <section className="relative bg-[#0A0A23] py-32 overflow-hidden">
      {/* Elementos de fundo neon animados */}
      <motion.div
        className="absolute -top-32 -left-32 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-32 -right-16 w-96 h-96 bg-cyan-400/15 rounded-full blur-2xl"
        animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
        transition={{ repeat: Infinity, duration: 14, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.h2
          className="text-4xl lg:text-5xl font-extrabold mb-16 text-white"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          Por que sua empresa{" "}
          <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
            precisa de uma landing page
          </span>
        </motion.h2>

        <motion.p
          className="text-lg lg:text-xl mb-20 text-gray-300 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Cada dia sem uma landing page é uma oportunidade de vendas perdida.
          Seus concorrentes já estão online — e você?
        </motion.p>

        <div className="flex flex-col lg:flex-row gap-10 justify-center">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              className={`flex-1 rounded-3xl p-10 bg-gradient-to-br ${section.gradient} shadow-[0_0_30px_rgba(255,0,255,0.3),0_0_50px_rgba(0,255,255,0.2)] transform hover:scale-105 transition-transform duration-500 cursor-pointer`}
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
