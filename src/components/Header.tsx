import { useState } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Início', href: '/' },
    { name: 'Sobre', href: '/sobre' },
    { name: 'Áreas de Atuação', href: '/areas-de-atuacao' },
    { name: 'Notícias', href: '/noticias' },
    { name: 'Contato', href: '/contato' },
  ];

  return (
    <>
      {/* Top Contact Bar */}
      <div className="bg-primary text-primary-foreground py-2 px-4">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-6">
            <a href="tel:+5511999999999" className="flex items-center space-x-2 hover:text-accent transition-colors">
              <Phone size={14} />
              <span>(11) 99999-9999</span>
            </a>
            <a href="mailto:contato@escritorio.adv.br" className="flex items-center space-x-2 hover:text-accent transition-colors">
              <Mail size={14} />
              <span>contato@escritorio.adv.br</span>
            </a>
          </div>
          <div className="hidden md:block">
            <span>Atendimento: Segunda a Sexta, 8h às 18h</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-background border-b border-border shadow-elegant sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-xl">AD</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-primary">Advocacia Desouza</h1>
                <p className="text-sm text-muted-foreground">Excelência em Direito</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`text-foreground hover:text-primary transition-colors font-medium relative group ${
                    location.pathname === item.href ? 'text-primary' : ''
                  }`}
                >
                  {item.name}
                  <span className={`absolute -bottom-1 left-0 h-0.5 bg-accent transition-all duration-300 ${
                    location.pathname === item.href ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
                </Link>
              ))}
            </nav>

            {/* CTA Button and Mobile Menu */}
            <div className="flex items-center space-x-4">
              <Button variant="default" className="hidden md:flex btn-accent" asChild>
                <Link to="/contato">Consultoria Gratuita</Link>
              </Button>
              
              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 text-foreground hover:text-primary transition-colors"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="lg:hidden border-t border-border py-4 animate-fade-up">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block py-3 text-foreground hover:text-primary transition-colors font-medium ${
                    location.pathname === item.href ? 'text-primary' : ''
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Button variant="default" className="w-full mt-4 btn-accent" asChild>
                <Link to="/contato">Consultoria Gratuita</Link>
              </Button>
            </nav>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;