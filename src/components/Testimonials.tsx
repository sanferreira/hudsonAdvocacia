import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Maria Silva',
      role: 'Empresária',
      company: 'Silva & Cia Ltda',
      content: 'A Dra. Ana foi fundamental para resolver questões trabalhistas complexas em nossa empresa. Profissionalismo e dedicação exemplares.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108755-2616b9ec22e3?w=100&h=100&fit=crop&crop=face'
    },
    {
      id: 2,
      name: 'João Santos',
      role: 'Diretor Comercial',
      company: 'Tech Solutions',
      content: 'Excelente atendimento em direito empresarial. A orientação jurídica foi precisa e nos ajudou a evitar problemas futuros.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
    },
    {
      id: 3,
      name: 'Ana Costa',
      role: 'Funcionária Pública',
      company: 'Governo do Estado',
      content: 'Consegui minha aposentadoria graças ao trabalho competente da equipe. Recomendo para questões previdenciárias.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
    },
    {
      id: 4,
      name: 'Carlos Oliveira',
      role: 'Proprietário',
      company: 'Imóveis Premium',
      content: 'Processo de inventário conduzido com total transparência e agilidade. Superaram minhas expectativas.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={i < rating ? 'text-accent fill-current' : 'text-muted-foreground'}
      />
    ));
  };

  return (
    <section className="bg-primary text-primary-foreground ">
      <div className="border-t-4 border-accent"></div>
      <div className="container mx-auto py-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-accent mb-4">
            O Que Nossos Clientes Dizem
          </h2>
          <p className="text-xl text-white max-w-2xl mx-auto">
            A confiança dos nossos clientes é nossa maior conquista. 
            Veja alguns depoimentos sobre nosso trabalho.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.id} 
              className="card-elegant p-6 text-center animate-scale-in relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 opacity-10">
                <Quote size={24} className="text-accent" />
              </div>

              {/* Client Photo */}
              <div className="mb-4">
                <img 
                  src={testimonial.image} 
                  alt={`Foto de ${testimonial.name}`}
                  className="w-16 h-16 rounded-full mx-auto object-cover border-2 border-accent/20"
                />
              </div>

              {/* Rating */}
              <div className="flex justify-center space-x-1 mb-4">
                {renderStars(testimonial.rating)}
              </div>

              {/* Content */}
              <p className="text-elegant mb-4 italic text-sm leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Client Info */}
              <div>
                <h4 className="font-semibold text-accent">{testimonial.name}</h4>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                <p className="text-xs text-muted-foreground">{testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">500+</div>
            <div className="text-sm text-white">Clientes Atendidos</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">95%</div>
            <div className="text-sm text-white">Taxa de Sucesso</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">15+</div>
            <div className="text-sm text-white">Anos de Experiência</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">24h</div>
            <div className="text-sm text-white">Tempo de Resposta</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;