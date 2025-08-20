import { MessageCircle, X } from 'lucide-react';
import { useState } from 'react';

const WhatsAppFloat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const whatsappNumber = "5511999999999"; // Use seu número de WhatsApp aqui
  const message = "Olá! Vi seu site e gostaria de agendar uma consulta jurídica.";

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer'); // Adicionado 'noopener,noreferrer' por segurança
  };

  return (
    <>
      {/* Botão Flutuante e Caixa de Diálogo */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="relative">
          
          {/* Caixa de Diálogo (Tooltip) */}
          {isOpen && (
            <div className="absolute bottom-full right-0 mb-3 w-72 bg-white border border-gray-200 rounded-xl shadow-2xl p-4 animate-scale-in">
              <div className="flex justify-between items-center mb-2">
                 <h4 className="font-bold text-primary">Fale Conosco</h4>
                 <button
                  onClick={() => setIsOpen(false)}
                  className="text-muted-foreground hover:text-primary"
                  aria-label="Fechar"
                >
                  <X size={20} />
                </button>
              </div>
              
              <p className="text-sm text-primary/80 mb-4">
                Clique abaixo para iniciar uma conversa no WhatsApp e tirar suas dúvidas.
              </p>
              
              <button
                onClick={handleWhatsAppClick} // Ação de abrir WhatsApp está aqui
                className="w-full bg-green-500 hover:bg-green-600 text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle size={18} />
                <span>Iniciar Conversa</span>
              </button>
            </div>
          )}

          {/* Botão Principal Flutuante */}
          <button
            onClick={() => setIsOpen(!isOpen)} // Agora este botão abre/fecha a caixa
            className="w-16 h-16 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
            aria-label="Abrir chat do WhatsApp"
          >
            {/* O ícone muda se a caixa estiver aberta ou fechada */}
            {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
          </button>
        </div>
      </div>

      {/* Barra de Contato para Mobile */}
      <div className="fixed bottom-0 left-0 right-0 bg-primary text-primary-foreground p-3 md:hidden z-40 border-t border-white/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageCircle size={18} className="text-accent" />
            <span className="text-sm font-medium">Precisa de ajuda?</span>
          </div>
          <button
            onClick={handleWhatsAppClick} // Este botão continua abrindo o WhatsApp diretamente
            className="bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm font-semibold hover:bg-opacity-90 transition-colors"
          >
            Chamar no WhatsApp
          </button>
        </div>
      </div>
    </>
  );
};

export default WhatsAppFloat;