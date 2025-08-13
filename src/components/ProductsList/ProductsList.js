import React, { useContext, useEffect, useState } from "react";

import axios from "axios";
import { Link, useNavigate } from 'react-router-dom';
import { AppContext } from "../../context/context.js";
import "../products/productlist/index.scss";
import { formatNumber } from '../../utils/Common.js';

const BASE_URL = process.env.REACT_APP_ROOT_URL;
const shop_logo = `${BASE_URL}/layoutlogo.svg`;
const MAX_MOBILE_SCREEN_WIDTH = 767;



const MostSellingProducts = (props) => {
    const { type, productsData, loadingCallback } = props;
    const {
        state
    } = useContext(AppContext);
    const { invoiceSetting } = state;
    const token = localStorage.getItem("token");
    const [filterItem, setFilterItem] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);

    const [isMobile, setIsMobile] = useState(false);

    const navigate = useNavigate();


    const getTopSaleProductlist = () => {
        loadingCallback(true);
        axios
        .get(`${process.env.REACT_APP_API_URL}top-sales`, {
            headers: {
            authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
            },
        })
        .then((response) => {
            if (response.data.success) {
                loadingCallback(false);
                setFilterItem(response.data.data.data);
                setFilteredProducts(response.data.data.data);
            }
        })
        .catch((error) => {
            console.log(error);
            loadingCallback(false);
            if (error?.response?.status === 401) {
              localStorage.clear();
              localStorage.setItem('token', false);
              // Clear session and local storage
              localStorage.setItem('isPinVerify', false);

              navigate('/login');
            }
        });
    };

    useEffect(() => {
        getTopSaleProductlist();
        if(typeof window !== 'undefined' && document.documentElement.clientWidth <= MAX_MOBILE_SCREEN_WIDTH){
            setIsMobile(true);
        }


        window.addEventListener('resize', handleResize);

        // Cleanup event listener on component unmount
        return () => {
            window.removeEventListener('resize', handleResize);
        };

    }, [isMobile]);

    const handleResize = () => {
        if (typeof window !== 'undefined' && document.documentElement.clientWidth <= MAX_MOBILE_SCREEN_WIDTH) {
            setIsMobile(true);
        } else {
            setIsMobile(false);
        }
    };

    // Calculate the number of products to show in the carousel

    const eclipse = (str, length) => {
        return str && str.length > 0 &&  str.length > length ? str.substring(0, length) + "..." : str;
    }
    const perPage = 10;
    const shouldRenderPagination = productsData?.total > perPage;


    return (
    <>


        {/* Pagination component */}
        {/* {shouldRenderPagination && (
          <Pagination
            currentPage={currentPage}
            lastPage={productsData?.last_page}
            onPageChange={onPageChange}
          />
        )} */}

        {productsData.map((item, index) => {

          return (
            <div
              className={`${
                item?.current_stock === 0
                  ? 'border-[#ca1830]'
                  : 'border-[#18CA29]'
              } border-1 border-solid productlist-table`}
              key={item.id}
            >
              <div className="table-content">
                <div className="table-content-image w-full md:w-[160px] h-auto md:h-[160px]">
                  <img
                    className="w-[160px] h-[160px] md:w-[100%] md:max-h-[160px] md:min-h-[160px] m-auto md:m-0"
                    src={
                      item?.image_path
                        ? item.image_path
                        : shop_logo
                    }
                    alt="img"
                  />
                </div>
                <div className="table-content-data">
                  <div className="flex flex-row gap-[20px] mb-[12px]">
                    <div className="font-nunito">
                      <div className="text-[#2D3748] text-[16px] font-bold">
                        {item.name}
                      </div>
                      <div className="text-[#718096] text-[14px] font-extrabold">
                        #{item.barcode}
                      </div>
                    </div>
                    <div className="border-l-[1px] border-solid border-#718096 p-l-[16px] flex items-center">
                      <span className="bg-[#FF6B02] rounded-[5px] text-[#FFF] text-[12px] font-extrabold px-2 pt-[2px] pb-[2px] ml-[20px]">
                        {item?.discount ? item?.discount : 0 }{' '}
                          {(item?.discount_type ===
                          'Percentage' || item?.discount_type ===
                          '2')
                            ? '%'
                            : invoiceSetting
                                ?.currency_info
                                ?.code || 'BDT'}
                      </span>
                    </div>
                  </div>
                  <div className="table-content-data-details">
                    <div className="table-content-data-left grid grid-cols-[100px,1fr] gap-x-[5px] gap-y-[2px] ">
                      <div className="text-[#718096] text-[14px] font-medium font-nunito">
                        Category
                      </div>
                      <div className="text-[#2D3748] text-[14px] font-bold font-nunito">
                        :{' '}
                        {item?.category
                          ? item?.category?.name
                          : null}
                      </div>

                      <div className="text-[#718096] text-[14px] font-medium font-nunito">
                        Sub Category
                      </div>

                      <div className="text-[#2D3748] text-[14px] font-bold font-nunito">
                        :{' '}
                        {item?.sub_category
                          ? item?.sub_category?.name
                          : null}
                      </div>


                      <div className="text-[#718096] text-[14px] font-medium font-nunito">
                        Brand
                      </div>
                      <div className="text-[#2D3748] text-[14px] font-bold font-nunito">
                        :{' '}
                        {item?.brands
                          ? item?.brands?.name
                          : null}
                      </div>

                      <div
                        className={`${
                          item?.current_stock === 0
                            ? 'text-[#F00000]'
                            : 'text-[#718096]'
                        }  text-[14px] font-medium font-nunito`}
                      >
                        {item?.current_stock === 0
                          ? 'Stock Out'
                          : 'Stock In'}
                      </div>
                      <div className="text-[#2D3748] text-[14px] font-bold font-nunito">
                        : {formatNumber(item.current_stock)}{' '}
                        {item?.unit_id
                          ? item?.unit?.name
                          : null}
                      </div>


                    </div>
                    <div className="table-content-data-left grid grid-cols-[100px,1fr] gap-x-[5px] gap-y-[2px] ">
                      <div className="text-[#718096] text-[14px] font-medium font-nunito">
                        Unit
                      </div>
                      <div className="text-[#2D3748] text-[14px] font-bold font-nunito">
                        :{' '}
                        {item?.unit_id
                          ? item?.unit?.name
                          : null}
                      </div>

                      <div className="text-[#718096] text-[14px] font-medium font-nunito">
                        Purchase price
                      </div>
                      <div className="text-[#2D3748] text-[14px] font-bold font-nunito">
                        :{' '}
                        {formatNumber(item?.purchase_price)}{' '}
                        {invoiceSetting?.currency_info?.code
                          ? invoiceSetting?.currency_info
                              ?.code
                          : 'BDT'}
                      </div>

                      <div className="text-[#718096] text-[14px] font-medium font-nunito">
                        Retail price
                      </div>
                      <div className="text-[#2D3748] text-[14px] font-bold font-nunito">
                        : {formatNumber(item?.retails_price)}{' '}
                        {invoiceSetting?.currency_info?.code
                          ? invoiceSetting?.currency_info
                              ?.code
                          : 'BDT'}
                      </div>


                      <div className="text-[#718096] text-[14px] font-medium font-nunito">
                        Wholesale price
                      </div>
                      <div className="text-[#2D3748] text-[14px] font-bold font-nunito">
                        :{' '}
                        {formatNumber(item?.wholesale_price)}{' '}
                        {invoiceSetting?.currency_info?.code
                          ? invoiceSetting?.currency_info
                              ?.code
                          : 'BDT'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="">
                <Link className="bg-[#407BFF] text-[12px] text-[#FFF] font-nunito font-bold rounded-[5px] px-[8px] py-[4px] hover:text-[#FFF]" to={`/products/${item.id}`}><span>View Details</span></Link>
              </div>
            </div>
          );
        })}
    </>
  );
}

export default MostSellingProducts