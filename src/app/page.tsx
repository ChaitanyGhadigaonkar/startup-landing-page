import Cta from "@/components/sections/cta";
import Features from "@/components/sections/features";
import Footer from "@/components/sections/footer";
import Hero from "@/components/sections/hero";
import Pricing from "@/components/sections/pricing";

const Home = () => {
  return (
    <>
      <main>
        <Hero />
        <Features />
        <Pricing />
        <Cta />
      </main>
      <Footer />
    </>
  );
};

export default Home;
