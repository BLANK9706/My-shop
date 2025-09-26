// src/components/ServicesAndProducts.jsx
import { Truck, Shirt, Wallet, Headphones, Star } from "lucide-react";
import { motion } from "framer-motion";
import product1 from "../../assets/food1.jpg";
import product2 from "../../assets/food2.jpg";
import product3 from "../../assets/food3.jpg";

export default function ServicesAndProducts() {
  const services = [
    {
      id: 1,
      title: "Fast Delivery",
      desc: "Get your orders quickly with our express shipping.",
      icon: <Truck className="h-10 w-10 text-indigo-600" />,
    },
    {
      id: 2,
      title: "Quality Fashion",
      desc: "Trendy clothes with top-notch fabrics.",
      icon: <Shirt className="h-10 w-10 text-green-600" />,
    },
    {
      id: 3,
      title: "Secure Payment",
      desc: "Your transactions are 100% safe and secure.",
      icon: <Wallet className="h-10 w-10 text-purple-600" />,
    },
    {
      id: 4,
      title: "24/7 Support",
      desc: "We are here to help anytime you need.",
      icon: <Headphones className="h-10 w-10 text-red-600" />,
    },
  ];

  const products = [
    { id: 1, name: "Strawberry Cake", price: "₹499", img: product1 },
    { id: 2, name: "Ice Balls", price: "₹499", img: product2 },
    { id: 3, name: "Romen", price: "₹399", img: product3 },
  ];

  return (
    <motion.section
      className="scroll-mt-15"
      id="services"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <section className="bg-gray-50 px-6 py-20">
        {/* Services */}
        <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">
          Our Services
        </h2>
        <div className="mb-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.id}
              className="rounded-2xl bg-white p-6 text-center shadow-md transition duration-300 hover:shadow-xl"
            >
              <div className="mb-4 flex justify-center">{service.icon}</div>
              <h3 className="text-lg font-semibold">{service.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{service.desc}</p>
            </div>
          ))}
        </div>

        {/* Products */}
        <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">
          Featured Products
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((item) => (
            <div
              key={item.id}
              className="transform overflow-hidden rounded-2xl bg-white shadow-lg transition duration-300 hover:scale-105"
            >
              <img
                src={item.img}
                alt={item.name}
                className="h-60 w-full object-cover"
              />
              <div className="p-3">
                <h3 className="text-xl font-semibold text-gray-800">
                  {item.name}
                </h3>
                <p className="mt-2 text-gray-600">{item.price}</p>
                <div className="mt-3 flex items-center text-yellow-500">
                  <Star className="h-5 w-5 fill-yellow-400" />
                  <Star className="h-5 w-5 fill-yellow-400" />
                  <Star className="h-5 w-5 fill-yellow-400" />
                  <Star className="h-5 w-5 fill-yellow-400" />
                  <Star className="h-5 w-5 text-gray-300" />
                </div>
                <button className="mt-4 w-full rounded-xl bg-black py-2 text-white hover:bg-gray-800">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </motion.section>
  );
}
