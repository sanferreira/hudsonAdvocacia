import { Button } from '@/components/ui/button';
import { ChevronRight, Award, Users, Clock } from 'lucide-react';
import heroImage from '@/assets/hero-lawyer.jpg';

const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Overlay */}
      <div className="hero-overlay" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-4xl">
          
          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 animate-fade-up">
            Advocacia com
            <span className="text-gradient block">Excelência e Ética</span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-2xl leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
            Defendemos seus direitos com dedicação, experiência e compromisso com a justiça. 
            Mais de 15 anos de experiência em diversas áreas do direito.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <Button size="lg" className="btn-accent text-lg px-8 py-4">
              Consultoria Gratuita
              <ChevronRight className="ml-2" size={20} />
            </Button>
            <Button size="lg" variant="outline" className="btn-outline text-lg px-8 py-4 text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary">
              Nossas Especialidades
            </Button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 animate-fade-up" style={{ animationDelay: '0.6s' }}>
            <div className="flex items-center space-x-3 text-primary-foreground">
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                <Award className="text-accent" size={24} />
              </div>
              <div>
                <div className="text-2xl font-bold">15+</div>
                <div className="text-sm opacity-90">Anos de Experiência</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 text-primary-foreground">
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                <Users className="text-accent" size={24} />
              </div>
              <div>
                <div className="text-2xl font-bold">500+</div>
                <div className="text-sm opacity-90">Clientes Atendidos</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 text-primary-foreground">
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                <Clock className="text-accent" size={24} />
              </div>
              <div>
                <div className="text-2xl font-bold">24h</div>
                <div className="text-sm opacity-90">Resposta Rápida</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-1 h-16 bg-accent/50 rounded-full relative">
          <div className="w-1 h-4 bg-accent rounded-full absolute top-0 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;