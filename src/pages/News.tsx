import Header from '@/components/Header';
import News from '@/components/News';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';

const NewsPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <WhatsAppFloat />
        <div>
          <News />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NewsPage;