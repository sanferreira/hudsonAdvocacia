import Header from '@/components/Header';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';

const ContactPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <div>
          <WhatsAppFloat />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;