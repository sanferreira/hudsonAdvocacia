import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'; 
import { 
  HeartHandshake, 
  Users, 
  ScrollText,
  HeartCrack,
  Baby,
  HandCoins,
  ArrowRight,
  Scale,
  X 
} from 'lucide-react';

const PracticeAreas = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedArea, setSelectedArea] = useState(null);

  const handleAreaClick = (area) => {
    setSelectedArea(area);
    setModalOpen(true);
  };

  const areasData = [
    {
      icon: HeartCrack,
      title: 'Divórcio Consensual e Litigioso',
      description: 'Atuamos de forma estratégica no fim do casamento, seja de forma amigável ou via processo judicial, cuidando de todos os detalhes.',
      fullContent: {
        title: 'Entendendo o Divórcio: Consensual vs. Litigioso',
        sections: [
          {
            heading: 'Divórcio Consensual',
            text: 'É a modalidade em que o casal está de acordo sobre os termos do rompimento, como divisão de bens e guarda de filhos. O processo é mais rápido, econômico e menos desgastante, podendo ser feito em cartório (extrajudicial) com o auxílio de um advogado.'
          },
          {
            heading: 'Divórcio Litigioso',
            text: 'Ocorre quando não há consenso entre as partes. Questões como partilha, guarda e pensão são decididas pelo Poder Judiciário, tornando o processo mais complexo e demorado. Exige um trabalho jurídico experiente para garantir que seus direitos sejam resguardados.'
          }
        ]
      }
    },
    {
      icon: Baby,
      title: 'Guarda de Menores',
      description: 'Priorizamos o bem-estar da criança em processos de definição de guarda, buscando soluções que promovam a harmonia e a estabilidade familiar.',
      fullContent: {
        title: 'Modalidades de Guarda: Priorizando o Bem-Estar Infantil',
        sections: [
          {
            heading: 'Guarda Compartilhada',
            text: 'É a modalidade padrão pela legislação, onde as responsabilidades e decisões sobre a vida da criança são equilibradas entre ambos os genitores.'
          },
          {
            heading: 'Guarda Unilateral',
            text: 'A responsabilidade é atribuída a apenas um dos genitores, enquanto o outro mantém o dever de supervisionar. Aplica-se quando um dos pais não possui condições de exercer a guarda.'
          },
          {
            heading: 'Guarda Alternada',
            text: 'O tempo de convivência é dividido igualmente, e cada genitor exerce a guarda de forma exclusiva em seu período. É menos comum e exige boa convivência entre os pais.'
          }
        ]
      }
    },
    {
      icon: HandCoins,
      title: 'Pensão Alimentícia',
      description: 'Asseguramos o direito ao sustento, atuando na fixação, revisão e cobrança de valores com base na necessidade e capacidade das partes.',
      fullContent: {
        title: 'Pensão Alimentícia: Garantindo Direitos e Justiça',
        sections: [
          {
            heading: 'Como Funciona?',
            text: 'A pensão visa assegurar o sustento de quem necessita. O valor é estabelecido com base no “binômio necessidade-possibilidade”, ou seja, na necessidade de quem pede e na capacidade financeira de quem paga.'
          },
          {
            heading: 'Nossa Atuação',
            text: 'Oferecemos suporte jurídico completo para a fixação do valor inicial, revisão (caso ocorra mudança na situação financeira) e cobrança de pensão em atraso, garantindo acesso aos valores devidos.'
          }
        ]
      }
    },
    {
      icon: ScrollText,
      title: 'Inventário e Planejamento Sucessório',
      description: 'Conduzimos inventários em cartório ou na justiça e auxiliamos no planejamento para organizar a transferência de patrimônio de forma segura.',
      fullContent: {
        title: 'Organizando o Patrimônio: Inventário e Planejamento',
        sections: [
          {
            heading: 'Inventário Extrajudicial',
            text: 'Realizado em cartório, é rápido e simples, ideal para quando todos os herdeiros estão de acordo e não há menores ou incapazes envolvidos.'
          },
          {
            heading: 'Inventário Judicial',
            text: 'Necessário quando há discordância entre herdeiros ou a presença de menores. O processo é mais detalhado para garantir que todos os direitos sejam respeitados. Nossa equipe atua para minimizar conflitos e proteger o patrimônio.'
          }
        ]
      }
    },
  ];


  return (
    <>
      <section id="areas" className="section-padding bg-gray-50/50">
        <div className="container mx-auto">
          
          <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Nossas <span className="text-gradient">Áreas de Atuação</span>
          </h2>
         <div className="w-28 h-1 bg-accent mb-6"></div>
         
          <p className="text-lg text-primary/80 max-w-3xl">
            Oferecemos uma advocacia que une competência técnica, inovação e um compromisso ético para construir soluções seguras e garantir sua tranquilidade.
          </p>
        </div>
        {/* ... Card de Especialidade ... */}


          {/* Grid com Outras Áreas */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {areasData.map((area, index) => (
              <div 
                key={index} 
                onClick={() => handleAreaClick(area)}
                className="bg-white rounded-xl shadow-lg p-8 group cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border border-black/5"
              >
                <div className="w-16 h-16 bg-gradient-accent rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
                  <area.icon className="text-accent-foreground" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3 group-hover:text-accent transition-colors">
                  {area.title}
                </h3>
                <p className="text-primary/70 mb-6 text-sm leading-relaxed">
                  {area.description}
                </p>
                <div className="flex items-center text-accent group-hover:text-primary transition-colors text-sm font-medium">
                  Saiba mais
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
          <div className="bg-gradient-hero rounded-2xl p-12 text-center text-primary-foreground shadow-lg">
          <h3 className="text-3xl font-bold mb-4">
            Encontre o Acolhimento e a Dedicação que Você Precisa
          </h3>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Seu desafio é nossa prioridade. Entre em contato para encontrar o profissionalismo e a atenção humanizada necessários para transformar seus desafios em realizações.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="btn-accent">
              Fale Conosco
            </Button>
            <Button size="lg" variant="outline" className="btn-outline text-black border-primary-foreground hover:bg-primary-foreground hover:text-primary">
              Agende uma Consulta
            </Button>
          </div>
        </div>

        </div>
      </section>

      {/* Componente Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-2xl bg-white p-8">
          <DialogHeader>
            <DialogTitle className="text-3xl font-bold text-primary flex items-center gap-4 mb-4">
              {selectedArea?.icon && <selectedArea.icon className="h-8 w-8 text-accent" />}
              {selectedArea?.fullContent?.title}
            </DialogTitle>
            <DialogDescription as="div" className="text-base text-primary/80 space-y-6">
              {selectedArea?.fullContent?.sections.map((section, index) => (
                <div key={index}>
                  <h4 className="font-semibold text-primary mb-2">{section.heading}</h4>
                  <p className="leading-relaxed">{section.text}</p>
                </div>
              ))}
            </DialogDescription>
          </DialogHeader>
          
        </DialogContent>
      </Dialog>
    </>
  );
};

export default PracticeAreas;