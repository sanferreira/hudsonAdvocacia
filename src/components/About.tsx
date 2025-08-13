import { Button } from '@/components/ui/button';
import { CheckCircle, Scale, Shield, Heart } from 'lucide-react';
import aboutPhoto from '@/assets/about-photo.jpg';

const About = () => {
  const values = [
    {
      icon: Scale,
      title: 'Ética Profissional',
      description: 'Comprometimento absoluto com a ética e transparência em todas as relações.'
    },
    {
      icon: Shield,
      title: 'Excelência Técnica',
      description: 'Conhecimento jurídico sólido e atualização constante nas mudanças da legislação.'
    },
    {
      icon: Heart,
      title: 'Dedicação Total',
      description: 'Cada caso é tratado com máxima dedicação e atenção personalizada.'
    }
  ];

  const achievements = [
    'Especialista em Direito Civil e Empresarial',
    'Membro da OAB/SP desde 2008',
    'Pós-graduação em Direito Processual Civil',
    'Mais de 15 anos de experiência jurídica'
  ];

  return (
    <section id="sobre" className="section-padding bg-gradient-elegant">
      <div className="container mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Sobre o Escritório
          </h2>
          <p className="text-xl text-elegant max-w-2xl mx-auto">
            Tradição, experiência e inovação a serviço da justiça e dos direitos dos nossos clientes.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Image and Stats */}
          <div className="space-y-8">
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl shadow-elegant">
                <img 
                  src={aboutPhoto} 
                  alt="Dra. Ana Desouza - Advogada especialista"
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
              </div>
              
              {/* Floating Card */}
              <div className="absolute -bottom-6 -right-6 bg-card p-6 rounded-xl shadow-hover border border-border">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-1">15+</div>
                  <div className="text-sm text-muted-foreground">Anos de</div>
                  <div className="text-sm text-muted-foreground">Experiência</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold text-primary mb-6">
                Dra. Ana Desouza
              </h3>
              <p className="text-elegant text-lg leading-relaxed mb-6">
                Formada pela renomada Faculdade de Direito da Universidade de São Paulo, 
                a Dra. Ana Desouza construiu uma carreira sólida baseada na excelência 
                técnica e no comprometimento com a justiça.
              </p>
              <p className="text-elegant text-lg leading-relaxed mb-8">
                Com mais de 15 anos de experiência, especializou-se em Direito Civil, 
                Empresarial e Trabalhista, sempre priorizando soluções eficazes e 
                estratégicas para seus clientes.
              </p>

              {/* Achievements */}
              <div className="space-y-3 mb-8">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="text-accent flex-shrink-0" size={20} />
                    <span className="text-foreground">{achievement}</span>
                  </div>
                ))}
              </div>

              <Button size="lg" className="btn-primary">
                Conheça Nossa Trajetória
              </Button>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center text-primary mb-12">
            Nossos Valores
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="card-elegant p-8 text-center animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="w-16 h-16 bg-gradient-accent rounded-xl flex items-center justify-center mx-auto mb-6">
                  <value.icon className="text-accent-foreground" size={32} />
                </div>
                <h4 className="text-xl font-semibold text-primary mb-4">{value.title}</h4>
                <p className="text-elegant">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;