import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Send,
  CheckCircle
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate form submission
    toast({
      title: "Mensagem enviada com sucesso!",
      description: "Entraremos em contato em breve.",
    });

    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Endereço',
      details: ['Av. Paulista, 1000 - Conjunto 45', 'Bela Vista, São Paulo - SP', 'CEP: 01310-100']
    },
    {
      icon: Phone,
      title: 'Telefones',
      details: ['(11) 99999-9999', '(11) 3333-4444', 'WhatsApp: (11) 99999-9999']
    },
    {
      icon: Mail,
      title: 'E-mail',
      details: ['contato@escritorio.adv.br', 'atendimento@escritorio.adv.br', 'urgent@escritorio.adv.br']
    },
    {
      icon: Clock,
      title: 'Horário de Atendimento',
      details: ['Segunda a Sexta: 8h às 18h', 'Sábado: 8h às 12h', 'Urgências: 24h']
    }
  ];

  return (
    <section id="contato" className="section-padding bg-background">
      <div className="container mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Entre em Contato
          </h2>
          <p className="text-xl text-elegant max-w-2xl mx-auto">
            Estamos prontos para ouvir seu caso e oferecer a melhor solução jurídica. 
            Agende sua consulta gratuita.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="card-elegant p-8">
              <h3 className="text-2xl font-bold text-primary mb-6">
                Envie sua Mensagem
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                      Nome Completo *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Seu nome completo"
                      className="w-full"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      E-mail *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="seu@email.com"
                      className="w-full"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                      Telefone *
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(11) 99999-9999"
                      className="w-full"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                      Área de Interesse
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Ex: Direito Trabalhista"
                      className="w-full"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Mensagem *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Descreva brevemente seu caso ou dúvida..."
                    rows={6}
                    className="w-full"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full btn-accent">
                  <Send size={20} className="mr-2" />
                  Enviar Mensagem
                </Button>
              </form>

              {/* Guarantees */}
              <div className="mt-8 p-6 bg-muted/50 rounded-lg">
                <h4 className="font-semibold text-primary mb-4">Nossos Compromissos:</h4>
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle size={16} className="text-accent" />
                    <span className="text-sm">Resposta em até 24h</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle size={16} className="text-accent" />
                    <span className="text-sm">Consulta inicial gratuita</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle size={16} className="text-accent" />
                    <span className="text-sm">Sigilo absoluto</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle size={16} className="text-accent" />
                    <span className="text-sm">Atendimento personalizado</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <div key={index} className="card-elegant p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center flex-shrink-0">
                    <info.icon className="text-accent-foreground" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-2">{info.title}</h4>
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-elegant text-sm mb-1">
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* Emergency Contact */}
            <div className="card-elegant p-6 bg-gradient-to-r from-accent/10 to-accent-light/10 border-accent/20">
              <h4 className="font-semibold text-primary mb-2">Atendimento de Urgência</h4>
              <p className="text-elegant text-sm mb-3">
                Para casos urgentes, estamos disponíveis 24 horas por dia.
              </p>
              <Button variant="outline" size="sm" className="btn-outline w-full">
                (11) 99999-9999
              </Button>
            </div>

            {/* Map placeholder */}
            <div className="card-elegant p-6">
              <h4 className="font-semibold text-primary mb-4">Nossa Localização</h4>
              <div className="w-full h-48 bg-muted rounded-lg flex items-center justify-center">
                <p className="text-muted-foreground text-sm">Mapa interativo</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;