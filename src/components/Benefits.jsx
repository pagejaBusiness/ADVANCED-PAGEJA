import { motion } from "framer-motion";
import { FaChartLine, FaHandshake, FaBullseye, FaWallet } from "react-icons/fa";

function Benefits() {
       const benefits = [
    {
      icon: <FaChartLine className="w-10 h-10 text-indigo-700" />,
      title: "Mais vendas e resultados mensuráveis",
      description:
        "Uma landing page elimina distrações e guia seu cliente direto para a ação: comprar, se cadastrar ou entrar em contato.",
      accent: "from-indigo-500 to-blue-500",
    },
    {
      icon: <FaHandshake className="w-10 h-10 text-indigo-700" />,
      title: "Credibilidade e confiança",
      description:
        "Um design profissional transmite autoridade e faz com que o cliente escolha você ao invés da concorrência.",
      accent: "from-blue-500 to-cyan-500",
    },
    {
      icon: <FaBullseye className="w-10 h-10 text-indigo-700" />,
      title: "Foco no cliente certo",
      description:
        "Landing pages falam diretamente com o público-alvo que realmente importa, reduzindo custos e aumentando conversões.",
      accent: "from-cyan-500 to-teal-500",
    },
    {
      icon: <FaWallet className="w-10 h-10 text-indigo-700" />,
      title: "Investimento que retorna",
      description:
        "Uma página bem feita se paga sozinha: cada clique vira uma oportunidade real de negócio.",
      accent: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <section className="relative bg-white py-28 overflow-hidden">
      {/* Elementos de fundo neon sutis */}
      <motion.div
        className="absolute top-10 left-10 w-72 h-72 bg-pink-300/10 rounded-full blur-3xl"
        animate={{ x: [0, 15, 0], y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-400/10 rounded-full blur-2xl"
        animate={{ x: [0, -20, 0], y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 14, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.h2
          className="text-4xl lg:text-5xl font-bold text-center text-gray-900 mb-20 leading-tight"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          Benefícios que{" "}
          <span className="bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
            sua empresa não pode ignorar
          </span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              className="relative group bg-white p-8 rounded-2xl shadow-lg hover:shadow-[0_0_30px_rgba(0,255,255,0.2),0_0_20px_rgba(255,0,255,0.2)] transition-all duration-500 cursor-pointer"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ scale: 1.03 }}
            >
              {/* Glow decorativo ao hover */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${benefit.accent} opacity-0 group-hover:opacity-10 transition duration-500`}
              ></div>

              <div className="relative z-10 flex items-start gap-5">
                <motion.div
                  className="flex-shrink-0 bg-indigo-50 p-5 rounded-xl shadow-inner"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                >
                  {benefit.icon}
                </motion.div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-indigo-600 transition">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Benefits;
