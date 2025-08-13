import Header from '@/components/Header';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const ContactPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <div className="pt-20">
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;