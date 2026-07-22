import { SwiperSlide } from "swiper/react";

import NavigationIntoApp from "../../shared/layout/header/NavigationIntoApp";
import ProductCard from "../../shared/content/ProductCard";
import Slider from "../../shared/components/Slider";
import Hero from "../../shared/content/Hero";
import FilterCard from "../../shared/content/FilterCard";
import Filter from "../../shared/content/Filter";

import FiltersDATA from "../../utils/json/filter-card.json";
import Products from "../../utils/json/products.json";

import { useComponentStore } from "../../store/component.store";

const Home = () => {
  const activeFilterTab = useComponentStore((state) => state.activeFilter);

  const productFiltered = Products.filter(
    (item: { productTypeId: number }) => item.productTypeId === activeFilterTab,
  );

  return (
    <>
      <NavigationIntoApp />
      <div className="home">
        <div className="container">
          <div className="home__content">
            <Hero />

            <div className="product-box">
              <Slider
                title="محصولات پرفروش"
                slidesPerView={2}
                spaceBetween={16}
                breakpoints={{
                  0: {
                    slidesPerView: 1,
                  },
                  1200: {
                    slidesPerView: 2,
                  },
                }}
              >
                {Products.map((item) => (
                  <SwiperSlide>
                    <ProductCard
                      key={item.id}
                      image={item.image}
                      logo={item.logo}
                      title={item.title}
                      label={item.label}
                      ratio="product-land"
                    />
                  </SwiperSlide>
                ))}
              </Slider>
            </div>

            <div className="filter-box">
              <Slider
                title="طرح های فروش"
                slidesPerView={6}
                spaceBetween={24}
                breakpoints={{
                  0: {
                    slidesPerView: 1,
                  },
                  320: {
                    slidesPerView: 1,
                  },
                  640: {
                    slidesPerView: 2,
                  },
                  1200: {
                    slidesPerView: 4,
                  },
                  1800: {
                    slidesPerView: 6,
                  },
                }}
              >
                {FiltersDATA.map((item: any) => {
                  return (
                    <SwiperSlide>
                      <FilterCard image={item.image} title={item.title} />
                    </SwiperSlide>
                  );
                })}
              </Slider>
            </div>

            <Filter />

            <div className="home__products">
              {productFiltered.map((item) => (
                <ProductCard
                  key={item.id}
                  image={item.image}
                  logo={item.logo}
                  title={item.title}
                  label={item.label}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
