import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import carImg from "../assets/car.avif";
import car2Img from "../assets/car2.avif";
import car3Img from "../assets/car3.avif";

const Home = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
  };
  return (
    <div className="w-12/13 mx-auto mt-4 bg-[#6366F1] mb-8">
      <div className="w-10/12 mx-auto">
        <Slider {...settings}>
        <div>
          <img
            src={carImg}
            alt="slide1"
            className="w-full rounded-lg h-[420px] object-cover"
          />
        </div>
        <div>
          <img
            src={car2Img}
            alt="slide1"
            className="w-full rounded-lg h-[420px] object-cover"
          />
        </div>
        <div>
          <img
            src={car3Img}
            alt="slide1"
            className="w-full rounded-lg h-[420px] object-cover"
          />
        </div>
      </Slider>
      </div>
    </div>
  );
};

export default Home;
