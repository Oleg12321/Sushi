import { promotionsData } from "./PermanentPromotions.content";
import PromotionItem from "./PromotionItem/PromotionItem";
import { Swiper, SwiperSlide, type SwiperClass } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { useRef } from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./PermanentPromotions.css";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

export default function PermanentPromotions() {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const handleSwiper = (swiper: SwiperClass) => {
    setTimeout(() => {
      if (
        swiper.params.navigation &&
        typeof swiper.params.navigation !== "boolean"
      ) {
        swiper.params.navigation.prevEl = prevRef.current;
        swiper.params.navigation.nextEl = nextRef.current;
        swiper.navigation.init();
        swiper.navigation.update();
      }
    });
  };
  return (
    <div className="promotions">
      <div className="promotions__desktop">
        {promotionsData.map((item, idx) => (
          <PromotionItem key={`${item.navLink}-${idx}`} {...item} />
        ))}
      </div>

      <div className="promotions__slider">
        <Swiper
          modules={[Navigation, Pagination]}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onSwiper={handleSwiper}
          pagination={{
            clickable: true,
            el: ".promotions__pagination",
          }}
          breakpoints={{
            0: { slidesPerView: 1 },
            575: { slidesPerView: 2, spaceBetween: 16 },
          }}
        >
          {promotionsData.map((item, idx) => (
            <SwiperSlide key={`${item.navLink}-${idx}`}>
              <PromotionItem {...item} />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="promotions__controls">
          <button ref={prevRef} className="promotions__prev">
            <IoIosArrowBack size={18} />
          </button>
          <div className="promotions__pagination" />
          <button ref={nextRef} className="promotions__next">
            <IoIosArrowForward size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
