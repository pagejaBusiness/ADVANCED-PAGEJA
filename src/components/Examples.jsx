import { motion } from "framer-motion";
import manicure from "../assets/exemplos/manicure.png";
import lanchonete from "../assets/exemplos/lanchonete.png";
import bijuteria from "../assets/exemplos/bijuteria.png";
import tatoos from "../assets/exemplos/tatoos.png";

function Examples() {
  const exemplos = [
    {
      img: manicure,
      title: "Landing Page para Salão de Beleza",
      desc: "Mostre seus serviços, agenda online e destaque o WhatsApp para agendamentos rápidos. Transforme visitantes em clientes fiéis.",
    },
    {
      img: lanchonete,
      title: "Landing Page para Lanchonete de Bairro",
      desc: "Exiba seu cardápio, promoções e facilite pedidos online via WhatsApp. Aumente suas vendas sem precisar de intermediários.",
    },
    {
      img: bijuteria,
      title: "Landing Page para Loja de Acessórios",
      desc: "Apresente coleções, promoções e produtos em destaque. Incentive compras rápidas e crie uma presença digital profissional.",
    },
    {
      img: tatoos,
      title: "Landing Page para Estúdio de Tatuagens",
      desc: "Mostre sua galeria de tatuagens, com imagens reais de artes exclusivas e facilite agendamentos online. Os clientes podem escolher o que melhor se adapta ao seu estilo.",
    },
  ];

  return (
    <section className="relative bg-[#0A0A23] py-28 overflow-hidden">
      {/* Blobs neon animados */}
      <motion.div
        className="absolute top-20 right-20 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 left-20 w-72 h-72 bg-cyan-400/15 rounded-full blur-2xl"
        animate={{ x: [0, -20, 0], y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 14, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.h2
          className="text-4xl lg:text-5xl font-extrabold text-center text-white mb-6"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          Exemplos de{" "}
          <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
            Landing Pages que funcionam para negócios locais
          </span>
        </motion.h2>

        <motion.p
          className="text-center max-w-3xl mx-auto text-lg text-gray-300 mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Mostre seu produto ou serviço de forma profissional e atraente. Cada
          exemplo abaixo é pensado para gerar vendas, aumentar contatos e
          conquistar clientes locais.
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {exemplos.map((ex, i) => (
            <motion.div
              key={i}
              className="bg-[#111135] rounded-2xl shadow-[0_0_30px_rgba(255,0,255,0.3),0_0_50px_rgba(0,255,255,0.2)] overflow-hidden cursor-pointer transform transition-all duration-500 hover:scale-105"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
            >
              <div className="overflow-hidden">
                <motion.img
                  src={ex.img}
                  alt={ex.title}
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
                  whileHover={{ scale: 1.05 }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">
                  {ex.title}
                </h3>
                <p className="text-white/80">{ex.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Examples;
