import { Button } from '@/components/ui/button';
import { Calendar, ArrowRight, Clock } from 'lucide-react';

const News = () => {
  const articles = [
    {
      id: 1,
      title: 'Novas Regras do Marco Legal das Startups',
      excerpt: 'Entenda as principais mudanças na legislação que afeta empresas de tecnologia e inovação.',
      date: '15 de Janeiro, 2024',
      readTime: '5 min',
      category: 'Direito Empresarial',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop'
    },
    {
      id: 2,
      title: 'Lei Geral de Proteção de Dados - LGPD',
      excerpt: 'Como adequar sua empresa às novas exigências de proteção de dados pessoais.',
      date: '10 de Janeiro, 2024',
      readTime: '7 min',
      category: 'Direito Digital',
      image: 'https://images.unsplash.com/photo-1555421689-491a97ff2040?w=400&h=250&fit=crop'
    },
    {
      id: 3,
      title: 'Reforma Trabalhista: Impactos Atuais',
      excerpt: 'Análise dos impactos da reforma trabalhista nas relações de trabalho contemporâneas.',
      date: '8 de Janeiro, 2024',
      readTime: '6 min',
      category: 'Direito Trabalhista',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop'
    }
  ];

  return (
    <section id="noticias" className="section-padding bg-gradient-elegant">
      <div className="container mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Notícias e Artigos
          </h2>
          <p className="text-xl text-elegant max-w-2xl mx-auto">
            Mantenha-se atualizado com as últimas novidades do mundo jurídico 
            e nossas análises especializadas.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {articles.map((article, index) => (
            <article 
              key={article.id} 
              className="card-elegant overflow-hidden group cursor-pointer animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-medium">
                    {article.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-primary mb-3 group-hover:text-accent transition-colors line-clamp-2">
                  {article.title}
                </h3>

                <p className="text-elegant mb-4 line-clamp-3">
                  {article.excerpt}
                </p>

                {/* Meta Info */}
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center space-x-2">
                    <Calendar size={16} />
                    <span>{article.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock size={16} />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                {/* Read More */}
                <div className="flex items-center text-accent group-hover:text-primary transition-colors font-medium">
                  Ler artigo completo
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Section */}
        <div className="bg-primary rounded-2xl p-12 text-center text-primary-foreground">
          <h3 className="text-3xl font-bold mb-4">
            Newsletter Jurídica
          </h3>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Receba em seu email as principais atualizações do mundo jurídico 
            e artigos exclusivos do nosso escritório.
          </p>
          
          <div className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Seu melhor e-mail"
                className="flex-1 px-4 py-3 rounded-lg border border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground placeholder-primary-foreground/70 focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <Button className="btn-accent">
                Inscrever-se
              </Button>
            </div>
            <p className="text-sm opacity-70 mt-3">
              Não enviamos spam. Cancele quando quiser.
            </p>
          </div>
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="btn-outline">
            Ver Todos os Artigos
            <ArrowRight className="ml-2" size={20} />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default News;