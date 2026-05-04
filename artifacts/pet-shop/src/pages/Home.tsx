import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  PawPrint, 
  Menu, 
  X, 
  Scissors, 
  Store, 
  Truck, 
  Pill, 
  CreditCard, 
  Zap,
  Heart,
  MapPin,
  Star,
  Trophy,
  Smartphone,
  Phone,
  Clock,
  MessageCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    document.querySelectorAll("section[id]").forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLinks = [
    { name: "Início", id: "inicio" },
    { name: "Serviços", id: "servicos" },
    { name: "Sobre Nós", id: "sobre" },
    { name: "Contato", id: "contato" },
  ];

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans text-foreground">
      {/* HEADER / NAVBAR */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-border shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => scrollTo("inicio")}
            data-testid="logo-link"
          >
            <PawPrint className="w-8 h-8 text-primary" />
            <span className="font-bold text-xl tracking-tight text-foreground">Mania de Patas</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  activeSection === link.id ? "text-primary border-b-2 border-primary" : "text-muted-foreground"
                }`}
                data-testid={`nav-link-${link.id}`}
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-foreground p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="mobile-menu-toggle"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-b border-border overflow-hidden"
          >
            <div className="flex flex-col py-4 px-4 gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`text-left text-base font-medium p-2 rounded-md ${
                    activeSection === link.id ? "bg-primary/10 text-primary" : "text-foreground"
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </header>

      {/* HERO SECTION */}
      <section 
        id="inicio" 
        className="relative pt-24 pb-32 md:pt-32 md:pb-40 overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #FF6B2B 0%, #1A1A2E 100%)"
        }}
      >
        {/* Decorative background paws */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <PawPrint className="absolute text-white/5 w-24 h-24 -rotate-12 top-10 left-10" />
          <PawPrint className="absolute text-white/5 w-32 h-32 rotate-45 top-40 right-20" />
          <PawPrint className="absolute text-white/5 w-16 h-16 rotate-12 bottom-20 left-1/3" />
          <PawPrint className="absolute text-white/5 w-40 h-40 -rotate-45 bottom-10 right-10" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Seu Pet Merece o <span className="text-primary-foreground">Melhor Cuidado</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              Banho, tosa, produtos e muito amor em Manaus, AM
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-primary hover:bg-gray-100 font-semibold h-14 px-8 text-base shadow-lg"
                onClick={() => window.open('https://wa.me/55', '_blank')}
                data-testid="hero-whatsapp-btn"
              >
                Agendar pelo WhatsApp
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white/10 hover:text-white font-semibold h-14 px-8 text-base bg-transparent"
                onClick={() => scrollTo('servicos')}
                data-testid="hero-services-btn"
              >
                Ver Serviços
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="servicos" className="py-20 md:py-32 bg-background">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Nossos Serviços</h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { icon: Scissors, title: "Banho & Tosa", desc: "Cuidado completo para deixar seu pet cheiroso e bonito" },
              { icon: Store, title: "Retirada na Loja", desc: "Venha nos visitar e leve o melhor para o seu pet" },
              { icon: Truck, title: "Delivery", desc: "Entregamos produtos na sua casa em Manaus" },
              { icon: Pill, title: "Medicamentos Pet", desc: "Disponibilizamos medicamentos para o bem-estar do seu animal" },
              { icon: CreditCard, title: "Diversas Formas de Pagamento", desc: "Cartão de crédito, débito e pagamentos por NFC" },
              { icon: Zap, title: "Visita Rápida", desc: "Atendimento ágil para quem tem pressa" },
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                variants={fadeIn}
                className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                data-testid={`service-card-${idx}`}
              >
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="sobre" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full lg:w-1/2 space-y-8"
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Sobre a Mania de Patas</h2>
                <div className="w-20 h-1 bg-primary rounded-full mb-8"></div>
              </div>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                Somos uma petshop localizada em Manaus, Amazonas, dedicada a oferecer os melhores produtos e serviços para o seu animal de estimação. Com atendimento carinhoso e profissional, cuidamos do seu pet como se fosse nosso. Aqui você encontra tudo que seu bichinho precisa, desde produtos alimentares até medicamentos e serviços de higiene.
              </p>

              <div className="space-y-4 pt-4">
                {[
                  { icon: Heart, text: "Atendimento Humanizado" },
                  { icon: MapPin, text: "Manaus, AM" },
                  { icon: PawPrint, text: "Produtos de Qualidade" },
                ].map((badge, idx) => (
                  <div key={idx} className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <div className="bg-white p-2 rounded-full shadow-sm text-primary">
                      <badge.icon className="w-5 h-5" />
                    </div>
                    <span className="font-semibold text-foreground">{badge.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full lg:w-1/2"
            >
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative flex items-center justify-center bg-gradient-to-br from-primary/80 to-primary/20 p-8 border-4 border-white">
                <div className="text-center">
                  <PawPrint className="w-32 h-32 text-white/90 mx-auto mb-6" />
                  <h3 className="text-3xl font-bold text-white tracking-tight">Mania de Patas</h3>
                </div>
                {/* Decorative elements */}
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent)]"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US SECTION */}
      <section className="py-20 md:py-32 bg-[#F8F8F8]">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Por que escolher a Mania de Patas?</h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { icon: Star, title: "Equipe Especializada", desc: "Profissionais apaixonados por animais" },
              { icon: Trophy, title: "Produtos de Qualidade", desc: "Só o melhor para a saúde e felicidade do seu pet" },
              { icon: Smartphone, title: "Fácil de Contatar", desc: "Fale conosco pelo WhatsApp a qualquer momento" },
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                variants={fadeIn}
                className="bg-white p-8 rounded-2xl shadow-sm text-center"
              >
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-md shadow-primary/20">
                  <feature.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contato" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Fale Conosco</h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="space-y-6"
            >
              {[
                { 
                  icon: MapPin, 
                  title: "Localização", 
                  desc: "Manaus, Amazonas, Brasil",
                  action: null 
                },
                { 
                  icon: Phone, 
                  title: "WhatsApp", 
                  desc: "Clique para conversar",
                  action: "https://wa.me/55",
                  isLink: true
                },
                { 
                  icon: Clock, 
                  title: "Horário", 
                  desc: "Segunda a Sábado — Entre em contato para confirmar horários",
                  action: null 
                },
              ].map((contact, idx) => {
                const CardContent = (
                  <>
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                      <contact.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-1">{contact.title}</h3>
                      <p className={`text-muted-foreground ${contact.isLink ? 'text-primary font-medium group-hover:underline' : ''}`}>
                        {contact.desc}
                      </p>
                    </div>
                  </>
                );

                return contact.isLink ? (
                  <motion.a 
                    key={idx}
                    href={contact.action as string}
                    target="_blank"
                    rel="noopener noreferrer"
                    variants={fadeIn}
                    className="flex items-start gap-6 p-6 rounded-2xl border border-border bg-card shadow-sm hover:shadow-md transition-shadow group cursor-pointer"
                  >
                    {CardContent}
                  </motion.a>
                ) : (
                  <motion.div 
                    key={idx}
                    variants={fadeIn}
                    className="flex items-start gap-6 p-6 rounded-2xl border border-border bg-card shadow-sm"
                  >
                    {CardContent}
                  </motion.div>
                );
              })}
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="h-[400px] rounded-3xl overflow-hidden bg-gray-100 border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-center p-8 relative"
            >
              <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-50"></div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 z-10 flex flex-col items-center max-w-sm">
                <MapPin className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">Nos encontre no Google Maps</h3>
                <p className="text-muted-foreground text-sm">Mapa interativo estará disponível em breve</p>
                <Button variant="outline" className="mt-6 w-full text-primary border-primary hover:bg-primary/5">
                  Abrir no Maps
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#1A1A2E] text-white pt-16 pb-8 border-t-4 border-primary relative overflow-hidden">
        {/* Decorative paws */}
        <div className="absolute top-0 right-0 w-64 h-64 pointer-events-none opacity-5">
          <PawPrint className="w-full h-full text-white rotate-12" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <PawPrint className="w-8 h-8 text-primary" />
                <span className="font-bold text-2xl tracking-tight">Mania de Patas</span>
              </div>
              <p className="text-gray-400 max-w-xs">
                Cuidando do seu pet com amor, carinho e profissionalismo em Manaus.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6 text-white">Links Rápidos</h4>
              <ul className="space-y-4">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <button 
                      onClick={() => scrollTo(link.id)}
                      className="text-gray-400 hover:text-primary transition-colors text-left"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6 text-white">Contato</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>Manaus, Amazonas, Brasil</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <a href="https://wa.me/55" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                    Fale via WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© 2026 Mania de Patas — Manaus, AM. Todos os direitos reservados.</p>
            <div className="flex gap-4">
              <PawPrint className="w-4 h-4 text-gray-700" />
              <PawPrint className="w-4 h-4 text-gray-700" />
              <PawPrint className="w-4 h-4 text-gray-700" />
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a 
        href="https://wa.me/55" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:bg-[#20bd5a] transition-colors flex items-center justify-center animate-pulse-ring group"
        data-testid="whatsapp-float-button"
        aria-label="Fale conosco no WhatsApp"
      >
        <MessageCircle className="w-8 h-8" />
        
        {/* Tooltip */}
        <span className="absolute right-full mr-4 bg-gray-900 text-white text-sm font-medium py-2 px-4 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity shadow-lg">
          Fale conosco no WhatsApp
          {/* Arrow */}
          <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-0 h-0 border-y-[6px] border-y-transparent border-l-[6px] border-l-gray-900"></span>
        </span>
      </a>
    </div>
  );
}
