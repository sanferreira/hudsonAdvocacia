import Header from '@/components/Header';
import News from '@/components/News';
import Footer from '@/components/Footer';

const NewsPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <div className="pt-20">
          <News />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NewsPage;