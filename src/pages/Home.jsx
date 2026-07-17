import Hero from "../components/home/Hero.jsx";
import BestSellers from "../components/home/BestSellers.jsx";
import Discover from "../components/home/Discover.jsx";
import Partners from "../components/home/Partners.jsx";
import Categories from "../components/home/Categories.jsx";
import PromoBanners from "../components/home/PromoBanners.jsx";
import LatestProducts from "../components/home/LatestProducts.jsx";
import Testimonial from "../components/home/Testimonial.jsx";
import Features from "../components/home/Features.jsx";
import Articles from "../components/home/Articles.jsx";
import StoreInfo from "../components/home/StoreInfo.jsx";
import Gallery from "../components/home/Gallery.jsx";

/**
 * Landing page — sections composed in the same order
 * as the original Zema design.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <BestSellers />
      <Discover />
      <Partners />
      <Categories />
      <PromoBanners />
      <LatestProducts />
      <Testimonial />
      <Features />
      <Articles />
      <StoreInfo />
      <Gallery />
    </>
  );
}
