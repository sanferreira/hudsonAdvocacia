import { useState, useEffect, useRef } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link, useLocation } from 'react-router-dom';
import { clsx } from 'clsx'; 

// Os itens de navegação genéricos continuam adequados para o escritório
const navItems = [
  { name: 'Início', href: '/' },
  { name: 'Sobre', href: '/sobre' },
  { name: 'Áreas de Atuação', href: '/areas-de-atuacao' },
  { name: 'Notícias', href: '/noticias' },
  { name: 'Contato', href: '/contato' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // Efeito para fechar menu em clique externo, tecla 'Esc' e travar scroll
  useEffect(() => {
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        const menuButton = document.querySelector('[aria-label="Abrir menu"]');
        if (menuButton && !menuButton.contains(event.target as Node)) {
          setIsMenuOpen(false);
        }
      }
    };

    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', handleEscapeKey);
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
      document.removeEventListener('keydown', handleEscapeKey);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen]);

  // Fecha o menu ao navegar para uma nova página
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);


  return (
    <>
      {/* Top Contact Bar - LEMBRE-SE DE ATUALIZAR OS DADOS ABAIXO */}
      <div className="bg-primary text-primary-foreground py-2 px-4">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4 md:space-x-6">
            <a href="tel:+5500000000000" className="flex items-center space-x-2 hover:text-accent transition-colors">
              <Phone size={14} />
              <span>(00) 00000-0000</span>
            </a>
            <a href="mailto:contato@hudsontrajano.adv.br" className="flex items-center space-x-2 hover:text-accent transition-colors">
              <Mail size={14} />
              <span className="hidden sm:inline">contato@hudsontrajano.adv.br</span>
            </a>
          </div>
          <div className="hidden md:block">
            <span>Atendimento: Seg a Sex, 8h às 18h</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header ref={mobileMenuRef} className="bg-background border-b border-border shadow-elegant sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2" aria-label="Página inicial de Hudson Trajano Advocacia">
              <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-xl">HT</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-primary">Hudson Trajano</h1>
                <p className="text-sm text-muted-foreground">Direito das Famílias e Sucessões</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center  space-x-8">
              {navItems.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={clsx(
                      'text-foreground hover:text-accent transition-colors  font-medium relative group',
                      { 'text-primary': isActive }
                    )}
                  >
                    {item.name}
                    <span className={clsx(
                      'absolute -bottom-1 left-0 h-0.5 bg-accent transition-all duration-300',
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    )}></span>
                  </Link>
                );
              })}
            </nav>

            {/* CTA Button and Mobile Menu */}
            <div className="flex items-center space-x-4">
              <Button variant="default" className="hidden md:flex btn-accent" asChild>
                <Link to="/contato">Agende uma Consulta</Link>
              </Button>
              
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 text-foreground hover:text-primary transition-colors"
                aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav id="mobile-menu" className="lg:hidden border-t border-border py-4 animate-fade-up">
              <div className="flex flex-col space-y-2">
                {navItems.map((item) => {
                   const isActive = location.pathname === item.href;
                   return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={clsx(
                        'block py-3 px-2 rounded-md text-foreground hover:bg-muted transition-colors font-medium',
                        { 'text-primary bg-muted': isActive }
                      )}
                    >
                      {item.name}
                    </Link>
                   );
                })}
              </div>
              <Button variant="default" className="w-full mt-4 btn-accent" asChild>
                <Link to="/contato">Agende uma Consulta</Link>
              </Button>
            </nav>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;