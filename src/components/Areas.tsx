import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { 
  HeartCrack, 
  Baby, 
  HandCoins, 
  ScrollText, 
  Network, 
  HeartHandshake,
  CheckCircle // Importe o ícone de check
} from "lucide-react";
import { Button } from "@/components/ui/button"; // Importe o botão

const Areas = () => {
  const areasDeAtuacao = [
    {
      nome: 'Divórcio Consensual e Litigioso',
      descricao: 'Oferecemos suporte jurídico completo para divórcios, tanto consensuais, onde há acordo entre as partes, tornando o processo mais rápido e menos desgastante, quanto litigiosos, que exigem uma abordagem estratégica na justiça para garantir a partilha de bens, guarda de filhos e pensão.',
      icon: <HeartCrack className="h-6 w-6 text-accent" />,
    },
    {
      nome: 'Guarda de Menores',
      descricao: 'Atuamos na definição e revisão de guarda, sempre priorizando o melhor interesse da criança. Trabalhamos com as modalidades unilateral, compartilhada e alternada, analisando cada dinâmica familiar para encontrar a solução mais harmoniosa e estável.',
      icon: <Baby className="h-6 w-6 text-accent" />,
    },
    {
      nome: 'Pensão Alimentícia',
      descricao: 'Conduzimos processos de fixação, revisão e cobrança de pensão alimentícia, baseando-nos no binômio necessidade-possibilidade para garantir um valor justo. Nossa abordagem busca assegurar o sustento de quem precisa, com eficiência e sensibilidade.',
      icon: <HandCoins className="h-6 w-6 text-accent" />,
    },
    {
      nome: 'Inventário Judicial e Extrajudicial',
      descricao: 'Realizamos o inventário, procedimento para transferir o patrimônio de uma pessoa falecida aos herdeiros. Atuamos na modalidade extrajudicial, em cartório, para casos consensuais, e na judicial, quando há menores ou discordância, garantindo a correta partilha dos bens.',
      icon: <ScrollText className="h-6 w-6 text-accent" />,
    },
    {
      nome: 'Planejamento Sucessório',
      descricao: 'Oferecemos assessoria completa em planejamento sucessório, uma ferramenta essencial para organizar a transferência de patrimônio em vida. Isso evita conflitos futuros e garante que a vontade do titular seja respeitada, protegendo os bens e a harmonia familiar.',
      icon: <Network className="h-6 w-6 text-accent" />,
    },
    {
      nome: 'Assessoria para Fertilização in Vitro (FIV)',
      descricao: 'Possuímos experiência na assessoria jurídica para casais, incluindo homoafetivos, que buscam a parentalidade por meio da fertilização in vitro (FIV). Nossa atuação é enriquecida pela vivência pessoal, compreendendo profundamente os desafios e as alegrias desse processo.',
      icon: <HeartHandshake className="h-6 w-6 text-accent" />,
    },
  ];

  return (
    <section id="areas" className="section-padding bg-white">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-10 items-center">
          
          {/* Coluna de Texto Aprimorada */}
          <div className="text-left">
            <h2 className="text-4xl md:text-5xl text-primary mb-4 font-bold leading-tight">
              Áreas de <span className="text-accent">Atuação</span>
            </h2>
            <div className="w-24 h-1 bg-accent mb-6"></div>
            
            <p className="text-lg text-primary/80 mb-4">
              Com foco em Direito das Famílias e Sucessões, nosso escritório combina conhecimento técnico atualizado e uma advocacia moderna para oferecer soluções jurídicas personalizadas e humanizadas.
            </p>
            <p className="text-primary/80 mb-8">
              Entendemos que cada caso é único. Por isso, nossa missão é proteger seus direitos e seu patrimônio, valorizando as diversas formas de constituição familiar e trabalhando para garantir sua tranquilidade e segurança jurídica.
            </p>

            <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20}/>
                    <div>
                        <h4 className="font-semibold text-primary">Atuação Estratégica</h4>
                        <p className="text-primary/80 text-sm">Análise detalhada do seu caso para definir as estratégias mais eficazes.</p>
                    </div>
                </div>
                 <div className="flex items-start gap-3">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20}/>
                    <div>
                        <h4 className="font-semibold text-primary">Compromisso com a Ética</h4>
                        <p className="text-primary/80 text-sm">Transparência e profissionalismo em todas as etapas do processo.</p>
                    </div>
                </div>
                 <div className="flex items-start gap-3">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20}/>
                    <div>
                        <h4 className="font-semibold text-primary">Acolhimento e Suporte</h4>
                        <p className="text-primary/80 text-sm">Um espaço seguro e acolhedor para transformar desafios em realizações.</p>
                    </div>
                </div>
            </div>

            <Button asChild size="lg" className="btn-accent">
                <a href="#contato">
                    Fale com um Especialista
                </a>
            </Button>

          </div>

          {/* Coluna do Accordion (sem alterações) */}
          <div>
            <Accordion type="single" collapsible className="w-full space-y-4">
              {areasDeAtuacao.map((area, index) => (
                <AccordionItem 
                  value={`item-${index}`} 
                  key={index}
                  className="bg-gray-50/80 border-l-4 border-transparent hover:border-accent transition-all duration-300 rounded-lg shadow-sm"
                >
                  <AccordionTrigger className="text-lg font-semibold text-primary hover:no-underline p-6 text-left">
                    <div className="flex items-center gap-4">
                      {area.icon}
                      <span>{area.nome}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 text-primary/90 text-base">
                    {area.descricao}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Areas;