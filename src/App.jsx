import Navbar from './components/Navbar';
import CategoriesSlider from './components/CategoriesSlider';
import FeaturedProducts from './components/FeaturedProducts';
import Hero from './components/Hero';
  import HolidayBanner from './components/HolidayBanner';
  import DailyDeals from './components/DailyDeals';
  import Footer from './components/Footer';
  import TrendingNow from './components/TrendingNow'
  import TradeBulk from './components/TradeBulk'
  import BlogSection from './components/BlogSection'
  export default function App() {
    return (
      <div>
        <Hero />
        <CategoriesSlider />
        <Navbar />
        <FeaturedProducts />
        <HolidayBanner />
        <DailyDeals />
        <TrendingNow />
        <TradeBulk />
        <BlogSection /> 
        <Footer />
      </div>
    );
  }