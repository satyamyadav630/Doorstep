import { Truck, Package, MapPin, Clock } from "lucide-react";

const features = [
  {
    icon: <Truck className="w-10 h-10 text-green-600" />,
    title: "Fast & Reliable Shifting",
    desc: "We ensure smooth and on-time shifting of your household items anywhere in India.",
  },
  {
    icon: <Package className="w-10 h-10 text-blue-600" />,
    title: "Safe Packaging",
    desc: "Your belongings are packed with high-quality materials to prevent any damage.",
  },
  {
    icon: <MapPin className="w-10 h-10 text-red-600" />,
    title: "Pan-India Coverage",
    desc: "Shift your goods to any city — from Delhi to Chennai, hassle-free and affordable.",
  },
  {
    icon: <Clock className="w-10 h-10 text-yellow-600" />,
    title: "24/7 Support",
    desc: "Our team is available around the clock to assist you with your move.",
  },
];

export default function ShiftSection() {
  return (
    <section className="font-outfit mt-10 md:mt-4 py-16 px-6 md:px-16">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-outfit font-bold text-gray-800 mb-6">
          Shift Things <span className="text-green-600 font-outfit">Anywhere, Anytime</span>
        </h2>
        <p className="text-gray-600 max-w-2xl font-outfit mx-auto mb-12">
          Whether it’s household items, furniture, or office equipment — we make relocation easy and stress-free.
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
