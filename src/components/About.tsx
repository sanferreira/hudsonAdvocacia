import { Button } from '@/components/ui/button';
import { CheckCircle, Scale, Shield, Heart, ArrowRight } from 'lucide-react';
import aboutPhoto from '@/assets/Foto 7.jpg'; // Certifique-se que o caminho da imagem está correto

const About = () => {
  const values = [
    {
      icon: <Scale className="w-8 h-8 text-accent" />,
      title: 'Ética e Transparência',
      description: 'Compromisso absoluto com a ética em todas as relações, construindo soluções seguras e transparentes.'
    },
    {
      icon: <Shield className="w-8 h-8 text-accent" />,
      title: 'Excelência Técnica',
      description: 'Conhecimento jurídico sólido e atualização constante para oferecer estratégias jurídicas eficazes.'
    },
    {
      icon: <Heart className="w-8 h-8 text-accent" />,
      title: 'Atendimento Humanizado',
      description: 'Cada caso é tratado com máxima dedicação, sensibilidade e atenção personalizada.'
    }
  ];

  const achievements = [
    'Especialista em Direito das Famílias e Sucessões',
    'Atuação em divórcios, guarda de filhos e inventários',
    'Experiência em planejamento sucessório e questões patrimoniais',
    'Suporte jurídico a casais homoafetivos em processos de parentalidade (FIV)'
  ];

  return (
    <section id="sobre" className="section-padding bg-white overflow-hidden">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-x-12 gap-y-16 items-center">

          {/* Coluna da Imagem (Esquerda) */}
          <div className="relative order-last lg:order-first animate-fade-up">
            <div className="relative rounded-2xl shadow-2xl aspect-[4/5] overflow-hidden">
              <img
                src={aboutPhoto}
                alt="Dr. Hudson Trajano"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>

            {/* Card Flutuante de Experiência */}
            <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-black/5 flex flex-col items-center justify-center text-center">
                <div className="text-5xl font-bold text-primary mb-1">15+</div>
                <div className="text-sm font-medium text-muted-foreground leading-tight">Anos de Experiência</div>
            </div>
          </div>

          {/* Coluna de Conteúdo (Direita) */}
          <div className="animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-2">
              Dr. Hudson Trajano
            </h2>
            <h3 className="text-xl font-semibold text-accent mb-6">
              Especialista em Direito das Famílias e Sucessões
            </h3>
            
            <p className="text-primary/80 leading-relaxed mb-6">
              O escritório, liderado pelo Dr. Hudson Trajano, destaca-se pela competência e compromisso em oferecer soluções jurídicas personalizadas. Com uma advocacia moderna, aliada à sensibilidade e ao respeito, consolidamo-nos como um espaço acolhedor para as mais variadas demandas familiares e patrimoniais.
            </p>

            {/* Lista de Foco de Atuação */}
            <div className="space-y-3 mb-8">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="text-accent flex-shrink-0" size={20} />
                  <span className="text-primary/90">{achievement}</span>
                </div>
              ))}
            </div>
            
             <p className="text-primary/80 leading-relaxed mb-8 bg-gray-50/80 p-4 rounded-lg border-l-4 border-accent">
               Nossa atuação é enriquecida pela vivência pessoal em processos de parentalidade por fertilização in vitro (FIV), o que nos permite compreender profundamente as expectativas e desafios dos nossos clientes nesse caminho.
            </p>

            {/* Seção de Valores Integrada */}
            <div className="space-y-6 mb-8">
              {values.map((value, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0">{value.icon}</div>
                  <div>
                    <h4 className="font-bold text-primary text-lg">{value.title}</h4>
                    <p className="text-primary/80 text-sm">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button size="lg" className="btn-accent">
              Conheça Nossa Trajetória
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;