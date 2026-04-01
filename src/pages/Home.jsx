import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Star } from 'lucide-react';
import WebGLHero from '../components/WebGLHero';

const Home = () => {
  // Animation Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. ADVANCED WEBGL HERO */}
      <WebGLHero />

      {/* 2. HIGHLIGHT PROGRESS & KITCHEN SET (Bento Grid) */}
      <section className="py-24 bg-white relative z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h4 className="text-gold font-semibold tracking-widest uppercase text-sm mb-2">Sorotan Proyek</h4>
            <h2 className="text-3xl md:text-5xl font-serif text-navy-900 font-bold">Kitchen Set & Custom Furniture</h2>
            <p className="mt-4 text-gray-500 font-light">Kami merancang dan memproduksi elemen interior yang presisi, menggunakan material terbaik untuk daya tahan jangka panjang.</p>
          </motion.div>

          {/* Bento Grid layout */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]"
          >
            {/* Big Image Highlight */}
            <motion.div 
              variants={fadeUp} 
              onClick={() => {
                const msg = encodeURIComponent("Halo tim Berkah Jaya, saya menemukan portofolio *Luxury Kitchen Set* di website. Boleh dibantu konsultasi untuk pembuatan konsep serupa di rumah saya?");
                window.open(`https://wa.me/628115550005?text=${msg}`, '_blank');
              }}
              className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-2xl shadow-lg cursor-pointer"
            >
              <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1200" alt="Kitchen set layout" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-transparent to-transparent flex flex-col justify-end p-8">
                <span className="text-gold text-sm uppercase tracking-wider font-semibold mb-2">Signature Project</span>
                <h3 className="text-white text-3xl font-serif font-bold">Luxury Kitchen Set</h3>
                <p className="text-gray-300 mt-2 font-light max-w-md">Perpaduan marmer eksklusif dan kayu solid dengan finishing HPL premium antigores.</p>
              </div>
            </motion.div>

            {/* Behind the scenes progress 1 */}
            <motion.div 
              variants={fadeUp} 
              onClick={() => {
                const msg = encodeURIComponent("Halo Berkah Jaya, saya tertarik dengan layanan *Workshop Fabrication* / pembuatan custom furniture yang ada di website. Boleh minta waktu untuk diskusi?");
                window.open(`https://wa.me/628115550005?text=${msg}`, '_blank');
              }}
              className="relative group overflow-hidden rounded-2xl shadow-md cursor-pointer"
            >
              <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=600" alt="Workshop Progress" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-navy-900/40 p-6 flex flex-col justify-between">
                <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs self-start">Progress Update</span>
                <h3 className="text-white font-bold text-lg">Workshop Fabrication</h3>
              </div>
            </motion.div>

            {/* Detailed Material */}
            <motion.div variants={fadeUp} className="relative group overflow-hidden rounded-2xl shadow-md bg-navy-50 p-8 flex flex-col justify-center">
              <h3 className="text-gold font-serif text-2xl font-bold mb-4">Material Grade-A</h3>
              <ul className="space-y-3 text-gray-600 font-light text-sm">
                <li className="flex items-center"><ArrowRight size={16} className="text-gold mr-2" /> Blockboard & Plywood 18mm</li>
                <li className="flex items-center"><ArrowRight size={16} className="text-gold mr-2" /> HPL by TACO / Aica</li>
                <li className="flex items-center"><ArrowRight size={16} className="text-gold mr-2" /> Top Table Granit / Solid Surface</li>
                <li className="flex items-center"><ArrowRight size={16} className="text-gold mr-2" /> Engsel Slow Motion</li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 3. TESTIMONI & REVIEWS (Scroll Carousel Style) */}
      <section className="py-24 bg-navy-900 relative overflow-hidden z-30">
        {/* Background accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h4 className="text-gold font-semibold tracking-widest uppercase text-sm mb-2">Suara Pelanggan</h4>
            <h2 className="text-3xl md:text-4xl font-serif text-white font-bold">Apa Kata Klien Kami</h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { name: "Bpk. Rendra Wijaya", role: "CEO Tech Corp", text: "Hasil pengerjaan kitchen set dan ruang tamu sangat rapi. Tim Berkah Jaya sangat profesional memadukan konsep minimalis yang saya mau." },
              { name: "Ibu Amanda Putri", role: "Pemilik Villa", text: "Detail finishing furniturnya luar biasa bersih. Konsultasinya enak, solutif, dan yang pasti pengerjaan sesuai dengan timeline." },
              { name: "Andi Saputra", role: "Klien Residensial", text: "Renovasi total rumah berjalan lancar. Desain 3D dan hasil nyatanya persis sama. Harga sangat worth it dengan kualitas kemewahan yang diberikan." }
            ].map((review, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors"
              >
                <div className="flex text-gold mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} size={18} fill="currentColor" />)}
                </div>
                <p className="text-gray-300 font-light italic mb-6 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center text-gold font-bold text-xl mr-4">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{review.name}</h4>
                    <p className="text-gray-400 text-sm">{review.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. CTA */}
      <section className="py-24 bg-gold relative z-30">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-serif text-navy-900 font-bold mb-6">Siap Merombak Ruangan Anda?</h2>
          <p className="text-navy-900/80 text-lg mb-8 font-medium">Jadwalkan survei ke lokasi Anda hari ini. Konsultasi dan desain 3D gratis untuk proyek berjalan.</p>
          <a
            href="https://wa.me/628115550005"
            className="inline-flex bg-navy-900 text-white px-8 py-4 rounded-full font-bold hover:bg-navy-800 transition-colors shadow-xl"
          >
            Hubungi Konsultan Kami
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
