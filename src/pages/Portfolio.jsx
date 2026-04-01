import { motion } from 'framer-motion';
import { useState } from 'react';

const Portfolio = () => {
  const [filter, setFilter] = useState('Semua');

  const categories = ['Semua', 'Kitchen Set', 'Interior', 'Eksterior', 'Komersial'];

  const projects = [
    { title: 'Modern Kitchen Island', category: 'Kitchen Set', img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800' },
    { title: 'Luxury Master Bedroom', category: 'Interior', img: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?q=80&w=800' },
    { title: 'Boutique Front Cafe', category: 'Komersial', img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=800' },
    { title: 'Classic American Facade', category: 'Eksterior', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800' },
    { title: 'Minimalist Wardrobe', category: 'Interior', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=800' },
    { title: 'Custom TV Cabinet', category: 'Kitchen Set', img: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=800' }, // assuming similar custom woodwork
  ];

  const filteredProjects = filter === 'Semua' ? projects : projects.filter(p => p.category === filter);

  return (
    <div className="py-24 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-navy-900 font-bold mb-4">Galeri Portofolio</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">Jelajahi karya-karya terbaik kami, mulai dari pembuatan kitchen set kustom hingga renovasi interior bangunan komersial kelas luxury.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === cat 
                  ? 'bg-navy-900 text-white shadow-md' 
                  : 'bg-white text-gray-600 hover:bg-gold hover:text-white border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid Masonry-style using css grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              key={index}
              className="group relative overflow-hidden rounded-xl shadow-lg aspect-[4/3] bg-white cursor-pointer"
            >
              <img src={project.img} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-gold text-xs font-bold uppercase tracking-wider mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{project.category}</span>
                <h3 className="text-white text-2xl font-serif font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Portfolio;
