import { useState } from 'react';
import { Phone, Anchor, Ship, Fuel, Wrench, Clock, Shield, Star, MapPin, MessageCircle, AlertTriangle, Waves } from 'lucide-react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const services = [
    {
      icon: <Anchor className="w-12 h-12" />,
      title: 'إنقاذ القوارب',
      description: 'خدمة إنقاذ سريعة للقوارب العالقة أو الغارقة في مياه أبوظبي'
    },
    {
      icon: <Ship className="w-12 h-12" />,
      title: 'ريكفري اليخوت',
      description: 'نقل واستعادة اليخوت الفاخرة بأعلى معايير الأمان'
    },
    {
      icon: <Fuel className="w-12 h-12" />,
      title: 'توصيل الوقود',
      description: 'توصيل الوقود للقوارب في أي مكان داخل أبوظبي'
    },
    {
      icon: <Wrench className="w-12 h-12" />,
      title: 'صيانة طارئة',
      description: 'خدمات صيانة وإصلاح القوارب على مدار الساعة'
    },
    {
      icon: <Waves className="w-12 h-12" />,
      title: 'سحب بحري',
      description: 'سحب القوارب المتعطلة إلى الميناء بأمان'
    },
    {
      icon: <AlertTriangle className="w-12 h-12" />,
      title: 'إنقاذ طوارئ',
      description: 'الاستجابة الفورية لحالات الطوارئ البحرية'
    }
  ];

  const features = [
    { icon: <Clock className="w-8 h-8" />, text: 'خدمة 24/7 على مدار الساعة' },
    { icon: <Shield className="w-8 h-8" />, text: 'فريق مدرب ومؤهل' },
    { icon: <Star className="w-8 h-8" />, text: 'أعلى معايير الجودة' },
    { icon: <MapPin className="w-8 h-8" />, text: 'تغطية كاملة في أبوظبي' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900" dir="rtl">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-700/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl flex items-center justify-center">
                <Anchor className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">ريكفري ونش</h1>
                <p className="text-sm text-slate-400">سطحة أبوظبي</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-slate-300 hover:text-cyan-400 transition-colors font-medium">الرئيسية</a>
              <a href="#services" className="text-slate-300 hover:text-cyan-400 transition-colors font-medium">خدماتنا</a>
              <a href="#about" className="text-slate-300 hover:text-cyan-400 transition-colors font-medium">من نحن</a>
              <a href="#contact" className="text-slate-300 hover:text-cyan-400 transition-colors font-medium">تواصل معنا</a>
            </nav>

            <a href="tel:+971507245242" className="hidden md:flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-blue-500/30 transition-all">
              <Phone className="w-5 h-5" />
              <span>+971507245242</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-slate-700/50 pt-4">
              <nav className="flex flex-col gap-4">
                <a href="#home" className="text-slate-300 hover:text-cyan-400 transition-colors font-medium">الرئيسية</a>
                <a href="#services" className="text-slate-300 hover:text-cyan-400 transition-colors font-medium">خدماتنا</a>
                <a href="#about" className="text-slate-300 hover:text-cyan-400 transition-colors font-medium">من نحن</a>
                <a href="#contact" className="text-slate-300 hover:text-cyan-400 transition-colors font-medium">تواصل معنا</a>
                <a href="tel:+971507245242" className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-xl font-bold">
                  <Phone className="w-5 h-5" />
                  <span>+971507245242</span>
                </a>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMDIwMzYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIwOS0xLjc5MS00LTQtNHMtNCAxLjc5MS00IDQgMS43OTEgNCA0IDRaIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-30"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-500/30 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-cyan-300 text-sm font-medium">متاحون على مدار الساعة</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
              خدمة <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">ريكفري ونش</span>
              <br />
              سطحة أبوظبي
            </h1>

            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              نقدم لكم خدمة إنقاذ القوارب واليخوت على مدار الساعة في جميع أنحاء أبوظبي. فريقنا المتخصص جاهز لمساعدتكم في أي وقت
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="tel:+971507245242" className="w-full sm:w-auto flex items-center justify-center gap-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-xl hover:shadow-blue-500/30 transition-all transform hover:scale-105">
                <Phone className="w-6 h-6" />
                <span>اتصل بنا الآن</span>
              </a>
              <a href="#services" className="w-full sm:w-auto flex items-center justify-center gap-3 bg-slate-800/50 border border-slate-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-700/50 transition-all">
                <span>اكتشف خدماتنا</span>
                <svg className="w-6 h-6 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
              <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
                <div className="text-3xl md:text-4xl font-extrabold text-cyan-400 mb-2">+500</div>
                <div className="text-slate-400">قارب تم إنقاذه</div>
              </div>
              <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
                <div className="text-3xl md:text-4xl font-extrabold text-cyan-400 mb-2">24/7</div>
                <div className="text-slate-400">خدمة متاحة</div>
              </div>
              <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
                <div className="text-3xl md:text-4xl font-extrabold text-cyan-400 mb-2">+10</div>
                <div className="text-slate-400">سنوات خبرة</div>
              </div>
              <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
                <div className="text-3xl md:text-4xl font-extrabold text-cyan-400 mb-2">100%</div>
                <div className="text-slate-400">رضا العملاء</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-800/50 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <span className="inline-block text-cyan-400 font-semibold mb-4 text-lg">خدماتنا المميزة</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">نقدم أفضل خدمات <span className="text-cyan-400">الإنقاذ البحري</span></h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">فريقنا المتخصص يوفر لكم مجموعة شاملة من خدمات الإنقاذ والصيانة البحرية</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div key={index} className="group bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-8 hover:border-cyan-500/50 hover:bg-slate-800/60 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center mb-6 text-cyan-400 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-slate-400 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="about" className="py-20 relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-cyan-400 font-semibold mb-4 text-lg">لماذا نحن؟</span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">خبرة<span className="text-cyan-400"> وأمانة</span> في خدمة القوارب</h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-8">
                نحن شركة ريكفري ونش متخصصة في إنقاذ القوارب واليخوت في إمارة أبوظبي. نفخر بفريقنا المحترف والمعدات الحديثة التي تضمن لكم خدمة سريعة وآمنة.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-4 bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center text-cyan-400">
                      {feature.icon}
                    </div>
                    <span className="text-white font-medium">{feature.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-3xl p-8 border border-slate-700/50">
                <div className="bg-slate-800/60 backdrop-blur-sm rounded-2xl p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl flex items-center justify-center">
                      <Ship className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg">أرقام قياسية</h3>
                      <p className="text-slate-400 text-sm">إنجازاتنا</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-slate-700/50 pb-4">
                      <span className="text-slate-400">القوارب المنقذة</span>
                      <span className="text-2xl font-bold text-cyan-400">+500</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-slate-700/50 pb-4">
                      <span className="text-slate-400">اليخوت الفاخرة</span>
                      <span className="text-2xl font-bold text-cyan-400">+150</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-slate-700/50 pb-4">
                      <span className="text-slate-400">معدل الاستجابة</span>
                      <span className="text-2xl font-bold text-cyan-400">15 دقيقة</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">سنوات الخبرة</span>
                      <span className="text-2xl font-bold text-cyan-400">+10 سنوات</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-800/50 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <span className="inline-block text-cyan-400 font-semibold mb-4 text-lg">تواصل معنا</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">نحن هنا لمساعدتكم <span className="text-cyan-400">على مدار الساعة</span></h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">اتصلوا بنا في أي وقت للحصول على مساعدة فورية</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Phone Card */}
              <a href="tel:+971507245242" className="group bg-gradient-to-br from-blue-600 to-cyan-600 rounded-3xl p-8 hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300 transform hover:scale-[1.02]">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white text-2xl font-bold mb-2">اتصل بنا</h3>
                <p className="text-white/80 text-lg font-medium">متاحون 24 ساعة</p>
                <div className="mt-6 text-3xl font-extrabold text-white tracking-wide" dir="ltr">
                  +971 50 724 5242
                </div>
              </a>

              {/* WhatsApp Card */}
              <a href="https://wa.me/971507245242" target="_blank" rel="noopener noreferrer" className="group bg-gradient-to-br from-green-600 to-emerald-600 rounded-3xl p-8 hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-300 transform hover:scale-[1.02]">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white text-2xl font-bold mb-2">واتساب</h3>
                <p className="text-white/80 text-lg font-medium">أرسل لنا رسالة</p>
                <div className="mt-6 text-lg text-white font-medium">
                  رد سريع خلال دقائق
                </div>
              </a>
            </div>

            {/* Location */}
            <div className="mt-12 bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-8 h-8 text-cyan-400" />
              </div>
              <h3 className="text-white text-2xl font-bold mb-2">موقعنا</h3>
              <p className="text-slate-400 text-lg">أبوظبي، الإمارات العربية المتحدة</p>
              <p className="text-cyan-400 font-medium mt-2">تغطية كاملة لجميع مناطق أبوظبي</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="bg-gradient-to-br from-blue-600 via-cyan-600 to-blue-700 rounded-3xl p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">تحتاج مساعدة عاجلة؟</h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">لا تتردد في الاتصال بنا. فريقنا جاهز لمساعدتكم على مدار الساعة</p>
            <a href="tel:+971507245242" className="inline-flex items-center gap-3 bg-white text-slate-900 px-10 py-4 rounded-2xl font-bold text-lg hover:shadow-xl transition-all transform hover:scale-105">
              <Phone className="w-6 h-6" />
              <span>+971 50 724 5242</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900/80 border-t border-slate-700/50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl flex items-center justify-center">
                  <Anchor className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">ريكفري ونش</h3>
                  <p className="text-slate-400 text-sm">سطحة أبوظبي</p>
                </div>
              </div>
              <p className="text-slate-400">خدمة إنقاذ القوارب واليخوت على مدار الساعة في أبوظبي</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">روابط سريعة</h4>
              <nav className="space-y-2">
                <a href="#home" className="block text-slate-400 hover:text-cyan-400 transition-colors">الرئيسية</a>
                <a href="#services" className="block text-slate-400 hover:text-cyan-400 transition-colors">خدماتنا</a>
                <a href="#about" className="block text-slate-400 hover:text-cyan-400 transition-colors">من نحن</a>
                <a href="#contact" className="block text-slate-400 hover:text-cyan-400 transition-colors">تواصل معنا</a>
              </nav>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">تواصل معنا</h4>
              <a href="tel:+971507245242" className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors mb-2">
                <Phone className="w-5 h-5" />
                <span className="font-medium" dir="ltr">+971 50 724 5242</span>
              </a>
              <p className="text-slate-400">متاحون 24/7</p>
            </div>
          </div>
          <div className="border-t border-slate-700/50 pt-8 text-center">
            <p className="text-slate-500 text-sm">© 2024 ريكفري ونش سطحة أبوظبي. جميع الحقوق محفوظة</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
