import React from 'react';
import Carousel from 'nuka-carousel';
import { AiOutlineArrowLeft, AiOutlineArrowRight } from "react-icons/ai";
const BASE_URL = process.env.REACT_APP_ROOT_URL;
const shop_logo = `${BASE_URL}/layoutlogo.svg`;
function SampleNextArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className="p-[6px] rounded-full absolute top-[30%] -right-[30px]"
      style={{ ...style, display: "inline-block", background: "#7F8098" }}
      onClick={onClick}
    >
      <AiOutlineArrowRight className="text-[#FFF] text-base font-bold"></AiOutlineArrowRight>
    </div>
  );
}

function SamplePrevArrow(props) {
  const { style, onClick } = props;
  return (
    <div
      className="p-[6px] rounded-full absolute top-[30%] -left-[30px] z-50"
      style={{ ...style, display: "inline-block", background: "#7F8098" }}
      onClick={onClick}
    >
      <AiOutlineArrowLeft className="text-[#FFF] text-base font-bold"></AiOutlineArrowLeft>
    </div>
  );
}
const ImageCarousel = ({ images, handleSelectedFood }) => {
  // Responsive settings for the carousel
  const responsiveSettings = {
    mobile: {
      breakpoint: { max: 767, min: 0 },
      items: 3,
    },
    tablet: {
      breakpoint: { max: 991, min: 768 },
      items: 3,
    },
    desktop: {
      breakpoint: { max: 1199, min: 992 },
      items: 3,
    },
    largeDesktop: {
      breakpoint: { max: 9999, min: 1200 },
      items: 4,
    },
  };

  return (
    <Carousel
      className="carousel-container"
      renderCenterLeftControls={({ previousSlide }) => (
        <SamplePrevArrow onClick={previousSlide} />
      )}
      renderCenterRightControls={({ nextSlide }) => (
        <SampleNextArrow onClick={nextSlide}/>
      )}
      //responsive={responsiveSettings}
      slidesToShow={3}
      infiniteLoop={true}
      swipeable={true}
      draggable={true}
      showDots={false}
      centerMode={true} 
       
      renderBottomCenterControls={() => null}  // Set dots to null

    >
      {images.map((item, index) => (
      
                      
        <div key={index} onClick={() => {
                          // setCategory(item.id);
                          // setCategoryName(item.name);
                          handleSelectedFood(item);
                        }} className="carousel-item flex flex-col justify-center items-center">
          <div className="bg-white mr-[25px] shadow-sm rounded-[16px]">
                          {/* <img src={item.foodImg} alt="" /> */}
                          <img
                            src={item.image_path ? item.image_path : shop_logo }
                            alt="categoryDymmyImaage"
                            className="w-[150px] object-contain"
                          />
                          <h4 className="mt-[14px] text-center py-3.5 font-nunito text-[16px] font-bold">
                            {item.name}
                          </h4>
                        </div>
        </div>
      ))}
    </Carousel>
  );
};

export default ImageCarousel;
