import React from 'react';
import { Mail, MapPin, Globe, Phone, User, ExternalLink, ChevronRight, Factory } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700 bg-white min-h-screen">
      <section className="py-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">Contact Vedcrest Ventures</h1>
          <p className="text-xl text-slate-500 max-w-3xl leading-relaxed">
            Global Apparel Manufacturing & Export Solutions. Connect with us for partnership opportunities and production capabilities.
          </p>
        </div>
      </section>

      {/* Main Enquiries Card */}
      <section className="py-12 -mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden flex flex-col md:flex-row">
            <div className="p-12 md:w-1/2">
              <div className="flex items-center text-blue-600 font-bold text-xs uppercase tracking-widest mb-6">
                <Globe className="w-4 h-4 mr-2" />
                Global Partnerships
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Business & Export Enquiries</h2>
              <p className="text-slate-500 text-lg leading-relaxed">
                For new partnerships, bulk manufacturing orders, and global export queries, please reach our central desk directly.
              </p>
            </div>
            <div className="bg-slate-50 p-12 md:w-1/2 flex flex-col justify-center items-center md:items-start">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Direct Email</span>
              <a href="mailto:contact@vedcrestventures.com" className="text-2xl md:text-3xl font-bold text-blue-600 hover:text-blue-700 transition-colors break-all text-center md:text-left">
                contact@vedcrestventures.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-12">
            <MapPin className="w-6 h-6 text-slate-900 mr-3" />
            <h2 className="text-2xl font-bold text-slate-900">Our Locations</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-lg transition-all">
              <div className="h-60 overflow-hidden bg-slate-200">
                <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop" alt="Corporate Office Building" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Corporate Office</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-8">
                  Jomer Symphony, 4th Floor<br />
                  Ponnurunni, Vyttila<br />
                  Kochi, Kerala - 682019<br />
                  India
                </p>
                <a 
                  href="https://www.google.com/maps" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-white border border-slate-200 rounded-lg text-sm font-bold flex items-center justify-center hover:bg-slate-50 transition-colors"
                >
                  <MapPin className="w-4 h-4 mr-2 text-blue-600" />
                  View on Map
                </a>
              </div>
            </div>

            <div className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-lg transition-all">
              <div className="h-60 overflow-hidden bg-slate-200">
                <img src="https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=800&auto=format&fit=crop" alt="Production Facility Hub" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Production Facility</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-8">
                  No: 1/1449-C, Sivasakthi Nagar<br />
                  Veerapandi, Tirupur<br />
                  Tamil Nadu - 641604<br />
                  India
                </p>
                <a 
                  href="https://www.google.com/maps" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-white border border-slate-200 rounded-lg text-sm font-bold flex items-center justify-center hover:bg-slate-50 transition-colors"
                >
                  <MapPin className="w-4 h-4 mr-2 text-blue-600" />
                  View on Map
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Contacts */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-12">
            <User className="w-6 h-6 text-slate-900 mr-3" />
            <h2 className="text-2xl font-bold text-slate-900">Key Contact Persons</h2>
          </div>

          <div className="space-y-4">
            {[
              { name: 'Mohamed Nabeel', role: 'Managing Director', email: 'contact@vedcrestventures.com', phone: '+91 81370 71502' }
            ].map((contact, idx) => (
              <div key={idx} className="bg-white p-6 md:p-10 rounded-2xl border border-slate-100 flex flex-col md:flex-row md:items-center justify-between shadow-sm hover:shadow-md transition-shadow">
                <div className="mb-6 md:mb-0">
                  <h4 className="text-xl font-bold text-slate-900">{contact.name}</h4>
                  <p className="text-sm text-slate-500 mt-1">{contact.role}</p>
                </div>
                <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-12">
                  <a href={`mailto:${contact.email}`} className="flex items-center text-sm text-slate-600 hover:text-blue-600">
                    <Mail className="w-4 h-4 mr-3 text-slate-400" />
                    {contact.email}
                  </a>
                  <a href={`tel:${contact.phone}`} className="flex items-center bg-blue-50 text-blue-600 px-4 py-2 rounded-lg font-bold text-sm hover:bg-blue-100 transition-colors">
                    <Phone className="w-4 h-4 mr-3" />
                    {contact.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;