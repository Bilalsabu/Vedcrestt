
import React from 'react';
import { Link } from 'react-router-dom';
import { Shirt, Globe, Truck, Recycle, Plus, ExternalLink, Baby, Crown, Star } from 'lucide-react';

const MommyKidLogo = () => (
  <svg viewBox="0 0 200 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="100" fill="transparent" />
    <text x="50%" y="35%" textAnchor="middle" fontFamily="'Inter', sans-serif" fontWeight="700" fontSize="24" fill="#8b5cf6">mommy</text>
    <text x="50%" y="75%" textAnchor="middle" fontFamily="'Inter', sans-serif" fontWeight="900" fontSize="48" fill="#8b5cf6">KiD</text>
    <text x="50%" y="92%" textAnchor="middle" fontFamily="'Inter', sans-serif" fontWeight="500" fontSize="10" fill="#8b5cf6" letterSpacing="1">MOM'S CARING</text>
  </svg>
);

const Brands: React.FC = () => {
  const brands = [
    {
      name: 'Mommy Kid',
      category: "CHILDREN'S & MATERNITY",
      logo: <MommyKidLogo />,
      desc: 'Premium infants and kids wear designed with comfort and safety as top priorities. Exporting quality joy to families worldwide.',
      img: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=800&auto=format&fit=crop'
    },
    {
      name: 'Alcazar',
      category: 'PREMIUM FASHION',
      icon: Crown,
      desc: 'Sophisticated apparel for the modern lifestyle. Combining timeless aesthetics with superior garment construction techniques.',
      img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop'
    },
    {
      name: 'DQ T-shirts',
      category: 'EVERYDAY ESSENTIALS',
      icon: Star,
      desc: 'High-quality basic t-shirts focusing on fabric hand-feel, durability, and a perfect fit for the global retail market.',
      img: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop'
    }
  ];

  return (
    <div className="animate-in fade-in duration-700">
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <h1 className="text-5xl font-bold text-slate-900 mb-6">Our Brands</h1>
            <p className="text-xl text-slate-500 leading-relaxed">
              Vedcrest Ventures manages a diverse portfolio of brands catering to specific segments of the global apparel market.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {brands.map((brand, idx) => (
              <div key={idx} className="group bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 hover:border-blue-200 transition-all hover:shadow-xl">
                <div className="h-64 overflow-hidden relative bg-slate-200">
                  <img src={brand.img} alt={brand.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors"></div>
                </div>
                <div className="p-8">
                  <span className="text-xs font-bold text-blue-600 tracking-widest uppercase mb-2 block">{brand.category}</span>
                  <div className="flex items-center mb-4">
                    {brand.logo ? (
                      <div className="w-12 h-6 mr-2">{brand.logo}</div>
                    ) : brand.icon ? (
                      <brand.icon className="w-5 h-5 text-blue-600 mr-2" />
                    ) : null}
                    <h3 className="text-2xl font-bold text-slate-900">{brand.name}</h3>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">{brand.desc}</p>
                  <div className="pt-6 border-t border-slate-200">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Operated by Vedcrest Ventures</span>
                  </div>
                </div>
              </div>
            ))}

            {/* Future Ventures Placeholder */}
            <div className="bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-12 text-center transition-colors hover:bg-slate-100 min-h-[400px]">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                <Plus className="w-6 h-6 text-slate-400" />
              </div>
              <h3 className="text-lg font-bold text-slate-400">Expanding Soon</h3>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-12 flex flex-col md:flex-row items-center justify-between shadow-sm border border-blue-100">
            <div className="max-w-2xl text-center md:text-left mb-8 md:mb-0">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Partner With Our Brands</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Interested in distribution or white-labeling products from our specialty brands? Let's discuss a partnership.
              </p>
            </div>
            <Link to="/contact" className="bg-blue-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Brands;
