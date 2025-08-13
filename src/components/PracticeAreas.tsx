import { Button } from '@/components/ui/button';
import { 
  Building2, 
  Users, 
  FileText, 
  Home, 
  Briefcase, 
  Heart,
  ChevronRight,
  ArrowRight
} from 'lucide-react';

const PracticeAreas = () => {
  const areas = [
    {
      icon: Building2,
      title: 'Direito Empresarial',
      description: 'Assessoria completa para empresas, contratos comerciais, fusões e aquisições.',
      services: ['Constituição de empresas', 'Contratos comerciais', 'Compliance empresarial', 'Recuperação judicial']
    },
    {
      icon: Users,
      title: 'Direito Trabalhista',
      description: 'Defesa dos direitos trabalhistas de empregados e orientação para empregadores.',
      services: ['Rescisões contratuais', 'Ações trabalhistas', 'Consultoria empresarial', 'Negociações coletivas']
    },
    {
      icon: FileText,
      title: 'Direito Civil',
      description: 'Soluções em questões civis, contratos, responsabilidade civil e indenizações.',
      services: ['Contratos em geral', 'Responsabilidade civil', 'Direitos do consumidor', 'Danos morais']
    },
    {
      icon: Home,
      title: 'Direito Imobiliário',
      description: 'Assessoria em transações imobiliárias, financiamentos e regularizações.',
      services: ['Compra e venda', 'Financiamentos', 'Regularização fundiária', 'Locações']
    },
    {
      icon: Briefcase,
      title: 'Direito Previdenciário',
      description: 'Auxílio na obtenção de benefícios previdenciários e aposentadorias.',
      services: ['Aposentadorias', 'Auxílio-doença', 'Revisão de benefícios', 'Planejamento previdenciário']
    },
    {
      icon: Heart,
      title: 'Direito de Família',
      description: 'Orientação em questões familiares, divórcios, pensões e guarda.',
      services: ['Divórcio consensual', 'Pensão alimentícia', 'Guarda de menores', 'União estável']
    }
  ];

  return (
    <section id="areas" className="section-padding bg-background">
      <div className="container mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Áreas de Atuação
          </h2>
          <p className="text-xl text-elegant max-w-3xl mx-auto">
            Oferecemos serviços jurídicos especializados e personalizados para atender às 
            necessidades específicas de cada cliente com excelência e dedicação.
          </p>
        </div>

        {/* Areas Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {areas.map((area, index) => (
            <div 
              key={index} 
              className="card-elegant p-8 group cursor-pointer animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-accent rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <area.icon className="text-accent-foreground" size={32} />
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-primary mb-4 group-hover:text-accent transition-colors">
                {area.title}
              </h3>

              {/* Description */}
              <p className="text-elegant mb-6 leading-relaxed">
                {area.description}
              </p>

              {/* Services List */}
              <ul className="space-y-2 mb-6">
                {area.services.map((service, serviceIndex) => (
                  <li key={serviceIndex} className="flex items-center text-sm text-muted-foreground">
                    <ChevronRight size={16} className="text-accent mr-2 flex-shrink-0" />
                    {service}
                  </li>
                ))}
              </ul>

              {/* Learn More */}
              <div className="flex items-center text-accent group-hover:text-primary transition-colors text-sm font-medium">
                Saiba mais
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-hero rounded-2xl p-12 text-center text-primary-foreground">
          <h3 className="text-3xl font-bold mb-4">
            Não encontrou sua área de interesse?
          </h3>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Entre em contato conosco. Temos experiência em diversas outras áreas 
            do direito e estamos prontos para ajudá-lo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="btn-accent">
              Fale Conosco
            </Button>
            <Button size="lg" variant="outline" className="btn-outline text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary">
              Agende uma Consulta
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;