import Layout from "../components/Layout/Layout";
import Header from "../components/Header/Header";
import Banner from "../components/Banner/Banner";
import Marquee from "../components/Marquee/Marquee";
import Services from "../components/Services/Services";
import Pricing from "../components/Pricing/Pricing";
import Tools from "../components/Tools/Tools";
import Step from "../components/Step/Step";
import Promo from "../components/Promo/Promo";
import Review from "../components/Review/Review";
import FAQ from "../components/Faq/Faq";
import Cta from "../components/Cta/Cta";
import Footer from "../components/Footer/Footer";

export default function Home() {
  return (
    <Layout>
      <Header/>
      <Banner />
      <Marquee />
      <Services/>
      <Pricing/>
      <Tools/>
      <Step/>
      <Promo/>
      <Review/>
      <FAQ/>
      <Cta/>
      <Footer/>
    </Layout>
  );
}
