import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="py-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <h4 className="text-gold font-semibold tracking-widest uppercase text-sm mb-2">Tentang Perusahaan</h4>
            <h2 className="text-3xl md:text-5xl font-serif text-navy-900 font-bold mb-6 leading-snug">
              Dedikasi Penuh untuk Kualitas dan Estetika
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6 font-light">
              PT. Berkah Jaya Interior hadir sebagai jawaban atas tingginya permintaan terhadap desain interior yang tidak hanya memukau secara visual, melainkan fungsional dengan durabilitas tinggi.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8 font-light">
              Fokus utama kami adalah konstruksi interior, custom furniture, serta arsitektural eksterior untuk segmen luxury. Dari gambar desain hingga serah terima kunci (built to handover), kami memastikan setiap milimeter ruangan dikerjakan dengan standar profesional.
            </p>
            <div className="flex items-center space-x-8 pt-6 border-t border-gray-100">
                <div>
                  <h3 className="text-4xl font-serif font-bold text-navy-900">10+</h3>
                  <p className="text-sm font-medium text-gold mt-1">Tahun Pengalaman</p>
                </div>
                <div>
                  <h3 className="text-4xl font-serif font-bold text-navy-900">150+</h3>
                  <p className="text-sm font-medium text-gold mt-1">Proyek Berhasil</p>
                </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative"
          >
            <div className="absolute inset-0 bg-gold rounded-lg transform translate-x-4 translate-y-4 opacity-30"></div>
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" 
              alt="Office" 
              className="relative z-10 rounded-lg shadow-2xl object-cover w-full h-[500px]"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;
