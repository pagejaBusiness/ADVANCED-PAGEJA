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
      title: "Landing Page para estudio de Tatuagens",
      desc: "Mostre sua galeria de tatoos, com imagens reais de artes exclusivas e facilite agendamentos online. Os clientes podem escolher o que melhor se adapta ao seu estilo.",
    },
  ];

  return (
    <section className="bg-gray-50 py-28 relative overflow-hidden">
      {/* Blobs decorativos */}
      <div className="absolute top-20 right-20 w-80 h-80 bg-indigo-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-blue-200/20 rounded-full blur-2xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.h2
          className="text-4xl lg:text-5xl font-bold text-center text-gray-900 mb-6"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          Exemplos de{" "}
          <span className="bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
            Landing Pages que funcionam para negócios locais
          </span>
        </motion.h2>

        <motion.p
          className="text-center max-w-3xl mx-auto text-lg text-gray-700 mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Mostre seu produto ou serviço de forma profissional e atraente. Cada
          exemplo abaixo é pensado para gerar vendas, aumentar contatos e
          conquistar clientes locais.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-12">
          {exemplos.map((ex, i) => (
            <motion.div
              key={i}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              whileHover={{ scale: 1.03 }}
            >
              <div className="overflow-hidden">
                <motion.img
                  src={ex.img}
                  alt={ex.title}
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-indigo-600 transition">
                  {ex.title}
                </h3>
                <p className="text-gray-600">{ex.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Examples;
