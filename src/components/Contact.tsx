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
  CheckCircle,
  Building
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast'; // Assumindo que você tem esse hook

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simula o envio do formulário
    toast({
      title: "Mensagem enviada com sucesso!",
      description: "Agradecemos o seu contato. Retornaremos em breve.",
    });

    // Limpa o formulário
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Nosso Endereço',
      details: 'Av. Paulista, 1000 - São Paulo, SP'
    },
    {
      icon: Phone,
      title: 'Telefone & WhatsApp',
      details: '(11) 99999-9999'
    },
    {
      icon: Mail,
      title: 'E-mail para Contato',
      details: 'contato@hudsontrajao.adv.br'
    },
    {
      icon: Clock,
      title: 'Horário de Atendimento',
      details: 'Segunda a Sexta, das 8h às 18h'
    }
  ];

  return (
    <section id="contato" className="section-padding bg-gray-50/50">
      <div className="container mx-auto">
        
        <div className="text mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Fale <span className="text-gradient">Conosco</span>
          </h2>
             <div className="w-28 h-1 bg-accent mb-6"></div>
          <p className="text-lg text-primary/80 max-w-3xl">
            Estamos aqui para ouvir você. Utilize o formulário abaixo ou nossos canais de contato para dar o primeiro passo em direção à solução que você precisa.
          </p>
        </div>

        <div className="grid lg:grid-cols-6 gap-12">
          
          {/* Coluna de Informações (2/5) */}
          <div className="lg:col-span-2 space-y-8">
            <div className="p-8 bg-white rounded-xl shadow-lg border h-[540px] border-black/5">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-accent rounded-xl flex items-center justify-center">
                  <Building size={32} className="text-accent-foreground"/>
                </div>
                <h3 className="text-2xl font-bold text-primary">Informações de Contato</h3>
              </div>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <info.icon className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-primary">{info.title}</h4>
                      <p className="text-primary/80 mb-6">{info.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
           
          </div>

          


          <div className="lg:col-span-4">
            <div className="bg-white rounded-xl shadow-lg p-8 md:p-10 border border-black/5 ">
              <h3 className="text-2xl font-bold text-primary mb-6">
                Envie sua Mensagem
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <Input id="name" name="name" type="text" required value={formData.name} onChange={handleChange} placeholder="Nome Completo *" />
                  <Input id="email" name="email" type="email" required value={formData.email} onChange={handleChange} placeholder="Seu melhor e-mail *" />
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <Input id="phone" name="phone" type="tel" required value={formData.phone} onChange={handleChange} placeholder="Telefone / WhatsApp *" />
                  <Input id="subject" name="subject" type="text" value={formData.subject} onChange={handleChange} placeholder="Área de Interesse (Ex: Divórcio)" />
                </div>
                <Textarea id="message" name="message" required value={formData.message} onChange={handleChange} placeholder="Descreva brevemente seu caso ou sua dúvida *" rows={5} />
                
                <div className="pt-2">
                  <Button type="submit" size="lg" className="w-full btn-accent">
                    <Send size={20} className="mr-2" />
                    Enviar Mensagem
                  </Button>
                </div>
              </form>
              
              <div className="mt-8 pt-6 border-t">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="flex items-center justify-center gap-2 text-sm text-primary/80"><CheckCircle size={16} className="text-accent" /><span>Sigilo Absoluto</span></div>
                  <div className="flex items-center justify-center gap-2 text-sm text-primary/80"><CheckCircle size={16} className="text-accent" /><span>Resposta Rápida</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
         <div className="w-full h-80 rounded-xl mt-5 overflow-hidden shadow-lg border border-black/5">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.145711833055!2d-46.656534584488!3d-23.56309946754425!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5994b61e117d%3A0x629841808a3f8c87!2sAv.%20Paulista%2C%201000%20-%20Bela%20Vista%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2001310-100!5e0!3m2!1spt-BR!2sbr!4v1678886562432!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen="true"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
      </div>
    </section>
  );
};

export default Contact;