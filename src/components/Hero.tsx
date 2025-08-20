import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronRight, Award, Users, Clock } from 'lucide-react';

// Importe as imagens
import heroImage1 from '@/assets/hero-lawyer-2.jpg';
import heroImage2 from '@/assets/hero-lawyer-3.jpg';
import heroImage3 from '@/assets/hero-lawyer-2.jpg';

// Estrutura de dados para os slides (imagem e texto)
const slides = [
 {
        image: heroImage1,
        title: {
          line1: 'Advocacia com',
          line2: 'Excelência e Ética',
        },
        subtitle: 'Defendemos seus direitos com dedicação, experiência e compromisso com a justiça. Mais de 15 anos de experiência em diversas áreas do direito.',
        stats: [
          { icon: <Award className="text-accent" size={24} />, value: 'Especialista', label: 'Famílias e Sucessões' },
          { icon: <Users className="text-accent" size={24} />, value: '+500', label: 'Famílias Atendidas' },
          { icon: <Clock className="text-accent" size={24} />, value: 'Atuação', label: 'Ética e Humanizada' },
        ],
      },
      {
        image: heroImage2,
        title: {
          line1: 'Soluções Jurídicas',
          line2: 'Inovadoras e Eficazes',
        },
        subtitle: 'Nossa equipe está pronta para encontrar a melhor estratégia para o seu caso, com foco em resultados rápidos e justos.',
        stats: [
            { icon: <Award className="text-accent" size={24} />, value: '98%', label: 'Casos de Sucesso' },
            { icon: <Users className="text-accent" size={24} />, value: 'Consultoria', label: 'Ágil e Personalizada' },
            { icon: <Clock className="text-accent" size={24} />, value: 'Foco', label: 'No Cliente' },
        ],
      },
      {
        image: heroImage3,
        title: {
          line1: 'Protegendo Seus Direitos',
          line2: 'Com Garra e Determinação',
        },
        subtitle: 'Lutamos incansavelmente para garantir que seus interesses sejam preservados em todas as instâncias.',
        stats: [
            { icon: <Award className="text-accent" size={24} />, value: 'Transparência', label: 'Total no Processo' },
            { icon: <Users className="text-accent" size={24} />, value: 'Disponibilidade', label: '24/7 para Clientes' },
            { icon: <Clock className="text-accent" size={24} />, value: 'Compromisso', label: 'Com a Justiça' },
        ],
      },
];

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Função para avançar o slide
  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };

  // Função para voltar o slide
  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    // A transição automática continua
    const interval = setInterval(nextSlide, 10000);
    // Limpa o intervalo quando o componente é desmontado ou o slide muda
    return () => clearInterval(interval);
  }, [currentIndex]); // Reinicia o timer a cada mudança de slide

  const currentSlide = slides[currentIndex];

  return (
    <section id="inicio" className="relative min-h-[650px] flex items-center">
      {/* Imagens do Carrossel */}
     {slides.map((slide, index) => (
        <div
          key={index}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000"
          style={{
            backgroundImage: `url(${slide.image})`,
            opacity: index === currentIndex ? 1 : 0,
          }}
        />
      ))}

      {/* Overlay */}
      <div className="hero-overlay" />

      {/* Conteúdo */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-4xl">
          {/* Container para o texto com transição */}
          <div className="transition-opacity duration-700" style={{ opacity: 1 }}>
            {/* Título Principal */}
            <h1 className="text-4xl md:text-6xl lg:text-5xl font-bold text-primary-foreground mb-6 animate-fade-up">
              {currentSlide.title.line1}
              <span className="text-gradient block">{currentSlide.title.line2}</span>
            </h1>

            {/* Subtítulo */}
            <p className="text-xl md:text-xl text-primary-foreground/90 mb-8 max-w-2xl leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
              {currentSlide.subtitle}
            </p>
          </div>

          {/* Botões CTA */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <Button size="lg" className="btn-accent text-sm px-8 py-4">
              Consultoria Gratuita
              <ChevronRight className="ml-2" size={20} />
            </Button>
          </div>

          {/* Estatísticas */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 animate-fade-up" style={{ animationDelay: '0.6s' }}>
            {currentSlide.stats.map((stat, index) => (
              <div key={index} className="flex items-center space-x-3 text-primary-foreground">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                  {stat.icon}
                </div>
                <div>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-sm opacity-90">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Indicador de Rolagem */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-1 h-16 bg-accent/50 rounded-full relative">
          <div className="w-1 h-4 bg-accent rounded-full absolute top-0 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;