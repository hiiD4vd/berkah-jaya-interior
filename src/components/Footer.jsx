import { Link } from 'react-router-dom';
import { MapPin, Mail, Instagram, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative z-50 bg-navy-900 pt-20 pb-10 border-t border-navy-800 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          {/* Brand Outline */}
          <div className="lg:col-span-5 relative">
            <Link to="/" className="font-serif text-3xl font-bold text-white tracking-wider block mb-6">
              Berkah Jaya<span className="text-gold">.</span>
            </Link>
            <p className="text-sm leading-relaxed mb-6 font-light max-w-sm text-gray-400">
              Merancang harmoni dan kemewahan dalam setiap sudut ruang. Konsultasikan proyek interior atau arsitektur impian Anda bersama tim spesialis kami.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-bold mb-6 font-serif tracking-wide text-lg">Tautan Cepat</h4>
            <ul className="space-y-4 text-sm font-light">
              <li><Link to="/" className="hover:text-gold transition-colors">Beranda</Link></li>
              <li><Link to="/about" className="hover:text-gold transition-colors">Tentang Kami</Link></li>
              <li><Link to="/services" className="hover:text-gold transition-colors">Layanan Kami</Link></li>
              <li><Link to="/portfolio" className="hover:text-gold transition-colors">Portofolio</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-4">
            <h4 className="text-white font-bold mb-6 font-serif tracking-wide text-lg">Informasi Kontak</h4>
            <ul className="space-y-5 text-sm font-light">
              <li className="flex items-start">
                <MapPin className="mt-1 mr-4 text-gold flex-shrink-0" size={20} />
                <span className="leading-relaxed">
                  Gedung Perkantoran Mewah Lt. 8,<br />
                  Jl. Jenderal Sudirman No. 123,<br />
                  Jakarta Pusat 10220
                </span>
              </li>
              <li className="flex items-center">
                <Mail className="mr-4 text-gold flex-shrink-0" size={20} />
                <a href="mailto:info@berkahjayainterior.com" className="hover:text-white transition-colors">
                  info@berkahjayainterior.com
                </a>
              </li>
              <li className="flex items-center">
                <MessageCircle className="mr-4 text-gold flex-shrink-0" size={20} />
                <a href="https://wa.me/628115550005" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  0811-5550-005
                </a>
              </li>
              <li className="flex items-center">
                <Instagram className="mr-4 text-gold flex-shrink-0" size={20} />
                <a href="https://instagram.com/bj_interior.id" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  @bj_interior.id
                </a>
              </li>
            </ul>

            {/* Google Maps Mini Embed */}
            <div className="mt-8 w-full h-32 rounded-lg overflow-hidden border border-gray-800 opacity-80 hover:opacity-100 transition-opacity">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.466034177708!2d106.8203876147689!3d-6.202082295510659!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f41f712a20e3%3A0xe5ebce21415d8f37!2sJl.%20Jend.%20Sudirman%2C%20Daerah%20Khusus%20Ibukota%20Jakarta!5e0!3m2!1sen!2sid!4v1689123456789!5m2!1sen!2sid" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Location PT Berkah Jaya"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-light">
          <p>&copy; 2024 PT. Berkah Jaya Interior. Hak Cipta Dilindungi Undang-Undang.</p>
          <div className="mt-4 md:mt-0 space-x-6">
            <a href="#" className="hover:text-white transition-colors">Kebijakan Privasi</a>
            <a href="#" className="hover:text-white transition-colors">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
