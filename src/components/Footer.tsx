import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Youtube
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Áreas de Atuação', href: '#areas' },
    { name: 'Notícias', href: '#noticias' },
    { name: 'Contato', href: '#contato' }
  ];

  const practiceAreas = [
    'Direito Empresarial',
    'Direito Trabalhista',
    'Direito Civil',
    'Direito Imobiliário',
    'Direito Previdenciário',
    'Direito de Família'
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Youtube, href: '#', label: 'YouTube' }
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Logo and Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-xl">AD</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Advocacia Desouza</h3>
                <p className="text-sm opacity-80">Excelência em Direito</p>
              </div>
            </div>
            
            <p className="text-primary-foreground/80 mb-6 leading-relaxed">
              Mais de 15 anos de experiência oferecendo soluções jurídicas 
              inovadoras e personalizadas para nossos clientes.
            </p>

            {/* Social Media */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-primary-light rounded-lg flex items-center justify-center hover:bg-accent transition-colors"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Links Rápidos</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-primary-foreground/80 hover:text-accent transition-colors flex items-center group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">
                      {link.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Áreas de Atuação</h4>
            <ul className="space-y-3">
              {practiceAreas.map((area, index) => (
                <li key={index}>
                  <a 
                    href="#areas"
                    className="text-primary-foreground/80 hover:text-accent transition-colors text-sm flex items-center group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">
                      {area}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contato</h4>
            <div className="space-y-4">
              
              <div className="flex items-start space-x-3">
                <MapPin size={20} className="text-accent mt-1 flex-shrink-0" />
                <div className="text-sm text-primary-foreground/80">
                  <p>Av. Paulista, 1000</p>
                  <p>Conjunto 45</p>
                  <p>São Paulo - SP</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone size={20} className="text-accent flex-shrink-0" />
                <div className="text-sm text-primary-foreground/80">
                  <p>(11) 99999-9999</p>
                  <p>(11) 3333-4444</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Mail size={20} className="text-accent flex-shrink-0" />
                <a 
                  href="mailto:contato@escritorio.adv.br"
                  className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  contato@escritorio.adv.br
                </a>
              </div>

              <div className="flex items-start space-x-3">
                <Clock size={20} className="text-accent mt-1 flex-shrink-0" />
                <div className="text-sm text-primary-foreground/80">
                  <p>Segunda a Sexta: 8h às 18h</p>
                  <p>Sábado: 8h às 12h</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-light/20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            
            <div className="text-sm text-primary-foreground/60">
              © {currentYear} Advocacia Desouza. Todos os direitos reservados.
            </div>

            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm text-primary-foreground/60">
              <a href="#" className="hover:text-accent transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                Termos de Uso
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                Aviso Legal
              </a>
            </div>
          </div>

          {/* Legal Notice */}
          <div className="mt-4 pt-4 border-t border-primary-light/10">
            <p className="text-xs text-primary-foreground/50 text-center leading-relaxed">
              OAB/SP n° 123.456 - Dra. Ana Desouza | Este site tem caráter exclusivamente informativo. 
              As informações aqui contidas não constituem consultoria jurídica e não dispensam a análise 
              específica de cada caso por profissional habilitado.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;