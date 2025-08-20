import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog';
import { Calendar, ArrowRight, Clock, User, X } from 'lucide-react';

const News = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState(null);

  const handleArticleClick = (article) => {
    setSelectedArticle(article);
    setModalOpen(true);
  };

  const articles = [
    {
      id: 1,
      title: 'STJ Decide: Ações de Convivência Familiar Devem Tramitar no Domicílio da Criança',
      excerpt: 'Uma importante decisão da Segunda Seção do Superior Tribunal de Justiça (STJ) reforça o princípio do melhor interesse da criança, definindo a competência para julgar ações que envolvem guarda e convivência.',
      date: '19 de Agosto, 2025',
      readTime: '4 min',
      category: 'Direito de Família',
      author: 'Dr. Hudson Trajano',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80',
      fullContent: `
        <p>Em uma decisão unânime que visa proteger crianças e adolescentes, a Segunda Seção do Superior Tribunal de Justiça (STJ) estabeleceu que as ações para anular acordos de guarda e convivência devem ser julgadas no foro do domicílio de quem detém a guarda do menor.</p>
        <h3 class="font-bold text-xl my-4 text-primary">O Caso e a Decisão</h3>
        <p>O caso analisado envolvia um pai que, residindo em Santos (SP), buscava anular um acordo de convivência com a mãe, que mora com o filho em Cuiabá (MT). O STJ entendeu que forçar o deslocamento da criança para outra comarca para participar do processo judicial seria prejudicial ao seu bem-estar e à sua rotina, indo contra o princípio do melhor interesse da criança, previsto no Estatuto da Criança e do Adolescente (ECA).</p>
        <h3 class="font-bold text-xl my-4 text-primary">Impacto Prático da Notícia</h3>
        <p>Essa decisão cria um precedente importante, garantindo que o ambiente e a estabilidade da criança sejam priorizados. Na prática, isso significa que a parte que deseja iniciar ou alterar um processo de guarda ou convivência deverá fazê-lo na cidade onde a criança reside. Isso facilita a participação do menor em eventuais perícias psicossociais e audiências, tornando o processo menos desgastante para ele.</p>
        <p class="mt-4">Essa medida reforça a proteção integral da criança e do adolescente, um pilar fundamental da nossa atuação no Direito das Famílias.</p>
        <p class="text-xs text-muted-foreground mt-6">Fonte: Superior Tribunal de Justiça (STJ).</p>
      `
    },
    {
      id: 2,
      title: 'STJ Mantém Prisão do Influenciador Hytalo Santos Acusado de Exploração de Menores',
      excerpt: 'O Superior Tribunal de Justiça (STJ) decidiu manter a prisão preventiva do influenciador Hytalo Santos, acusado de exploração de menores, reforçando medidas de proteção às vítimas.',
      date: '19 de Agosto, 2025',
      readTime: '3 min',
      category: 'Direito Penal',
      author: 'Dr. Hudson Trajano',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-lTHqOCGBeMNaA-g_GDTfOJHu5y5gP8mKcA&s', // exemplo de imagem, você pode trocar por uma real
      fullContent: `
        <p>O STJ manteve a prisão preventiva do influenciador Hytalo Santos, acusado de envolvimento em exploração de menores. A decisão visa garantir a proteção das vítimas e a ordem pública, além de prevenir riscos de reiteração criminosa.</p>
        <h3 class="font-bold text-xl my-4 text-primary">Contexto do Caso</h3>
        <p>Hytalo Santos, conhecido por sua atuação nas redes sociais, foi denunciado por crimes relacionados à exploração de menores. O tribunal entendeu que a gravidade dos fatos e o potencial risco às vítimas justificam a manutenção da prisão preventiva, mesmo diante de recursos apresentados pela defesa.</p>
        <h3 class="font-bold text-xl my-4 text-primary">Impacto da Decisão</h3>
        <p>A decisão do STJ reforça a atuação rigorosa da Justiça em casos de proteção de crianças e adolescentes. Além disso, estabelece precedentes importantes para a análise de medidas cautelares em crimes envolvendo vulneráveis.</p>
        <p class="mt-4">O caso segue sob acompanhamento da Justiça, enquanto investigações adicionais são conduzidas.</p>
        <p class="text-xs text-muted-foreground mt-6">Fonte: Superior Tribunal de Justiça (STJ)</p>
      `
    },
    {
      id: 3,
      title: 'Filiação Socioafetiva é Reconhecida pelo STJ Mesmo Após Retorno à Família Biológica',
      excerpt: 'Em um julgamento sensível, a Terceira Turma do STJ confirmou o vínculo de paternidade socioafetiva de um homem com seu pai de criação já falecido, mesmo após ter voltado a viver com a mãe biológica.',
      date: '16 de Agosto, 2025',
      readTime: '5 min',
      category: 'Direito de Família',
      author: 'Dr. Hudson Trajano',
      image: 'https://images.unsplash.com/photo-1556746223-5aa9f4ce76df?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      fullContent: `
        <p>A Terceira Turma do Superior Tribunal de Justiça (STJ) proferiu uma decisão de grande relevância sobre os laços de afeto, ao reconhecer uma paternidade socioafetiva post mortem (após a morte) em um caso complexo. A decisão unânime destacou que o vínculo de amor e cuidado pode prevalecer sobre os laços biológicos.</p>
        <h3 class="font-bold text-xl my-4 text-primary">A Prevalência do Afeto</h3>
        <p>No caso em questão, um homem foi criado por um pai socioafetivo desde os primeiros meses de vida. Anos depois, já na adolescência, ele voltou a conviver com sua mãe biológica, mas os laços com o pai de criação nunca foram rompidos. Após o falecimento deste, o filho buscou o reconhecimento legal da paternidade, o que foi confirmado pelo STJ.</p>
        <h3 class="font-bold text-xl my-4 text-primary">O que isso significa?</h3>
        <p>A relatora do caso, ministra Nancy Andrighi, destacou que a socioafetividade é construída no dia a dia, através do tratamento, do carinho e do reconhecimento público da relação de pai e filho. O retorno ao convívio com a família biológica não teve o poder de apagar a história e o vínculo afetivo construído ao longo de anos. Esta decisão reforça que, no direito de família moderno, "pai é quem cria" é uma máxima que encontra forte amparo legal e jurisprudencial.</p>
        <p class="mt-4">Essa visão valoriza as diversas formas de constituição familiar, alinhando-se plenamente com os princípios humanizados que defendemos.</p>
        <p class="text-xs text-muted-foreground mt-6">Fonte: Superior Tribunal de Justiça (STJ).</p>
      `
    },
    {
      id: 4,
      title: 'STJ: Partilha de Bens em União Estável Só Alcança o Que Foi Comprado com Esforço Comum',
      excerpt: 'A Quarta Turma do STJ reafirmou o entendimento de que, no regime de comunhão parcial de bens, aplicável à união estável, bens adquiridos por apenas um dos companheiros antes do início da relação não são partilháveis.',
      date: '14 de Agosto, 2025',
      readTime: '4 min',
      category: 'Direito Patrimonial',
      author: 'Dr. Hudson Trajano',
      image: 'https://images.unsplash.com/photo-1554224155-1696413565d3?w=800&q=80',
      fullContent: `<p>Em um caso de dissolução de união estável, a Justiça discutiu a partilha de um imóvel adquirido exclusivamente por um dos conviventes antes do início da relação. A decisão da Quarta Turma do STJ foi clara: o bem não deve ser partilhado.</p><h3 class="font-bold text-xl my-4 text-primary">A Regra da Comunhão Parcial</h3><p>O STJ aplicou a regra do regime de comunhão parcial de bens, que presume o esforço comum apenas para os bens adquiridos onerosamente durante a vigência da união estável. Bens particulares, adquiridos antes da união ou recebidos por doação/herança, não entram na partilha, salvo se houver prova em contrário.</p><h3 class="font-bold text-xl my-4 text-primary">Segurança Jurídica</h3><p>A decisão é importante pois traz segurança jurídica para as relações, definindo claramente os limites do patrimônio comum e do patrimônio particular de cada companheiro.</p><p class="text-xs text-muted-foreground mt-6">Fonte: Superior Tribunal de Justiça (STJ).</p>`
    },
    {
      id: 5,
      title: 'Planejamento Sucessório: A Reforma Tributária e as Mudanças no ITCMD',
      excerpt: 'A Reforma Tributária trouxe mudanças importantes para o Imposto sobre Transmissão Causa Mortis e Doação (ITCMD). Famílias precisam estar atentas para otimizar o planejamento sucessório e proteger o patrimônio.',
      date: '10 de Agosto, 2025',
      readTime: '5 min',
      category: 'Direito das Sucessões',
      author: 'Dr. Hudson Trajano',
      image: 'https://anoregrs.org.br/wp-content/uploads/2024/01/variedade-de-elementos-de-investimentos-domesticos-1024x683.jpg',
      fullContent: `
        <p>O planejamento sucessório tornou-se uma ferramenta ainda mais essencial com as recentes discussões da Reforma Tributária. Uma das principais mudanças diz respeito ao Imposto sobre Transmissão Causa Mortis e Doação (ITCMD), que incide sobre heranças e doações.</p>
        <h3 class="font-bold text-xl my-4 text-primary">Progressividade Obrigatória do ITCMD</h3>
        <p>A principal alteração é que a alíquota do ITCMD passará a ser obrigatoriamente progressiva em todo o país. Isso significa que, quanto maior o valor do patrimônio transmitido (herança ou doação), maior será o percentual do imposto. Estados que hoje utilizam alíquotas fixas precisarão se adaptar, o que pode resultar em um aumento da carga tributária para patrimônios mais elevados.</p>
        <h3 class="font-bold text-xl my-4 text-primary">Por que agir agora?</h3>
        <p>Muitas famílias estão se antecipando a essas mudanças para aproveitar as regras atuais. Realizar um planejamento sucessório por meio de instrumentos como a doação de bens em vida com reserva de usufruto ou a criação de holdings familiares pode gerar uma economia tributária significativa, além de evitar conflitos entre herdeiros no futuro.</p>
        <p class="mt-4">É fundamental analisar cada caso individualmente para estruturar um planejamento que seja eficiente, seguro e que preserve o patrimônio familiar para as próximas gerações. Aconselha-se a busca por assessoria especializada para navegar pelas novas regras.</p>
        <p class="text-xs text-muted-foreground mt-6">Fonte: Agência Senado e portais de notícias jurídicas.</p>
      `
    },

  ];

  return (
    <>
      <section id="noticias" className="section-padding bg-white">
        <div className="container mx-auto">

          <div className="text mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Notícias & <span className="text-gradient">Artigos</span>
            </h2>
            <div className="w-28 h-1 bg-accent mb-6"></div>
            <p className="text-lg text-primary/80 max-w-3xl ">
              Mantenha-se informado com análises e artigos sobre as questões mais relevantes do Direito das Famílias e Sucessões.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <article
                key={article.id}
                onClick={() => handleArticleClick(article)}
                className="bg-white rounded-xl shadow-lg overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border border-black/5"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-medium">
                      {article.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors line-clamp-2 leading-tight">
                    {article.title}
                  </h3>
                  <p className="text-primary/70 mb-4 line-clamp-3 text-sm flex-grow">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center text-xs text-muted-foreground space-x-4 mt-auto">
                    <div className="flex items-center space-x-1.5"><User size={14} /><span>{article.author}</span></div>
                    <div className="flex items-center space-x-1.5"><Calendar size={14} /><span>{article.date}</span></div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL DA POSTAGEM */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white p-0">
          {selectedArticle && (
            <>
              <div className="relative">
                <img src={selectedArticle.image} alt={selectedArticle.title} className="w-full h-80 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8">
                  <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium mb-4 inline-block">
                    {selectedArticle.category}
                  </span>
                  <h2 className="text-4xl font-bold text-white leading-tight">{selectedArticle.title}</h2>
                </div>

              </div>

              <div className="p-8">
                <div className="flex items-center text-sm text-muted-foreground space-x-6 mb-8 border-b pb-4">
                  <div className="flex items-center space-x-2"><User size={16} /><span>Por: <strong>{selectedArticle.author}</strong></span></div>
                  <div className="flex items-center space-x-2"><Calendar size={16} /><span>Publicado em: <strong>{selectedArticle.date}</strong></span></div>
                  <div className="flex items-center space-x-2"><Clock size={16} /><span>Leitura de: <strong>{selectedArticle.readTime}</strong></span></div>
                </div>

                <div
                  className="prose max-w-none text-primary/90"
                  dangerouslySetInnerHTML={{ __html: selectedArticle.fullContent }}
                >
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default News;