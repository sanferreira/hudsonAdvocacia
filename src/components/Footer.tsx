import { Scale, MapPin, Phone, Mail, Facebook, Instagram, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Início', href: '/' },
    { name: 'Sobre Nós', href: '/sobre' },
    { name: 'Áreas de Atuação', href: '/areas-de-atuacao' },
    { name: 'Publicações', href: '/noticias' },
    { name: 'Fale Conosco', href: 'contato' }
  ];

  // Áreas de atuação baseadas nos documentos fornecidos
  const practiceAreas = [
    { name: 'Divórcio Consensual e Litigioso', href: '/areas-de-atuacao' },
    { name: 'Guarda de Menores', href: '/areas-de-atuacao' },
    { name: 'Pensão Alimentícia', href: '/areas-de-atuacao' },
    { name: 'Inventário e Planejamento Sucessório', href: '/areas-de-atuacao' },
    { name: 'Assessoria para FIV', href: '/areas-de-atuacao' },
  ];

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Facebook, href: '#', label: 'Facebook' },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="border-t-4 border-accent"></div>
      
      {/* Conteúdo Principal do Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Logo e Descrição */}
          <div className="md:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center flex-shrink-0">
                <Scale className="text-accent-foreground" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Hudson Trajano</h3>
                <p className="text-sm text-white/80 -mt-1">Advocacia</p>
              </div>
            </div>
            
            <p className="text-primary-foreground/70 mb-6 leading-relaxed text-sm">
              Com uma advocacia jovem e moderna, aliada à sensibilidade e atenção humanizada, construímos soluções seguras e éticas para famílias e patrimônios. 
            </p>

            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white/80 hover:bg-accent hover:text-white transition-all duration-300"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Navegação</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-primary-foreground/70 hover:text-accent transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Áreas de Atuação */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Nossa Especialidade</h4>
            <ul className="space-y-3">
              {practiceAreas.map((area, index) => (
                <li key={index}>
                  <a href={area.href} className="text-primary-foreground/70 hover:text-accent transition-colors">
                    {area.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Fale Conosco</h4>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-accent mt-1 flex-shrink-0" />
                <p className="text-primary-foreground/70">Av. Paulista, 1000<br/>São Paulo - SP</p>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={18} className="text-accent mt-1 flex-shrink-0" />
                <a href="tel:+5511999999999" className="text-primary-foreground/70 hover:text-accent transition-colors">(11) 99999-9999</a>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={18} className="text-accent mt-1 flex-shrink-0" />
                 <a href="mailto:contato@hudsontrajano.adv.br" className="text-primary-foreground/70 hover:text-accent transition-colors break-all">contato@hudsontrajano.adv.br</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Barra Inferior */}
      <div className="bg-black/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
            <p className="text-sm text-primary-foreground/60 mb-2 md:mb-0">
              © {currentYear} Hudson Trajano Advocacia. Todos os direitos reservados.
            </p>
            <div className="flex space-x-4 text-sm text-primary-foreground/60">
              <a href="#" className="hover:text-accent transition-colors">Política de Privacidade</a>
              <a href="#" className="hover:text-accent transition-colors">Termos de Uso</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;