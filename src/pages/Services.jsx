import { motion } from 'framer-motion';
import { Sofa, PenTool, Home as HomeIcon, Hammer } from 'lucide-react';

const Services = () => {
  const features = [
    {
      icon: <Sofa size={32} className="text-navy-900 group-hover:text-white transition-colors" />,
      title: "Custom Furniture",
      desc: "Perancangan elemen kayu, kabinet, meja, dan dudukan yang dibuat eksklusif menyesuaikan preferensi dan dimensi ruang Anda secara presisi."
    },
    {
      icon: <PenTool size={32} className="text-navy-900 group-hover:text-white transition-colors" />,
      title: "Interior Design",
      desc: "Menata estetika, pencahayaan, dekorasi, hingga flow sirkulasi ruangan dalam untuk mencapai keseimbangan harmonis antara gaya dan fungsionalitas."
    },
    {
      icon: <HomeIcon size={32} className="text-navy-900 group-hover:text-white transition-colors" />,
      title: "Exterior Planning",
      desc: "Menyempurnakan kulit bangunan atau lanskap luar ruangan dengan material khusus yang tahan cuaca, dari pemasangan wpc, kanopi, hingga fasad modern."
    },
    {
      icon: <Hammer size={32} className="text-navy-900 group-hover:text-white transition-colors" />,
      title: "Build & Renovate",
      desc: "Proses konstruksi menyeluruh. Kami menanggulangi pembongkaran lama, pengecatan ulang, hingga sipil total untuk meremajakan seluruh properti Anda."
    }
  ];

  return (
    <div className="py-24 bg-navy-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h4 className="text-gold font-semibold tracking-widest uppercase text-sm mb-2">Bidang Keahlian</h4>
          <h2 className="text-3xl md:text-5xl font-serif text-navy-900 font-bold mb-4">Layanan Kontraktor Kami</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">Dari konsep abstrak hingga wujud fisik di dunia nyata, kami menyediakan layanan menyeluruh *(end-to-end)* untuk proyek Anda.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((item, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              key={idx}
              className="group bg-white rounded-2xl p-10 shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="w-16 h-16 bg-navy-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gold transition-colors duration-300">
                {item.icon}
              </div>
              <h3 className="text-2xl font-serif font-bold text-navy-900 mb-4">{item.title}</h3>
              <p className="text-sm leading-relaxed text-gray-500">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
