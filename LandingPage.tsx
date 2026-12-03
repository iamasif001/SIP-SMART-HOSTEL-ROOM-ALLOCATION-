import { Building2, BedDouble, Users, Shield, MapPin, Phone, Mail, ChevronRight, CheckCircle, BarChart3, Bell, CreditCard } from 'lucide-react';
import { useApp } from '../store/AppContext';

const features = [
  { icon: <BedDouble size={24} />, title: 'Smart Room Allocation', desc: 'AI-powered automatic room assignment based on gender, availability, and preferences. No manual hassle.' },
  { icon: <Users size={24} />, title: 'Student Management', desc: 'Complete student lifecycle management from enrollment to graduation with detailed profiles.' },
  { icon: <Shield size={24} />, title: 'Role-Based Access', desc: 'Separate portals for Admin, Warden, and Students with customized dashboards and permissions.' },
  { icon: <BarChart3 size={24} />, title: 'Analytics & Reports', desc: 'Comprehensive reports on occupancy, revenue, complaints, and allocations with export options.' },
  { icon: <CreditCard size={24} />, title: 'Payment Tracking', desc: 'Track hostel fees, mess charges, and security deposits with automated receipt generation.' },
  { icon: <Bell size={24} />, title: 'Complaints & Notices', desc: 'Streamlined complaint management with real-time status updates and instant notice broadcasting.' },
];

const hostels = [
  { name: 'Sunrise Boys Hostel', gender: 'Male', rooms: 20, floors: 3, image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&h=250&fit=crop&auto=format', rating: 4.8 },
  { name: 'Moonlight Girls Hostel', gender: 'Female', rooms: 20, floors: 3, image: 'https://images.unsplash.com/photo-1571624436279-b272aff752b5?w=400&h=250&fit=crop&auto=format', rating: 4.9 },
  { name: 'Evergreen Boys Hostel', gender: 'Male', rooms: 25, floors: 4, image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=250&fit=crop&auto=format', rating: 4.7 },
  { name: 'Lotus Girls Hostel', gender: 'Female', rooms: 20, floors: 3, image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=250&fit=crop&auto=format', rating: 4.8 },
  { name: 'Rainbow Hostel', gender: 'Co-ed', rooms: 15, floors: 4, image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=250&fit=crop&auto=format', rating: 4.6 },
];

const testimonials = [
  { name: 'Rohan Mehta', role: 'BCA 3rd Year', text: "The smart allocation system is incredible! I got my room assigned within minutes. The dashboard is super easy to use.", avatar: 'RM' },
  { name: 'Priya Verma', role: 'B.Sc IT 2nd Year', text: "Filing complaints and getting updates is so smooth now. The warden responds quickly through the system.", avatar: 'PV' },
  { name: 'Aryan Singh', role: 'MBA 1st Year', text: "Payment tracking is excellent. I always know when my fees are due and can check receipts anytime.", avatar: 'AS' },
];

export default function LandingPage() {
  const { navigate } = useApp();

  return (
    <div className="min-h-screen font-sans">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
              <Building2 size={20} className="text-white" />
            </div>
            <div>
              <p className="font-bold text-gray-900 text-sm leading-tight">Smart Hostel</p>
              <p className="text-xs text-gray-400 leading-tight">Room Allocation System</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {['Features', 'Hostels', 'Testimonials', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">{item}</a>
            ))}
          </div>
          <button onClick={() => navigate('login')} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors">
            Login <ChevronRight size={14} />
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0f172a]">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-[#0f172a] to-indigo-900/60" />
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(148,163,184,0.3) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-500/30 text-blue-300 text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
              BCA Semester 3 Summer Internship Project (SIP)
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight mb-5">
              Smart Hostel<br />
              <span className="text-blue-400">Room Allocation</span><br />
              System
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-lg">
              A comprehensive hostel management solution with intelligent room allocation, real-time dashboards, and complete administrative control for modern educational institutions.
            </p>
            <div className="flex flex-wrap gap-3 mb-10">
              {['Gender-Smart Allocation', 'Real-Time Dashboard', 'Role-Based Access', 'Automated Reports'].map(f => (
                <div key={f} className="flex items-center gap-1.5 text-sm text-gray-300">
                  <CheckCircle size={14} className="text-blue-400 flex-shrink-0" />
                  {f}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <button onClick={() => navigate('login')} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-3.5 rounded-xl transition-all shadow-lg shadow-blue-900/40">
                Get Started <ChevronRight size={16} />
              </button>
              <a href="#features" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-7 py-3.5 rounded-xl transition-all border border-white/20">
                Learn More
              </a>
            </div>
          </div>
          {/* Stats card */}
          <div className="hidden md:grid grid-cols-2 gap-4">
            {[
              { label: 'Total Students', value: '80+', color: 'from-blue-500 to-blue-700', icon: <Users size={22} /> },
              { label: 'Total Rooms', value: '100', color: 'from-indigo-500 to-indigo-700', icon: <BedDouble size={22} /> },
              { label: 'Hostels', value: '5', color: 'from-purple-500 to-purple-700', icon: <Building2 size={22} /> },
              { label: 'Occupancy', value: '78%', color: 'from-emerald-500 to-emerald-700', icon: <BarChart3 size={22} /> },
            ].map(s => (
              <div key={s.label} className={`bg-gradient-to-br ${s.color} rounded-2xl p-5 text-white shadow-lg`}>
                <div className="mb-3 opacity-80">{s.icon}</div>
                <p className="text-3xl font-bold">{s.value}</p>
                <p className="text-sm opacity-75 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-500">
          <span className="text-xs">Scroll to explore</span>
          <div className="w-5 h-8 border-2 border-gray-600 rounded-full flex items-start justify-center pt-1">
            <div className="w-1 h-2 bg-gray-500 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Features</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2">Everything You Need</h2>
            <p className="text-gray-500 mt-3 text-lg max-w-2xl mx-auto">A complete hostel management ecosystem built with modern technology and student needs in mind.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={i} className="group p-7 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/40 transition-all duration-300 bg-white">
                <div className="w-12 h-12 bg-blue-50 group-hover:bg-blue-600 text-blue-600 group-hover:text-white rounded-xl flex items-center justify-center mb-5 transition-all duration-300">
                  {f.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">About the System</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-5">Intelligent Hostel Management</h2>
            <p className="text-gray-600 leading-relaxed mb-5">The Smart Hostel Room Allocation System is a comprehensive digital solution developed as part of the BCA Semester 3 Summer Internship Project (SIP) at Marwadi University. It automates the traditionally manual and error-prone process of hostel room management.</p>
            <p className="text-gray-600 leading-relaxed mb-8">The system uses intelligent algorithms to ensure gender-appropriate room allocation, prevents overbooking, optimizes room utilization, and provides real-time insights through interactive dashboards.</p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Students Managed', value: '80+' },
                { label: 'Rooms Available', value: '100' },
                { label: 'Hostels', value: '5' },
                { label: 'Uptime', value: '99.9%' },
              ].map(s => (
                <div key={s.label} className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                  <p className="text-2xl font-bold text-blue-600">{s.value}</p>
                  <p className="text-sm text-gray-500">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&h=450&fit=crop&auto=format" alt="Students in hostel" className="rounded-2xl shadow-2xl w-full object-cover bg-blue-100" />
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 border border-gray-100">
              <p className="text-2xl font-bold text-blue-600">78%</p>
              <p className="text-xs text-gray-500">Avg Occupancy Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Hostels */}
      <section id="hostels" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Our Hostels</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2">Comfortable Living Spaces</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">Modern hostels with all amenities to make student life comfortable and productive.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hostels.map((h, i) => (
              <div key={i} className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group bg-white">
                <div className="relative h-44 bg-blue-100 overflow-hidden">
                  <img src={h.image} alt={h.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className={`absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full ${h.gender === 'Male' ? 'bg-blue-600 text-white' : h.gender === 'Female' ? 'bg-pink-500 text-white' : 'bg-purple-600 text-white'}`}>{h.gender}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 mb-1">{h.name}</h3>
                  <div className="flex items-center gap-1 text-amber-400 text-sm mb-3">
                    {'★'.repeat(Math.floor(h.rating))} <span className="text-gray-500 text-xs ml-1">({h.rating})</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span><BedDouble size={14} className="inline mr-1" />{h.rooms} Rooms</span>
                    <span><Building2 size={14} className="inline mr-1" />{h.floors} Floors</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-[#0f172a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
            <h2 className="text-4xl font-bold text-white mt-2">What Students Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white/10 backdrop-blur rounded-2xl p-7 border border-white/10">
                <div className="flex gap-0.5 text-amber-400 mb-4">{'★★★★★'}</div>
                <p className="text-gray-300 text-sm leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">{t.avatar}</div>
                  <div>
                    <p className="text-white font-semibold text-sm">{t.name}</p>
                    <p className="text-gray-400 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Contact</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2">Get in Touch</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { icon: <MapPin size={22} />, title: 'Address', value: 'Campus Road, Block A, Delhi 110001' },
              { icon: <Phone size={22} />, title: 'Phone', value: '+91-11-2345-6789' },
              { icon: <Mail size={22} />, title: 'Email', value: 'admin@smarthostel.edu' },
            ].map(c => (
              <div key={c.title} className="text-center p-6 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mx-auto mb-3">{c.icon}</div>
                <p className="font-semibold text-gray-900 mb-1">{c.title}</p>
                <p className="text-sm text-gray-500">{c.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="max-w-3xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-blue-100 text-lg mb-8">Log in with your credentials to access your personalized hostel management dashboard.</p>
          <button onClick={() => navigate('login')} className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold px-8 py-4 rounded-xl hover:bg-blue-50 transition-colors shadow-lg">
            Login to Dashboard <ChevronRight size={18} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f172a] text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-8 pb-8 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                <Building2 size={20} className="text-white" />
              </div>
              <div>
                <p className="text-white font-bold">Smart Hostel Room Allocation System</p>
                <p className="text-xs text-gray-500 mt-0.5">Marwadi University, Rajkot</p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-sm">
              {['Features', 'Hostels', 'Testimonials', 'Contact'].map(link => (
                <a key={link} href={`#${link.toLowerCase()}`} className="text-gray-400 hover:text-white transition-colors">{link}</a>
              ))}
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-sm">
            <div className="text-center md:text-left">
              <p className="text-gray-300 font-medium">© 2026 Smart Hostel Room Allocation System</p>
              <p className="text-gray-500 text-xs mt-1">Developed as part of the BCA Semester 3 Summer Internship Project (SIP)</p>
              <p className="text-gray-500 text-xs">Department of Computer Applications &nbsp;·&nbsp; Marwadi University, Rajkot</p>
            </div>
            <p className="text-gray-600 text-xs">Built with React, TypeScript &amp; Tailwind CSS</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
