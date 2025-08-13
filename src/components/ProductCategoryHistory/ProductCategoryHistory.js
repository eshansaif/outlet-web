import React, { useEffect, useRef, useState } from 'react';
import ContentLayout from "../../layout/ContentLayout";

import searchIcons from "./../../assets/images/search-icon.png";
import pdfIcon from "./../../assets/images/pdf-Icon.png";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { formatPrice } from "../../utils/Common";
import jsPDF from 'jspdf';
import Pagination from '../../utils/pagination';
import ProductCategoryHistoryDetails from '../../pages/ProductCategoryHistoryDetails/ProductCategoryHistoryDetails';
import ProductHistoryItem from '../Invoice/ProductHistoryItem';
import ProductMostHistoryItems from '../Invoice/ProductMostHistoryItems';
import ProductDateWiseItem from '../Invoice/ProductDateWiseItem';
import { AiOutlineSearch } from 'react-icons/ai';
import ProductCategoryDateWiseDetails from '../../pages/ProductCategoryHistoryDetails/ProductCategoryDateWiseDetails';
import { useLocation } from 'react-router-dom';
import Swal from "sweetalert2";

const BASE_URL = process.env.REACT_APP_ROOT_URL;
const ProductCategoryHistory = () => {
  const perPage = 20;
  useEffect(() => {
    window.scrollTo(0, 100);
  }, []);
  const [period, setPeriod] = useState("daily");
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [toggle, setToggle] = useState(true);
  const [activeTab, setActiveTab] = useState("daily");
  const [allFetchedData, setAllFetchedData] = useState([]);
  const [allApiData, setAllApiData] = useState([]);
  const [mostHistoryData, setMostHistoryData] = useState([]);
  const [mostAllHistoryData, updateMostAllApiData] = useState([]);
  const [dateWiseData, updateDateWiseData] = useState([]);
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("token");
  const [showPdf, setShowPdf] = useState(false);
  const [reportBtn, setReportBtn] = useState(true);
  const [currentTotal, setCurrentTotal] = useState([]);
  const [currentDateData, setCurrentDateData] = useState(0);
  const [allDateWiseData, setAllDateWiseData] = useState([]);
  const [currentMostTotal, setMostCurrentTotal] = useState(0);
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const loadingCallback = (loading) => {
    setLoading(loading);
  };

  //---------------------
  const location = useLocation();
  const [hasPermission, setHasPermission] = useState(false);
  useEffect(() => {
    const employeeApiResponse = localStorage.getItem("employee");

    if (!employeeApiResponse) {
      setHasPermission(true);
      return; // Exit useEffect early
    }

    if (employeeApiResponse) {
      // Parse the employee data from local storage
      const employeeData = JSON.parse(employeeApiResponse);

      // Get the "Exporter" feature from the employee's role features
      const analyticsFeature = employeeData.role.features.find(
        (feature) => feature.name === "Analytics"
      );

      // Check if the "Exporter" feature and "Visible" option are both active
      if (analyticsFeature && analyticsFeature.status === 1) {

        // Grant access based on the route and permissions
        if (location.pathname === "/product-report-history") {
          setHasPermission(true);
          return; // Exit useEffect if permission is granted
        }
      }
      setHasPermission(false);
      // If no permission, navigate to dashboard first
      navigate("/dashboard", { replace: true });
      setTimeout(() => {
        Swal.fire({
          icon: "error",
          title: "Permission Denied",
          text: "You do not have permission for this feature.",
        });
      }, 100);
    }
    // If not an employee, the useEffect gets skipped
  }, [navigate, location]);
  //---------------------

  const handleTabClick = (index) => {
    setReportBtn(true);
    setActiveTab(index);

  };

  const handleSearch = () => {
    console.log("Search clicked");
  };

  const handleChangeTable = () => {
    setToggle((val) => !val);
  };

  const [searchFilter, setSearchFilter] = useState({
    keyword: ''
  })


  useEffect(() => {
    setStartDate(new Date());
    setEndDate(new Date());
  }, []);
  const categoryDetailsRef = useRef(null);
  //get product report data
  const getCategoryReport = (interval, page) => {
    loadingCallback(true);
    axios
      .get(
        `${process.env.REACT_APP_API_URL}product-report-list?interval=${interval}&page=${page}&limit=${perPage}`,
        {
          headers: {
            authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        if (response.data.success) {
          loadingCallback(false);
          //whole sale report api
          const fetchedDatas = response.data;
          setAllApiData(fetchedDatas);
          //main data in api
          const fetchedData = response.data.data.data;
          setAllFetchedData(fetchedData);
          setCurrentTotal(fetchedData.length);

        }
      })
      .catch((error) => {
        console.log(error);
        loadingCallback(false);
        if (error?.response?.status === 401) {
          localStorage.clear();
          localStorage.setItem("token", false);
          localStorage.setItem("isPinVerify", false);
          navigate("/login");
        }
      });
  };
  //get most sale product report data
  const getMostCategoryReport = (interval, start, end) => {
    loadingCallback(true);
    axios
      .get(
        `${process.env.REACT_APP_API_URL}most-selling-product-report-list?interval=${interval}`,
        {
          headers: {
            authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        if (response.data.success) {
          loadingCallback(false);
          const fetchedData = response.data.data.data;
          updateMostAllApiData(response.data)
          setMostHistoryData(fetchedData);
          setMostCurrentTotal(fetchedData.length);
        }
      })
      .catch((error) => {
        console.log(error);
        loadingCallback(false);
        if (error?.response?.status === 401) {
          localStorage.clear();
          localStorage.setItem("token", false);
          localStorage.setItem("isPinVerify", false);
          navigate("/login");
        }
      });
  };

  const handleSearchgetCategoryReport = (interval, page) => {
    loadingCallback(true);
    const data = {
      keyword: searchFilter.keyword
    }
    axios
      .post(
        `${process.env.REACT_APP_API_URL}product-report-search?interval=${interval}&page=${page}&limit=${perPage}`,{
          keyword: data.keyword
        },
        {
          headers: {
            authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        if (response.data.success) {
          loadingCallback(false);
          //whole sale report api
          const fetchedDatas = response.data;
          setAllApiData(fetchedDatas);
          //main data in api
          const fetchedData = response.data.data.data;
          setAllFetchedData(fetchedData);
          setCurrentTotal(fetchedData.length);

        }
      })
      .catch((error) => {
        console.log(error);
        loadingCallback(false);
        if (error?.response?.status === 401) {
          localStorage.clear();
          localStorage.setItem("token", false);
          localStorage.setItem("isPinVerify", false);
          navigate("/login");
        }
      });
  };
  //get most sale product report data
  const handleSearchgetMostCategoryReport = (interval, page) => {
    loadingCallback(true);
    const data = {
      keyword: searchFilter.keyword
    }
    axios
      .post(
        `${process.env.REACT_APP_API_URL}product-mostselling-search?interval=${interval}&page=${page}&limit=${perPage}`,{
          keyword: data.keyword
        },
        {
          headers: {
            authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        if (response.data.success) {
          loadingCallback(false);
          const fetchedData = response.data.data.data;
          updateMostAllApiData(response.data)
          setMostHistoryData(fetchedData);
          setMostCurrentTotal(fetchedData.length);
        }
      })
      .catch((error) => {
        console.log(error);
        loadingCallback(false);
        if (error?.response?.status === 401) {
          localStorage.clear();
          localStorage.setItem("token", false);
          localStorage.setItem("isPinVerify", false);
          navigate("/login");
        }
      });
  };
  //get date wise product report//
  const getDateWiseProduct = (startDate, endDate, page) => {
    loadingCallback(true);
    const perPage = 500;
    axios
      .post(
        `${process.env.REACT_APP_API_URL}date-wise-product-report-list?page=${page}&limit=${perPage}`, {
        start_date: startDate,
        end_date: endDate
      },
        {
          headers: {
            authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        if (response.data.success) {
          loadingCallback(false);
          const fetchedData = response.data.data.data;
          setAllDateWiseData(response.data)
          updateDateWiseData(fetchedData);
          setCurrentDateData(fetchedData.length);
        }
      })
      .catch((error) => {
        console.log(error);
        loadingCallback(false);
        if (error?.response?.status === 401) {
          localStorage.clear();
          localStorage.setItem("token", false);
          localStorage.setItem("isPinVerify", false);
          navigate("/login");
        }
      });
  }
  const onPageChange = (page) => {
    setCurrentPage(page);
  };
  const handleReportButton = () => {
    setReportBtn(false);
    //calling date wise data
    getDateWiseProduct(startDate, endDate, currentPage);
    //calling most date wise data
    // getMostDateWiseCategoryData(startDate, endDate, currentPage);

  }

  useEffect(() => {
    if(searchFilter.keyword){
      handleSearchgetCategoryReport(activeTab, currentPage);
      handleSearchgetMostCategoryReport(activeTab, currentPage);
    }
    else{
      if(hasPermission){
        getCategoryReport(activeTab, currentPage);
        getMostCategoryReport(activeTab, currentPage);
      }
    }
  }, [activeTab, currentPage, searchFilter,hasPermission]);

  // selected category items
  const [selectAllChecked, setSelectAllChecked] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);

  const handleSelectAllChange = () => {
    setSelectAllChecked(!selectAllChecked);
  };
  const handleItemSelect = (itemId) => {
    setSelectedItems((prevSelectedItems) => {
      if (prevSelectedItems.includes(itemId)) {
        return prevSelectedItems.filter((selectedId) => selectedId !== itemId);
      } else {
        return [...prevSelectedItems, itemId];
      }
    });
  };


  const originalContents = document.body.innerHTML;
  window.onafterprint = () => {
    document.body.innerHTML = originalContents;
    window.location.reload();
  };

  //printing pdf//
  const handlePrintPdf = (elementId) => {
    window.html2canvas = html2canvas;
    const pdf = new jsPDF('p', 'mm', 'a4');
    const content = document.createElement('div');


    if (selectedItems.length > 0) {
      const titleDiv = document.createElement('div');
      titleDiv.style.display = 'grid';
      titleDiv.style.backgroundColor='#000232';
      titleDiv.style.color='#fff';
      titleDiv.style.gridTemplateColumns = '1fr 1fr 1fr 1fr 1fr  1fr';
      titleDiv.style.borderBottom = '1px solid #000';
      titleDiv.style.paddingBottom = '5px';
      titleDiv.style.marginBottom = '10px';
      titleDiv.innerHTML = `
        <div style="display : hidden;"></div>
        <div style="text-align: left;">Date/Time</div>
        <div style="text-align: center;">Product Name</div>
        <div style="text-align: center;">Category Name</div>
        <div style="text-align: center;">Customer</div>
        <div style="text-align: right;">Total</div>
      `;

      content.appendChild(titleDiv);

      // If there are selected items, filter and include only those
      if (reportBtn === true) {
        selectedItems.forEach((itemId) => {
          const selectedItemContent = document.getElementById(`categoryProductHistoryItem-${itemId}`).cloneNode(true);
          // Remove checkboxes from the cloned content
          const checkboxes = selectedItemContent.querySelectorAll('input[type="checkbox"]');
          checkboxes.forEach((checkbox) => {
            checkbox.parentNode.removeChild(checkbox);
          });
          content.appendChild(selectedItemContent);
        });
      } else if (reportBtn === false) {
        selectedItems.forEach((itemId) => {
          const selectedItemContent = document.getElementById(`categoryProductDateWiseItem-${itemId}`).cloneNode(true);
          // Remove checkboxes from the cloned content
          const checkboxes = selectedItemContent.querySelectorAll('input[type="checkbox"]');
          checkboxes.forEach((checkbox) => {
            checkbox.parentNode.removeChild(checkbox);
          });
          content.appendChild(selectedItemContent);
        });
      }
    } else {
      // If no items are selected, include all items
      const allItems = document.querySelectorAll('.product-category-history-item');
      allItems.forEach((item) => {
        const clonedItem = item.cloneNode(true);
        // Remove checkboxes from the cloned content
        const checkboxes = clonedItem.querySelectorAll('input[type="checkbox"]');
        checkboxes.forEach((checkbox) => {
          checkbox.parentNode.removeChild(checkbox);
        });
        content.appendChild(clonedItem);
      });
    }

    // pdf.html(content, {
    //   html2canvas: {
    //     scale: 0.285,
    //   },
    //   margin: [6, 5, 6, 5],
    //   width: 700,
    //   windowWidth: 700,
    //   callback: () => {
    //     pdf.save('Product_history_details.pdf');
    //   },
    // });
    const printContents = document.getElementById(elementId).innerHTML;
    document.body.innerHTML = printContents;
    window.print();
  };

  const shouldRenderPagination = allApiData?.data?.total != currentTotal && allApiData?.data?.total > perPage;
  const shouldRenderPaginationForMostSale = mostAllHistoryData?.data?.total != currentMostTotal && mostAllHistoryData?.data?.total > perPage;
  const shouldRenderPaginationForDateWise = allDateWiseData?.data?.total != currentDateData && allDateWiseData?.data?.total > perPage;
  console.log(currentTotal)
  return (
    <>
      <div className={`${showPdf ? 'hidden' : 'block'}`}>
        <ContentLayout>
          {/* time period menu */}
          <div className="flex flex-row gap-[1%] pt-32 md:pt-0 pb-3 md:!pb-0 fixed md:static bg-[#EBF1FF] md:bg-transparent md:translate-x-0 top-0 left-0 pl-[30px] md:pl-0 w-full z-[9998]">
            <div
              onClick={() => handleTabClick("daily")}
              className={`mt-3 px-3 pt-3 border-b cursor-pointer text-[16px] font-bold font-lato ${activeTab === "daily"
                ? "border-[#407BFF] text-[#407BFF]"
                : "text-[#1C2F48] border-transparent"
                }`}
            >
              Daily
            </div>
            <div
              onClick={() => handleTabClick("weekly")}
              className={`mt-3 px-3 pt-3 border-b cursor-pointer text-[16px] font-bold font-lato ${activeTab === "weekly"
                ? "border-[#407BFF] text-[#407BFF]"
                : "text-[#1C2F48] border-transparent"
                }`}
            >
              Weekly
            </div>
            <div
              onClick={() => handleTabClick("monthly")}
              className={`mt-3 px-3 pt-3 border-b cursor-pointer text-[16px] font-bold font-lato ${activeTab === "monthly"
                ? "border-[#407BFF] text-[#407BFF]"
                : "text-[#1C2F48] border-transparent"
                }`}
            >
              Monthly
            </div>
            <div
              onClick={() => handleTabClick("yearly")}
              className={`mt-3 px-3 pt-3 border-b cursor-pointer text-[16px] font-bold font-lato ${activeTab === "yearly"
                ? "border-[#407BFF] text-[#407BFF]"
                : "text-[#1C2F48] border-transparent"
                }`}
            >
              Yearly
            </div>
          </div>

          {/* filter and report section */}
          <div className="bg-white rounded-3xl mt-3 font-nunito p-[26px] grid grid-cols-1 gap-y-4 md:gap-y-0 md:gap-x-4 md:grid-cols-12 justify-between items-center">
            {/* card */}
            <div className="shadow-[0_0_5px_rgba(0,0,0,0.1)] w-full col-span-3 items-stretch bg-[#FF7A00] text-white flex justify-between py-7 px-3 rounded-2xl">
              <div className="space-y-1">
                <p className="font-semibold text-xl">
                  {formatPrice(allApiData?.total_sold_amount?allApiData?.total_sold_amount:0)} <sub className="text-xs font-extralight ml-1">Tk</sub>
                </p>
                <p className="text-xs font-normal">Product Sale Report</p>
              </div>
            </div>
            {/* date pickers */}
            <div className="flex justify-between w-full col-span-7 items-center mt-[12px] md:mt-0 flex-col md:flex-row font-nunito gap-4">
              <div className="relative border-[#C1CFEF] py-2.5 border w-full flex-1 rounded-xl">
                <DatePicker
                  selected={startDate}
                  onChange={(date) => setStartDate(date)}
                  dateFormat="dd/MM/yyyy"
                  className="w-full px-2 focus:outline-none"
                />
                <span className="bg-white absolute left-2 font-semibold px-1 text-xs top-0 text-[#102048] translate-y-[-50%]">
                  Start Date
                </span>
                {/* <span className={`${startDate && startDate.toLocaleDateString() === "DD / MM / YYYY" ? "text-[#91919F]" : "text-[#232324]"} absolute left-[6px] px-1  text-sm lg:text-base bg-white`}>
              {startDate && startDate.toLocaleDateString()}
            </span> */}
              </div>
              <div className="relative border-[#C1CFEF] py-2.5  border w-full flex-1 rounded-xl">
                <DatePicker
                  selected={endDate}
                  onChange={(date) => setEndDate(date)}
                  dateFormat="dd/MM/yyyy"
                  className="w-full px-2 focus:outline-none"
                />
                <span className="bg-white absolute left-2 px-1 font-semibold text-xs top-0 text-[#102048] translate-y-[-50%]">
                  End Date
                </span>
                {/* <span className={`${endDate && endDate.toLocaleDateString() === "DD / MM / YYYY" ? "text-[#91919F]" : "text-[#232324]"} absolute bg-white text-sm lg:text-base left-[6px] px-1`}>
              {endDate && endDate.toLocaleDateString()}
            </span> */}
              </div>
            </div>
            {/* filter button */}
            <button onClick={() => handleReportButton()} className=" bg-[#034AFF] cursor-pointer col-span-2 font-nunito text-white rounded-xl px-3 xl:px-5 py-2 text-md">
              Report
            </button>
          </div>
          {/* main content */}

          {reportBtn ? (<div>
            <div className="bg-white rounded-3xl font-nunito mt-4 p-[26px]">
              <div className="flex justify-between items-center">
                {/* section title & switch,search & pdf button*/}
                <div className="flex gap-3 items-center">
                  {/* section title */}
                  <h2 className="text-xl font-semibold">
                    Invoice Base  Product Sale Report History
                  </h2>
                  {/* switch button */}
                  <div
                    className="cursor-pointer transform hover:scale-110 duration-200"
                    onClick={handleChangeTable}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM17.85 14.1C17.81 14.19 17.76 14.27 17.69 14.34L14.65 17.38C14.5 17.53 14.31 17.6 14.12 17.6C13.93 17.6 13.74 17.53 13.59 17.38C13.3 17.09 13.3 16.61 13.59 16.32L15.35 14.56H6.85C6.44 14.56 6.1 14.22 6.1 13.81C6.1 13.4 6.44 13.06 6.85 13.06H17.16C17.26 13.06 17.35 13.08 17.45 13.12C17.63 13.2 17.78 13.34 17.86 13.53C17.92 13.71 17.92 13.92 17.85 14.1ZM17.15 10.93H6.85C6.75 10.93 6.65 10.91 6.56 10.87C6.38 10.79 6.23 10.65 6.15 10.46C6.07 10.28 6.07 10.07 6.15 9.89C6.19 9.8 6.24 9.72 6.31 9.65L9.35 6.61C9.64 6.32 10.12 6.32 10.41 6.61C10.7 6.9 10.7 7.38 10.41 7.67L8.66 9.43H17.16C17.57 9.43 17.91 9.77 17.91 10.18C17.91 10.59 17.57 10.93 17.15 10.93Z"
                        fill="#407BFF"
                      />
                    </svg>
                  </div>
                </div>
                {/* switch,search & pdf button */}
                <div className="flex gap-3 items-center">
                  {/* <div
                    onClick={() => handleReportButton()}
                    className="bg-[#EBF1FF] rounded-full w-[34px] h-[34px] flex items-center justify-center cursor-pointer transform hover:scale-110 duration-200"
                  >
                    <img className="w-[20px]" src={searchIcons} alt="searchIcon" />
                  </div> */}
                  <div className="flex relative w-[95%]">
                    <input
                        autoFocus
                        type="text"
                        className="bg-[#E5EDFF] rounded-[11px] w-[100%] pt-[14px] pr-[45px] pl-[35px] pb-[12px] placeholder:text-[#91919F] placeholder:text-[14px] focus:outline-none"
                        placeholder="Search Transaction"
                        onChange={(e) => setSearchFilter({...searchFilter, keyword: e.target.value})}
                    />
                    <div className="absolute top-[17px] left-[10px]">
                        <AiOutlineSearch className="text-base text-[#407BFF] font-bold"></AiOutlineSearch>
                    </div>

                    <div className="absolute top-[17px]  right-[10px]">
                        <div
                            // ref={menuRef}
                            // ref={buttonRef}
                            // onClick={handleButtonClick}
                            className=" relative flex flex-col items-center">
                            <svg  xmlns="http://www.w3.org/2000/svg"  width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M0.83268 12.6665C0.83268 12.3932 1.05935 12.1665 1.33268 12.1665L8.66602 12.1665C8.93935 12.1665 9.16602 12.3932 9.16602 12.6665C9.16602 12.9398 8.93935 13.1665 8.66602 13.1665L1.33268 13.1665C1.05935 13.1665 0.83268 12.9398 0.83268 12.6665Z" fill="#102048" />
                                <path d="M10.8327 12.6665C10.8327 12.3932 11.0594 12.1665 11.3327 12.1665L14.666 12.1665C14.9393 12.1665 15.166 12.3932 15.166 12.6665C15.166 12.9398 14.9393 13.1665 14.666 13.1665L11.3327 13.1665C11.0594 13.1665 10.8327 12.9398 10.8327 12.6665Z" fill="#102048" />
                                <path d="M0.832684 8C0.832684 7.72667 1.05935 7.5 1.33268 7.5L4.66602 7.5C4.93935 7.5 5.16602 7.72667 5.16602 8C5.16602 8.27333 4.93935 8.5 4.66602 8.5L1.33268 8.5C1.05935 8.5 0.832684 8.27333 0.832684 8Z" fill="#102048" />
                                <path d="M6.83268 8C6.83268 7.72667 7.05935 7.5 7.33268 7.5L14.666 7.5C14.9393 7.5 15.166 7.72667 15.166 8C15.166 8.27333 14.9393 8.5 14.666 8.5L7.33268 8.5C7.05935 8.5 6.83268 8.27333 6.83268 8Z" fill="#102048" />
                                <path d="M0.83268 3.3335C0.83268 3.06016 1.05935 2.8335 1.33268 2.8335L8.66602 2.8335C8.93935 2.8335 9.16602 3.06016 9.16602 3.3335C9.16602 3.60683 8.93935 3.8335 8.66602 3.8335L1.33268 3.8335C1.05935 3.8335 0.83268 3.60683 0.83268 3.3335Z" fill="#102048" />
                                <path d="M10.8327 3.3335C10.8327 3.06016 11.0594 2.8335 11.3327 2.8335L14.666 2.8335C14.9393 2.8335 15.166 3.06016 15.166 3.3335C15.166 3.60683 14.9393 3.8335 14.666 3.8335L11.3327 3.8335C11.0594 3.8335 10.8327 3.60683 10.8327 3.3335Z" fill="#102048" />
                                <path d="M8.16602 4.66667L8.16602 2C8.16602 1.72667 8.39268 1.5 8.66602 1.5C8.93935 1.5 9.16602 1.72667 9.16602 2L9.16602 4.66667C9.16602 4.94 8.93935 5.16667 8.66602 5.16667C8.39268 5.16667 8.16602 4.94 8.16602 4.66667Z" fill="#102048" />
                                <path d="M8.16602 14.0002L8.16602 11.3335C8.16602 11.0602 8.39268 10.8335 8.66602 10.8335C8.93935 10.8335 9.16602 11.0602 9.16602 11.3335L9.16602 14.0002C9.16602 14.2735 8.93935 14.5002 8.66602 14.5002C8.39268 14.5002 8.16602 14.2735 8.16602 14.0002Z" fill="#102048" />
                                <path d="M6.83398 9.33317L6.83398 6.6665C6.83398 6.39317 7.06065 6.1665 7.33398 6.1665C7.60732 6.1665 7.83398 6.39317 7.83398 6.6665L7.83398 9.33317C7.83398 9.6065 7.60732 9.83317 7.33398 9.83317C7.06065 9.83317 6.83398 9.6065 6.83398 9.33317Z" fill="#102048" />

                            </svg>
                        </div>
                    </div>
                    {/* {showNavMenu && (
                        <div ref={menuRef} className="absolute z-50  w-[230px] shadow-sm left-[35px] top-[50px] bg-[#FFF] border-1 border-solid p-3 rounded-[10px]">
                            <div onClick={(e)=> setSearchFilter({...searchFilter, categoryId: (!searchFilter.categoryId)})}className="border-b-[1px] text-center text-sm border-solid  border-[#E7EBF4] py-[8px] font-nunito grid grid-cols-5 items-start">
                                <div className=''>
                                    <input
                                        type="checkbox"
                                        checked={searchFilter.categoryId}
                                        onChange={(e)=>setSearchFilter({...searchFilter, categoryId: (!searchFilter.categoryId)})}
                                        // className="bg-[#E5EDFF] p-3 "
                                    />
                                </div>
                                <div className="">
                                    <p className=" text-[#000] font-[500] ps-2 text-xs">Category</p>
                                </div>
                            </div>
                            <div onClick={(e)=> setSearchFilter({...searchFilter, subCategoryId: (!searchFilter.subCategoryId)})}className="border-b-[1px] text-center text-sm border-solid  border-[#E7EBF4] py-[8px] font-nunito grid grid-cols-5 items-start">
                                <div className=''>
                                    <input
                                        type="checkbox"
                                        checked={searchFilter.subCategoryId}
                                        onChange={(e)=>setSearchFilter({...searchFilter, subCategoryId: (!searchFilter.subCategoryId)})}
                                        // className="bg-[#E5EDFF] p-3 "
                                    />
                                </div>
                                <div className="">
                                    <p className=" text-[#000] whitespace-nowrap font-[500] ps-2 text-xs">Sub Category</p>
                                </div>
                            </div>
                            <div onClick={(e)=> setSearchFilter({...searchFilter, unitId: (!searchFilter.unitId)})}className="border-b-[1px] text-center text-sm border-solid  border-[#E7EBF4] py-[8px] font-nunito grid grid-cols-5 items-start">
                                <div className=''>
                                    <input
                                        type="checkbox"
                                        checked={searchFilter.unitId}
                                        onChange={(e)=>setSearchFilter({...searchFilter, unitId: (!searchFilter.unitId)})}
                                        // className="bg-[#E5EDFF] p-3 "
                                    />
                                </div>
                                <div className="">
                                    <p className=" text-[#000] font-[500] ps-2 text-xs">Unit</p>
                                </div>
                            </div>
                            <div onClick={(e)=> setSearchFilter({...searchFilter, brandId: (!searchFilter.brandId)})} className="border-b-[1px] text-center text-sm border-solid  border-[#E7EBF4] py-[8px] font-nunito grid grid-cols-5 items-start">
                                <div className=''>
                                    <input
                                        type="checkbox"
                                        checked={searchFilter.brandId}
                                        onChange={(e)=>setSearchFilter({...searchFilter, brandId: (!searchFilter.brandId)})}
                                        // className="bg-[#E5EDFF] p-3 "
                                    />
                                </div>
                                <div className="">
                                    <p className=" text-[#000] font-[500] ps-2 text-xs">Brand</p>
                                </div>
                            </div>
                            <div className="flex justify-between w-full col-span-3 items-center pt-[10px] md:mt-0 flex-col md:flex-row font-nunito gap-4">
                                <div onClick={(e)=> setSearchFilter({...searchFilter, stockIn: (!searchFilter.stockIn)})} className={`relative ${ searchFilter.stockIn? 'bg-[#407BFF] cursor-pointer text-white' : 'bg-gray-100'}  border-gray-100 py-1 border w-full flex-1 rounded-xl`}>
                                    <p className="w-full text-[13px] cursor-pointer text-center">Stock In</p>
                                </div>
                                <div onClick={(e)=> setSearchFilter({...searchFilter, stockOut: (!searchFilter.stockOut)})} className={`relative ${ searchFilter.stockOut? 'bg-[#407BFF] cursor-pointer text-white' : 'bg-gray-100'}  border-gray-100 py-1 border w-full flex-1 rounded-xl`}>
                                    <p className="w-full text-[13px] cursor-pointer text-center ">Stock Out</p>
                                </div>
                            </div>
                            <div>
                                <p className="p-2 text-md">Date</p>
                                <div className="flex justify-between w-full col-span-3 items-center mt-[5px] md:mt-0 flex-col md:flex-row font-nunito gap-4">
                                    <div className="relative border-[#C1CFEF] py-1 border w-full flex-1 rounded-xl">
                                        <DatePicker
                                        selected={searchFilter.startDate}
                                        onChange={(date) => setSearchFilter({...searchFilter, startDate: date})}
                                        dateFormat="dd/MM/yyyy"
                                        placeholderText="00/00/00"
                                        className="w-full px-2 text-xs focus:outline-none"
                                        />
                                          <span className="bg-white absolute left-2 font-semibold px-1 text-[8px] top-0 text-[#102048] translate-y-[-50%]">
                                            Start Date
                                        </span>
                                    </div>
                                    <div className="relative border-[#C1CFEF] py-1 border w-full flex-1 rounded-xl">
                                        <DatePicker
                                        selected={searchFilter.endDate}
                                        onChange={(date) => setSearchFilter({...searchFilter, endDate: date})}
                                        dateFormat="dd/MM/yyyy"
                                        className="w-full px-2 text-xs focus:outline-none"
                                        />
                                          <span className="bg-white absolute left-2 font-semibold px-1 text-[8px] top-0 text-[#102048] translate-y-[-50%]">
                                            End Date
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )} */}
                  </div>
                  <div
                    onClick={() => handlePrintPdf('productSaleHistory')}
                    className="bg-[#EBF1FF] rounded-full w-[34px] h-[34px] flex items-center justify-center cursor-pointer transform hover:scale-110 duration-200"
                  >
                    <img className="w-[16px]" src={pdfIcon} alt="pdfIcon" />

                  </div>
                </div>
              </div>

              {/* table with 6 columns*/}
              {
                toggle && <div>
                  <div className="select-all-checkbox flex mt-2">
                    <input
                      type="checkbox"
                      checked={selectAllChecked}
                      onChange={handleSelectAllChange}
                    />
                    <p className='text-[14px]  px-2 font-bold'> Select All </p>
                  </div>
                  <div className="grid text-center text-[14px] mt-8 py-[8px] font-nunito font-bold text-[#000232] grid-cols-6 border-b-[1px] border-[#E7EBF4] ">
                    <div className='text-left'>Check Products</div>
                    <div className="">Date/Time </div>
                    <div>Product Name</div>
                    <div>Category Name</div>
                    <div>Customer</div>
                    <div className="text-right">Total</div>
                  </div>
                  <div>
                    {allFetchedData.map((cData, index) => {
                      return <ProductHistoryItem
                        categoryData={cData}
                        tabActive={activeTab}
                        key={index}
                        selectAllChecked={selectAllChecked}
                        currentPage={currentPage}
                        onSelect={handleItemSelect}

                      />;
                    })}
                    {shouldRenderPagination && (
                      // {invoiceData.length > 2 && (
                      <Pagination
                        // currentPage={invoiceList.current_page}
                        lastPage={allApiData.data.last_page}
                        currentPage={currentPage}
                        //lastPage={10}
                        onPageChange={onPageChange}
                      />
                    )}
                  </div>

                </div>
              }
              {/* table with 4 columns*/}
              {
                !toggle && <>
                  <div className="grid text-center text-[14px] mt-8 py-[8px] font-nunito font-bold text-[#000232] grid-cols-4 border-b-[1px] border-[#E7EBF4]">
                    <div className="text-left">Product Name</div>
                    <div>Total Sale Unit</div>
                    <div>Total Purchase Unit</div>
                    <div className="text-right">Total Sale Amount</div>
                  </div>
                  {mostHistoryData.map((mData, index) => {
                    return <ProductMostHistoryItems
                      categoryMostDataHistory={mData}
                      tabActive={activeTab}
                      key={index}

                    />;
                  })}
                  {shouldRenderPaginationForMostSale && (
                    // {invoiceData.length > 2 && (
                    <Pagination
                      // currentPage={invoiceList.current_page}
                      lastPage={allApiData.data.last_page}
                      currentPage={currentPage}
                      //lastPage={10}
                      onPageChange={onPageChange}
                    />
                  )}

                </>
              }
            </div>
          </div>) :
            (<div>
              {/* date wise product item */}

              <div className="bg-white rounded-3xl font-nunito mt-4 p-[26px]">
                <div className="flex justify-between items-center">
                  {/* section title & switch,search & pdf button*/}
                  <div className="flex gap-3 items-center">
                    {/* section title */}
                    <h2 className="text-xl font-semibold">
                      Product Sale Date Wise
                    </h2>
                    {/* switch button */}
                    <div
                      className="cursor-pointer transform hover:scale-110 duration-200"
                      onClick={handleChangeTable}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="26"
                        height="26"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM17.85 14.1C17.81 14.19 17.76 14.27 17.69 14.34L14.65 17.38C14.5 17.53 14.31 17.6 14.12 17.6C13.93 17.6 13.74 17.53 13.59 17.38C13.3 17.09 13.3 16.61 13.59 16.32L15.35 14.56H6.85C6.44 14.56 6.1 14.22 6.1 13.81C6.1 13.4 6.44 13.06 6.85 13.06H17.16C17.26 13.06 17.35 13.08 17.45 13.12C17.63 13.2 17.78 13.34 17.86 13.53C17.92 13.71 17.92 13.92 17.85 14.1ZM17.15 10.93H6.85C6.75 10.93 6.65 10.91 6.56 10.87C6.38 10.79 6.23 10.65 6.15 10.46C6.07 10.28 6.07 10.07 6.15 9.89C6.19 9.8 6.24 9.72 6.31 9.65L9.35 6.61C9.64 6.32 10.12 6.32 10.41 6.61C10.7 6.9 10.7 7.38 10.41 7.67L8.66 9.43H17.16C17.57 9.43 17.91 9.77 17.91 10.18C17.91 10.59 17.57 10.93 17.15 10.93Z"
                          fill="#407BFF"
                        />
                      </svg>
                    </div>
                  </div>
                  {/* switch,search & pdf button */}
                  <div className="flex gap-3 items-center">
                    <div
                      onClick={() => handleSearch()}
                      className="bg-[#EBF1FF] rounded-full w-[34px] h-[34px] flex items-center justify-center cursor-pointer transform hover:scale-110 duration-200"
                    >
                      <img className="w-[20px]" src={searchIcons} alt="searchIcon" />
                    </div>
                    <div
                      onClick={() => handlePrintPdf('productSaleHistory')}
                      className="bg-[#EBF1FF] rounded-full w-[34px] h-[34px] flex items-center justify-center cursor-pointer transform hover:scale-110 duration-200"
                    >
                      <img className="w-[16px]" src={pdfIcon} alt="pdfIcon" />

                    </div>
                  </div>
                </div>

                {/* table with 6 columns*/}
                {
                  toggle && <div>
                    <div className="select-all-checkbox flex mt-2">
                      <input
                        type="checkbox"
                        checked={selectAllChecked}
                        onChange={handleSelectAllChange}
                      />
                      <p className='text-[14px]  px-2 font-bold'> Select All </p>
                    </div>
                    <div className="grid text-center text-[14px] mt-8 py-[8px] font-nunito font-bold text-[#000232] grid-cols-6 border-b-[1px] border-[#E7EBF4] ">
                      <div className='text-left'>Check Products</div>
                      <div className="">Date/Time </div>
                      <div>Product Name</div>
                      <div>Category Name</div>
                      <div>Customer</div>
                      <div className="text-right">Total</div>
                    </div>
                    <div>
                      {dateWiseData.map((cData, index) => {
                        return <ProductDateWiseItem
                          categoryData={cData}
                          tabActive={activeTab}
                          key={index}
                          selectAllChecked={selectAllChecked}
                          currentPage={currentPage}
                          onSelect={handleItemSelect}

                        />;
                      })}

                    </div>
                    {shouldRenderPaginationForDateWise && (
                      // {invoiceData.length > 2 && (
                      <Pagination
                        // currentPage={invoiceList.current_page}
                        lastPage={allDateWiseData.data.last_page}
                        currentPage={currentPage}
                        //lastPage={10}
                        onPageChange={onPageChange}
                      />
                    )}
                  </div>
                }
                {/* table with 4 columns*/}
                {
                  !toggle && <>
                    <div className="grid text-center text-[14px] mt-8 py-[8px] font-nunito font-bold text-[#000232] grid-cols-4 border-b-[1px] border-[#E7EBF4]">
                      <div className="text-left">Product Name</div>
                      <div>Total Sale Unit</div>
                      <div>Total Purchase Unit</div>
                      <div className="text-right">Total Sale Amount</div>
                    </div>
                    {mostHistoryData.map((mData, index) => {
                      return <ProductMostHistoryItems
                        categoryMostDataHistory={mData} tabActive={activeTab} key={index} />;
                    })}
                    {shouldRenderPaginationForMostSale && (
                      // {invoiceData.length > 2 && (
                      <Pagination
                        // currentPage={invoiceList.current_page}
                        lastPage={allApiData.data.last_page}
                        currentPage={currentPage}
                        //lastPage={10}
                        onPageChange={onPageChange}
                      />
                    )}

                  </>
                }
              </div>
            </div>)}
          {/* loader */}
          {loading && (

            <div className="custom-loader-logo">
              {/* <BeatLoader color={"#123abc"} size={20} /> */}
              <img className="" src={`${process.env.REACT_APP_ROOT_URL + "/smallLogo.png"}`} alt='logo' />
            </div>
          )}

        </ContentLayout>
      </div>
      <div className={`${!showPdf ? 'hidden' : 'block'}`}>
        <div className='product-category-history-item' ref={categoryDetailsRef}>
          {reportBtn ?
            <>
              <ProductCategoryHistoryDetails
                detailsData={allFetchedData}
                fullApiData={allApiData}
                actTab={activeTab} />

            </> :
            <>
              <ProductCategoryDateWiseDetails
                detailsData={dateWiseData}
                fullApiData={allDateWiseData}
                actTab={activeTab} />

            </>


          }
        </div>

      </div>
    </>
  );
};

export default ProductCategoryHistory;