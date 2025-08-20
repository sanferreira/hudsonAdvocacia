import Header from '@/components/Header';
import Areas from '@/components/Areas';
import Footer from '@/components/Footer';

const AreasPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <div>
          <Areas />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AreasPage;