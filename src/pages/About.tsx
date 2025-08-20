import Header from '@/components/Header';
import About from '@/components/About';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';

const AboutPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <div>
          <About />
          <WhatsAppFloat />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;