import React, { useContext, useEffect, useRef, useState } from "react";
import ContentLayout from "../../layout/ContentLayout";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import SelectBox from "../../forms/Select";
import SelectImei from "../../forms/SelectImei";
import { get, post } from "../../services/apiService";
import axios from "axios";
import Swal from "sweetalert2";
import { AiOutlineSearch } from "react-icons/ai";
import pdfIcon from "../../assets/images/pdf-Icon.png";
import ImeiReportHistory from "./imeiReportHistory";
import ImeiReportPrintPage from './ImeiReportPrintPage';
import { useReactToPrint } from "react-to-print";
import { RiMoneyDollarCircleLine } from "react-icons/ri";
import { AppContext } from '../../context/context.js';
import { useNavigate } from 'react-router-dom';
import { formatPrice } from "../../utils/Common";
import { MdPictureAsPdf } from "react-icons/md";
import ImeiReportPrintPageLandScape from "./ImeiReportPrintPageLandScape.js";
import { pdf } from "@react-pdf/renderer";

const ImeiReportPage = () => {
  const [activeTab, setActiveTab] = useState("daily");
  const [loading, setLoading] = useState(false);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [toggle, setToggle] = useState(true);
  const [reports, setReports] = useState([]);
  const [checkedAll, setCheckedAll] = useState(false);
  const [selectAllChecked, setSelectAllChecked] = useState(false);
  const [customerListSelect, setCustomerListSelect] = useState([]);
  const [vendorListSelect, setVendorListSelect] = useState([]);
  const [productListSelect, setProductListSelect] = useState([]);
  const [brandListSelect, setBrandListSelect] = useState([]);
  const [selected, setSelected] = useState("");
  const [showDatePickers, setShowDatePickers] = useState(false);
  const [stockInToggle, setStockInToggle] = useState(false);
  const [stockOutToggle, setStockOutToggle] = useState(false);
  const [printFilter, setPrintFilter] = useState({
    stock_type: "",
    start_date: "",
    end_date: "",
    customer_name: "",
    vendor_name: "",
    product_name: "",
    brand_name: "",
    imei: "",
    product_condition: "",
  });
  const [showError, setShowError] = useState();
  const [imei, setImei] = useState();
  const token = localStorage.getItem("token");
  const formatDate = (date) => {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };
  const navigate = useNavigate();

  const { state, isLoading, updateCustomerList, updateVendorLists, updateProductList, updateBrandList } = useContext(AppContext);

  // pdf functions
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: "IMEI/Serial Stock Report",
  });

  const productConditions = [
    { value: "intact", label: "Intact" },
    { value: "used", label: "Used" },
    { value: "damaged", label: "Damaged" },
    { value: "service", label: "Service" },
    { value: "client", label: "Client" }
  ]


  // const landScapeRef = useRef(null);
  const generatePdf = async () => {
    // Format the dates
    const formattedStartDate = formatDate(startDate);
    const formattedEndDate = formatDate(endDate);
    const doc = (
      <ImeiReportPrintPageLandScape
        reports={reports}
        startDate={formattedStartDate}
        endDate={formattedEndDate}
        // // dayCount={dayCount}
        // grandTotal={grandTotal}
      />
    );

    // Generate the PDF as a blob
    const pdfBlob = await pdf(doc).toBlob();

    // Create a URL for the blob and open it in a new tab
    const pdfUrl = URL.createObjectURL(pdfBlob);
    window.open(pdfUrl, "_blank");
  };

  const loadingCallback = (loading) => {
    setLoading(loading);
  };

  const handleSelectChange = (name, option) => {
    const { value, label } = option;

    if (name === "customer") {
      setSelected(value);
      setPrintFilter({ ...printFilter, customer_name: value });
    }

    if (name === "vendor") {
      setSelected(value);
      setPrintFilter({ ...printFilter, vendor_name: value });
    }

    if (name === "product") {
      setSelected(value);
      setPrintFilter({ ...printFilter, product_name: value });
    }

    if (name === "brand") {
      setSelected(value);
      setPrintFilter({ ...printFilter, brand_name: value });
    }

    //  setFormData((prevState) => ({...prevState,[name] : value}))
  };

  const handleStartDateChange = (date) => {
    setStartDate(date);
    setPrintFilter((prevFormData) => ({
      ...prevFormData,
      start_date: date,
      end_date: new Date(),
    }));
  };
  const handleEndDateChange = (date) => {
    setEndDate(date);
    setPrintFilter((prevFormData) => ({ ...prevFormData, end_date: date }));
  };

  useEffect(() => {}, [reports]);
  // due api request
  const handleReportClick = () => {
    console.log("printfilter ", printFilter);
    loadingCallback(true);
    axios
      .post(
        `${process.env.REACT_APP_API_URL}imei-serial-stock-report`,
        printFilter,
        {
          headers: {
            authorization: `Bearer ${token}`,
            "content-type": "application/json",
          },
        }
      )
      .then((res) => {
        loadingCallback(false);
        if (res.data.success) {
          setReports(res.data.data);
        }
        setTimeout(() => {
          setPrintFilter({
            stock_type: "",
            start_date: "",
            end_date: "",
            customer_name: "",
            vendor_name: "",
            product_name: "",
            imei: "",
            product_condition: ""
          });
          setStockInToggle(false);
          setStockOutToggle(false);
          setSearchFilter({
            ...searchFilter,
            stockOut: false,
            stockIn: false,
          });
          setImei("");
        }, 1000);
      })
      .catch((error) => console.log(error));
  };

  // select individual checkboxes
  const handleCheckboxChange = (index) => {
    const updatedChecksReport = [...reports];
    updatedChecksReport[index].completed =
      !updatedChecksReport[index].completed;
    setReports(updatedChecksReport);
    setSelectAllChecked(false);
  };

  // select all checkboxes
  const handleSelectAll = () => {
    const newData = reports.map((item) => ({
      ...item,
      completed: !selectAllChecked,
    }));
    setReports(newData);
    setSelectAllChecked(!selectAllChecked);
  };

  const handleCheckboxChangeForDatepicker = () => {
    setShowDatePickers(true);
    const today = new Date();
    setStartDate(today);
    setEndDate(today);

    // Update the printFilter with today's date
    setPrintFilter((prevState) => ({
      ...prevState,
      start_date: today,
      end_date: today,
    }));
  };

  // const [searchFilter, setSearchFilter] = useState({
  //   keyword: "",
  //   invoiceId: false,
  //   startDate: 0,
  //   stockIn: false,
  //   stockOut: false,
  //   endDate: new Date(),
  // });
  const [searchFilter, setSearchFilter] = useState({
    keyword: "",
    invoiceId: false,
    startDate: 0,
    endDate: new Date(),
  })
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 10;

  const [currentTotal, setCurrentTotal] = useState(0);
  const [customerData, setCustomerData] = useState([]);
  const { customerLists,invoiceSetting } = state;
  const [searchCustomerFilter, setSearchCustomerFilter] = useState({
    keyword: "",
  })
  const getCustomerList = (page) => {
    if (searchCustomerFilter.keyword !== "") {
      const reqData = { keyword: searchCustomerFilter.keyword };
      const data = {
        keyword: searchCustomerFilter.keyword,
      };
      loadingCallback(true);
      post(`search-customer?page=${page}&limit=${perPage}`, data, token)
        .then((response) => {
          loadingCallback(false);
          if (response.status === 200) {
            const listData = response.data.data;
            setCustomerData(response.data)
            setCurrentTotal(listData.length)
            setCustomerListSelect(listData);
            console.log("customer names after search", listData);
                          const transformedCustomerArray = listData.map(item => ({
                          id: item.id,
                          name: item.name,
                        }));
                        updateCustomerList(transformedCustomerArray)
          }
        })
        .catch((error) => {
          loadingCallback(false);
          console.log(error);
          localStorage.clear();
          localStorage.setItem("token", false);
          // Clear session and local storage
          localStorage.setItem("isPinVerify", false);
          console.log("error", error);
          navigate("/login");
        });
    } else {
      loadingCallback(true);
      get(`customer-lists?page=${page}&limit=${perPage}`, token)
        .then((response) => {
          loadingCallback(false);
          if (response.data.data) {
            const listData = response.data.data;
            const customerNames = response.data.data;
            setCustomerData(response.data)
            setCurrentTotal(listData.length)
            setCustomerListSelect(listData);
            console.log("customer names before search", listData);
              const transformedCustomerArray = listData.map(item => ({
              id: item.id,
              name: item.name,
            }));
            updateCustomerList(transformedCustomerArray)
          }
        })
        .catch((error) => {
          loadingCallback(false);
          console.log("Full error object:", error);

          if (error.response) {
            console.log("Error response data:", error.response.data);
            console.log("Error response status:", error.response.status);
            console.log("Error response headers:", error.response.headers);

            if (error.response.status === 401) {
              localStorage.clear();
              localStorage.setItem("token", false);
              localStorage.setItem("isPinVerify", false);
              navigate("/login");
            } else {
              // Other error handling based on status or data
              console.error("Other API Error:", error.response.data);
            }
          } else {
            // Handle errors without a response (e.g., network issues)
            console.error("Network or other error:", error.message);
          }
        });
    }
  };

  useEffect(() => {
     getCustomerList(currentPage);
  }, [currentPage, searchCustomerFilter]);

  const updateFilter = (key, value) => {
    setPrintFilter((prev)=>({
      ...prev,
      [key]:value

      })
    );
  }

  // const getProductList = (page) => {
  //   if (searchFilter.keyword !== "") {
  //     const reqData = { keyword: searchFilter.keyword };
  //     const data = {
  //       keyword: searchFilter.keyword,
  //     };
  //     loadingCallback(true);
  //     post(`search-product-v1?page=${page}&limit=${perPage}`, data, token)
  //       .then((response) => {
  //         loadingCallback(false);
  //         if (response.status === 200) {
  //           const listData = response.data.data;
  //           /* setProductData(response.data)
  //           setProductTotal(listData.length) */
  //           setProductListSelect(listData);
  //           console.log("product names after search", listData);

  //           /*             const transformedProductArray = listData.map(item => ({
  //                         id: item.id,
  //                         name: item.name,
  //                       }));
  //                       updateProductList(transformedProductArray) */
  //         }
  //       })
  //       .catch((error) => {
  //         loadingCallback(false);
  //         console.log(error);
  //         localStorage.clear();
  //         localStorage.setItem("token", false);
  //         localStorage.setItem("isPinVerify", false);
  //         console.log("error", error);
  //         navigate("/login");
  //       });
  //   } else {
  //     loadingCallback(true);
  //     get(`product?page=${page}&limit=${perPage}`, token)
  //       .then((response) => {
  //         loadingCallback(false);
  //         if (response.data.data) {
  //           const listData = response.data.data;
  //           /* setProductData(response.data)
  //           setProductTotal(listData.length) */
  //           setProductListSelect(listData);
  //           console.log("product names before search", listData);
  //           /*             const transformedProductArray = listData.map(item => ({
  //                         id: item.id,
  //                         name: item.name,
  //                       }));
  //                       updateProductList(transformedProductArray) */
  //         }
  //       })
  //       .catch((error) => {
  //         loadingCallback(false);
  //         console.log("Full error object:", error);

  //         if (error.response) {
  //           console.log("Error response data:", error.response.data);
  //           console.log("Error response status:", error.response.status);
  //           console.log("Error response headers:", error.response.headers);

  //           if (error.response.status === 401) {
  //             localStorage.clear();
  //             localStorage.setItem("token", false);
  //             localStorage.setItem("isPinVerify", false);
  //             navigate("/login");
  //           } else {
  //             // Other error handling based on status or data
  //             console.error("Other API Error:", error.response.data);
  //           }
  //         } else {
  //           // Handle errors without a response (e.g., network issues)
  //           console.error("Network or other error:", error.message);
  //         }
  //       });
  //   }
  // };

  const [searchProdFilter, setSearchProdFilter] = useState({
    keyword: "",
  })
  const [productData, setProductData] = useState([]);
  const [productTotal, setProductTotal] = useState(0);

  const getProductList = (page) => {
    if (searchProdFilter.keyword !== "") {
      const reqData = { keyword: searchProdFilter.keyword };
      const data = {
        keyword: searchProdFilter.keyword,
      }
      loadingCallback(true);
      post(`search-product-v1?page=${page}&limit=${perPage}`, data, token)
        .then((response) => {
          loadingCallback(false);
          if (response.status === 200) {
            const listData = response.data.data;
            setProductData(response.data)
            setProductTotal(listData.length)
            setProductListSelect(listData)
            console.log("product names after search", listData)

            const transformedProductArray = listData.map(item => ({
              id: item.id,
              name: item.name,
            }));
            updateProductList(transformedProductArray)
          }
        })
        .catch((error) => {
          loadingCallback(false);
          console.log(error);
          localStorage.clear();
          localStorage.setItem("token", false);
          localStorage.setItem("isPinVerify", false);
          console.log("error", error)
          navigate("/login");
        });
    } else {
      loadingCallback(true);
      get(`product?page=${page}&limit=${perPage}`, token)
        .then((response) => {
          loadingCallback(false);
          if (response.data.data) {
            const listData = response.data.data;
            setProductData(response.data)
            setProductTotal(listData.length)
            setProductListSelect(listData)
            console.log("product names before search", listData);
            const transformedProductArray = listData.map(item => ({
              id: item.id,
              name: item.name,
            }));
            updateProductList(transformedProductArray)
          }
        })
        .catch((error) => {
          loadingCallback(false);
          console.log("Full error object:", error);

          if (error.response) {
            console.log("Error response data:", error.response.data);
            console.log("Error response status:", error.response.status);
            console.log("Error response headers:", error.response.headers);

            if (error.response.status === 401) {
              localStorage.clear();
              localStorage.setItem("token", false);
              localStorage.setItem("isPinVerify", false);
              navigate("/login");
            } else {
              // Other error handling based on status or data
              console.error("Other API Error:", error.response.data);
            }
          } else {
            // Handle errors without a response (e.g., network issues)
            console.error("Network or other error:", error.message);
          }
        });

    }
  };

  useEffect(() => {
    getProductList(currentPage);
  }, [currentPage, searchProdFilter]);

  const [searchVendorFilter, setSearchVendorFilter] = useState({
    keyword: "",
  })
  const [vendorData, setVendorData] = useState([]);
  const getVendorList = (page) => {
    if (searchVendorFilter.keyword !== "") {
      const reqData = { keyword: searchVendorFilter.keyword };
      const data = {
        keyword: searchVendorFilter.keyword,
      };
      loadingCallback(true);
      post(`search-vendor`, data, token) //?page=${page}&limit=${perPage}
        .then((response) => {
          loadingCallback(false);
          if (response.status === 200) {
            const listData = response.data.data;
            setVendorData(response.data)
            setCurrentTotal(listData.length)
            setVendorListSelect(listData);
            console.log("vendor names after search", listData);

                         const transformedVendorArray = listData.map(item => ({
                          id: item.id,
                          name: item.name,
                        }));
                        updateVendorLists(transformedVendorArray)
          }
        })
        .catch((error) => {
          loadingCallback(false);
          console.log(error);
          localStorage.clear();
          localStorage.setItem("token", false);
          // Clear session and local storage
          localStorage.setItem("isPinVerify", false);
          console.log("error", error);
          navigate("/login");
        });
    } else {
      loadingCallback(true);
      get(`vendor-lists?page=${page}&limit=${perPage}`, token)
        .then((response) => {
          loadingCallback(false);
          if (response.data.data) {
            const listData = response.data.data;
            setVendorData(response.data)
            setCurrentTotal(listData.length)
            setVendorListSelect(listData);
            console.log("vendor names before search", listData);
             const transformedVendorArray = listData.map(item => ({
              id: item.id,
              name: item.name,
            }));
            updateVendorLists(transformedVendorArray)
          }
        })
        .catch((error) => {
          loadingCallback(false);
          console.log("Full error object:", error);

          if (error.response) {
            console.log("Error response data:", error.response.data);
            console.log("Error response status:", error.response.status);
            console.log("Error response headers:", error.response.headers);

            if (error.response.status === 401) {
              localStorage.clear();
              localStorage.setItem("token", false);
              localStorage.setItem("isPinVerify", false);
              navigate("/login");
            } else {
              // Other error handling based on status or data
              console.error("Other API Error:", error.response.data);
            }
          } else {
            // Handle errors without a response (e.g., network issues)
            console.error("Network or other error:", error.message);
          }
        });
    }
  };
  useEffect(() => {
    getVendorList(currentPage);
  }, [currentPage, searchVendorFilter]);

  const [searchBrandFilter, setSearchBrandFilter] = useState({
    keyword: "",
  })
  const [brandData, setBrandData] = useState([]);
  const getBrandList = (page) => {
    if (searchBrandFilter.keyword !== "") {
      const reqData = { keyword: searchBrandFilter.keyword };
      const data = {
        keyword: searchBrandFilter.keyword,
      };
      loadingCallback(true);
      post(`search-brand?page=${page}&limit=${perPage}`, data, token)
        .then((response) => {
          loadingCallback(false);
          if (response.status === 200) {
            const listData = response.data.data;
            setBrandData(response.data);
            setCurrentTotal(listData.length);
            setBrandListSelect(listData);
            console.log("brand names after search", listData);
            const transformedBrandArray = listData.map(item => ({
              id: item.id,
              name: item.name,
            }));
            updateBrandList(transformedBrandArray)
          }
        })
        .catch((error) => {
          loadingCallback(false);
          console.log(error);
          localStorage.clear();
          localStorage.setItem("token", false);
          // Clear session and local storage
          localStorage.setItem("isPinVerify", false);
          console.log("error", error);
          navigate("/login");
        });
    } else {
      loadingCallback(true);
      get(`brands?page=${page}&limit=${perPage}`, token)
        .then((response) => {
          loadingCallback(false);
          if (response.data.data) {
            const listData = response.data.data;
            setBrandData(response.data);
            setCurrentTotal(listData.length);
            setBrandListSelect(listData);
            console.log("brand names before search", listData);
            const transformedBrandArray = listData.map(item => ({
              id: item.id,
              name: item.name,
            }));
            updateBrandList(transformedBrandArray);
          }
        })
        .catch((error) => {
          loadingCallback(false);
          console.log("Full error object:", error);

          if (error.response) {
            console.log("Error response data:", error.response.data);
            console.log("Error response status:", error.response.status);
            console.log("Error response headers:", error.response.headers);

            if (error.response.status === 401) {
              localStorage.clear();
              localStorage.setItem("token", false);
              localStorage.setItem("isPinVerify", false);
              navigate("/login");
            } else {
              // Other error handling based on status or data
              console.error("Other API Error:", error.response.data);
            }
          } else {
            // Handle errors without a response (e.g., network issues)
            console.error("Network or other error:", error.message);
          }
        });
    }
  };
  useEffect(() => {
    getBrandList(currentPage);
  }, [currentPage, searchBrandFilter]);

  const datePickerRef1 = useRef(null);
  const datePickerRef2 = useRef(null);
  const handleDivClick1 = () => {
    if (datePickerRef1.current) {
      datePickerRef1.current.setOpen(true); // Programmatically open the date picker
    }
  };
  const handleDivClick2 = () => {
    if (datePickerRef2.current) {
      datePickerRef2.current.setOpen(true); // Programmatically open the date picker
    }
  };
  return (
    <>
      <ContentLayout>
        {/* tabs */}
        <div className="flex flex-row gap-[1%] pt-32 md:pt-0 pb-3 md:!pb-0 fixed md:static bg-[#EBF1FF] md:bg-transparent md:translate-x-0 top-0 left-0 pl-[30px] md:pl-0 w-full z-[9998]">
          <div
            // onClick={() => handleTabClick("daily")}
            onClick={() => setActiveTab("daily")}
            className={`mt-3 px-3 pt-3 border-b cursor-pointer text-[16px] font-bold font-lato ${
              activeTab === "daily"
                ? "border-[#407BFF] text-[#407BFF]"
                : "text-[#1C2F48] border-transparent"
            }`}
          >
            Daily
          </div>
          <div
            // onClick={() => handleTabClick("weekly")}
            onClick={() => setActiveTab("weekly")}
            className={`mt-3 px-3 pt-3 border-b cursor-pointer text-[16px] font-bold font-lato ${
              activeTab === "weekly"
                ? "border-[#407BFF] text-[#407BFF]"
                : "text-[#1C2F48] border-transparent"
            }`}
          >
            Weekly
          </div>
          <div
            // onClick={() => handleTabClick("monthly")}
            onClick={() => setActiveTab("monthly")}
            className={`mt-3 px-3 pt-3 border-b cursor-pointer text-[16px] font-bold font-lato ${
              activeTab === "monthly"
                ? "border-[#407BFF] text-[#407BFF]"
                : "text-[#1C2F48] border-transparent"
            }`}
          >
            Monthly
          </div>
          <div
            // onClick={() => handleTabClick("yearly")}
            onClick={() => setActiveTab("yearly")}
            className={`mt-3 px-3 pt-3 border-b cursor-pointer text-[16px] font-bold font-lato ${
              activeTab === "yearly"
                ? "border-[#407BFF] text-[#407BFF]"
                : "text-[#1C2F48] border-transparent"
            }`}
          >
            Yearly
          </div>
        </div>
        {/* datepicker field */}
        <div className="bg-white rounded-3xl mt-3 font-nunito p-[26px] grid grid-cols-1 gap-y-4 md:gap-y-0 md:gap-x-4 md:grid-cols-12 justify-between items-start">
          {/* card */}
          <div className="shadow-[0_0_5px_rgba(0,0,0,0.1)] w-full col-span-3 items-stretch bg-[#FF7A00] text-white flex justify-between py-9 px-3 rounded-2xl">
            <div className="space-y-1">
              <p className="font-semibold whitespace-nowrap text-xl">
                <sub className="text-[13px] font-extralight">BDT</sub>
              </p>
              <p className="text-sm font-normal">IMEI/Serial Report</p>
            </div>
          </div>
          {/* date pickers */}
          <div className="col-span-7">
            {!showDatePickers ? (
              // Checkbox to show datepickers
              <div className="select-date flex ml-3">
                <input
                  type="checkbox"
                  id="selectDate"
                  className="mr-2"
                  //onChange={() => setShowDatePickers(true)}
                  onChange={handleCheckboxChangeForDatepicker}
                />
                <label
                  htmlFor="selectDate"
                  className="text-[17px] px-2 font-regular "
                >
                  Select Date
                </label>
              </div>
            ) : (
              <div className="flex justify-between w-full  items-center mt-[12px] md:mt-0 flex-col md:flex-row font-nunito gap-4">
                <div
                  className="relative border-[#C1CFEF] py-2.5 border w-full flex-1 rounded-xl z-50"
                  onClick={handleDivClick1}
                >
                  <DatePicker
                    ref={datePickerRef1}
                    selected={startDate}
                    onChange={handleStartDateChange}
                    dateFormat="dd/MM/yyyy"
                    className="w-full px-2 focus:outline-none z-20"
                  />
                  <span className="bg-white absolute left-2 font-semibold px-1 text-xs top-0 text-[#102048] translate-y-[-50%]">
                    Start Date
                  </span>
                </div>
                <div
                  className="relative border-[#C1CFEF] py-2.5  border w-full flex-1 rounded-xl z-50"
                  onClick={handleDivClick2}
                >
                  <DatePicker
                    ref={datePickerRef2}
                    selected={endDate}
                    onChange={handleEndDateChange}
                    dateFormat="dd/MM/yyyy"
                    className="w-full px-2 focus:outline-none z-20"
                  />
                  <span className="bg-white absolute left-2 px-1 font-semibold text-xs top-0 text-[#102048] translate-y-[-50%]">
                    End Date
                  </span>
                </div>
              </div>
            )}
            {/* filter button */}
            <div className="flex justify-between w-full items-center mt-[12px] md:mt-4 flex-col md:flex-row font-nunito gap-4">
              <div className="relative mt-[.7rem] w-[50%]">
                {/* <SelectImei
                  options={customerListSelect}
                  name={"customer"}
                  label={"Customer"}
                  placeholder="Select Customer"
                  onChange={handleSelectChange.bind(this, "customer")}
                  value={customerListSelect[0]}
                /> */}
                <SelectImei
                  name="customer_name"
                  options={customerListSelect}
                  value={customerListSelect[0]}
                  label={"Customer"}
                  placeholder="Select Customer"
                  onChange={(e) => {
                          if (e.value === "") {
                            updateFilter("customer_name", "");
                          } else {
                            updateFilter("customer_name", e.label);
                          }
                        }}
                  onInputChangeData={(input) => { setSearchCustomerFilter({...searchCustomerFilter, keyword: input})}}
                />
              </div>
              <div className="relative mt-[.7rem] w-[50%]">
                {/* <SelectImei
                  options={vendorListSelect}
                  name={"vendor"}
                  label={"Vendor"}
                  placeholder="Select Vendor"
                  onChange={handleSelectChange.bind(this, "vendor")}
                  value={vendorListSelect[0]}
                /> */}
                <SelectImei
                  name="vendor_name"
                  options={vendorListSelect}
                  value={vendorListSelect[0]}
                  label={"Vendor"}
                  placeholder="Select Vendor"
                  onChange={(e) => {
                          if (e.value === "") {
                            updateFilter("vendor_name", "");
                          } else {
                            updateFilter("vendor_name", e.label);
                          }
                        }}
                  onInputChangeData={(input) => { setSearchVendorFilter({...searchVendorFilter, keyword: input})}}
                />
              </div>
            </div>
            <div className="flex justify-between w-full items-center mt-[12px] md:mt-4 flex-col md:flex-row font-nunito gap-4">
              <div className="relative mt-[.7rem] w-[50%]">
                {/* <SelectImei
                  options={productListSelect}
                  name={"product"}
                  label={"Product"}
                  placeholder="Select Product"
                  onChange={handleSelectChange.bind(this, "product")}
                  value={productListSelect[0]}
                /> */}
                <SelectImei
                  name="product_name"
                  options={productListSelect}
                  value={productListSelect[0]}
                  label={"Product"}
                  placeholder="Select Product"
                  onChange={(e) => {
                          if (e.value === "") {
                            updateFilter("product_name", "");
                          } else {
                            updateFilter("product_name", e.label);
                          }
                        }}
                  onInputChangeData={(input) => { setSearchProdFilter({...searchProdFilter, keyword: input})}}
                />
              </div>
              <div className="relative mt-[.7rem] w-[50%]">
                {/* <SelectImei
                  options={brandListSelect}
                  name={"brand"}
                  label={"Brand"}
                  placeholder="Select Brand"
                  onChange={handleSelectChange.bind(this, "brand")}
                  value={brandListSelect[0]}
                /> */}
                <SelectImei
                  name="brand_name"
                  options={brandListSelect}
                  value={brandListSelect[0]}
                  label={"Brand"}
                  placeholder="Select Brand"
                  onChange={(e) => {
                          if (e.value === "") {
                            updateFilter("brand_name", "");
                          } else {
                            updateFilter("brand_name", e.label);
                          }
                        }}
                  onInputChangeData={(input) => { setSearchBrandFilter({...searchBrandFilter, keyword: input})}}
                />
              </div>
              {/* Stock In/Out Buttons */}
              {/* <div className="w-full flex gap-4 md:w-[50%] items-center md:mt-3">
                <div
                  onClick={() => {
                    setSearchFilter({
                      ...searchFilter,
                      stockIn: !searchFilter.stockIn,
                      stockOut: false,
                    });
                    setStockInToggle((prev) => {
                      let newToggle = !prev;
                      console.log("new ", newToggle);
                      setPrintFilter({
                        ...printFilter,
                        stock_type: newToggle ? "stock_in" : "",
                      });
                      return newToggle;
                    });
                    //updateFilter("stock_type", searchFilter.stockIn ? "" : "stock_in");
                  }}
                  className={`relative ${
                    searchFilter.stockIn
                      ? "bg-[#407BFF] cursor-pointer text-white"
                      : "bg-gray-100"
                  } border-gray-100 py-1 border w-full flex-1 rounded-xl py-2`}
                >
                  <p className="w-full text-[13px] cursor-pointer text-center">
                    Stock In
                  </p>
                </div>

                <div
                  onClick={() => {
                    setStockOutToggle((prev) => {
                      let newToggle = !prev;
                      console.log("new ", newToggle);
                      setPrintFilter({
                        ...printFilter,
                        stock_type: newToggle ? "stock_out" : "",
                      });
                      return newToggle;
                    });
                    setSearchFilter({
                      ...searchFilter,
                      stockOut: !searchFilter.stockOut,
                      stockIn: false,
                    });
                    //uppdateFilter("stock_type", searchFilter.stockOut ? "" : "stock_out");
                  }}
                  className={`relative ${
                    searchFilter.stockOut
                      ? "bg-[#407BFF] cursor-pointer text-white"
                      : "bg-gray-100"
                  } border-gray-100 py-1 border w-full flex-1 rounded-xl py-2`}
                >
                  <p className="w-full text-[13px] cursor-pointer text-center">
                    Stock Out
                  </p>
                </div>
              </div> */}
            </div>
            <div className="flex justify-between w-full items-center mt-[12px] md:mt-4 flex-col md:flex-row font-nunito gap-4">
              <div className='w-[50%] mt-[.7rem] relative'>
                <label className="absolute z-10 font-nunito text-xs text-[#102048] -top-[8px] left-[12px] bg-white px-1 font-semibold">IMEI</label>
                  <input
                    type="text"
                    name="imei"
                    placeholder="Search IMEI"
                    value={imei}
                    onChange={(e) => {
                      setImei(e.target.value);
                      setPrintFilter({ ...printFilter, imei: e.target.value });
                      setShowError(false);
                    }}
                    className={`py-[10px] px-[10px] w-full rounded-xl bg-white border-2 ${showError ? 'border-red-500' : 'border-gray-300'} focus:border-sky-600 !focus:border-sky-600`}
                  />
              </div>
              <div className="relative mt-[.7rem] w-[50%]">
                {/* <SelectImei
                  options={brandListSelect}
                  name={"brand"}
                  label={"Brand"}
                  placeholder="Select Brand"
                  onChange={handleSelectChange.bind(this, "brand")}
                  value={brandListSelect[0]}
                /> */}
                <SelectImei
                  name="product_condition"
                  options={productConditions}
                  value={productConditions[0].value}
                  label={"Product Condition"}
                  placeholder="Select Product Condition"
                  onChange={(e) => {
                          if (e.value === "") {
                            updateFilter("product_condition", "");
                          } else {
                            updateFilter("product_condition", e.label);
                          }
                        }}
                  onInputChangeData={(input) => { setSearchBrandFilter({...searchBrandFilter, keyword: input})}}
                />
              </div>
              </div>
            <div className="flex flex-col w-full items-center mt-[12px] md:mt-4 font-nunito gap-4">
              {/* Stock In/Out Buttons */}
              <div className="w-full flex gap-4 md:w-[50%] items-center md:mt-3 ">
                <div
                  onClick={() => {
                    setSearchFilter({
                      ...searchFilter,
                      stockIn: !searchFilter.stockIn,
                      stockOut: false,
                    });
                    setStockInToggle((prev) => {
                      let newToggle = !prev;
                      console.log("new ", newToggle);
                      setPrintFilter((prevData) => ({
                        ...prevData,
                        stock_type: newToggle ? "stock_in" : ""
                      }));
                      return newToggle;
                    });
                    //updateFilter("stock_type", searchFilter.stockIn ? "" : "stock_in");
                  }}
                  className={`relative ${
                    searchFilter.stockIn
                      ? "bg-[#407BFF] cursor-pointer text-white"
                      : "bg-gray-100"
                  } border-gray-100 border w-full flex-1 rounded-xl py-2`}
                >
                  <p className="w-full text-[13px] cursor-pointer text-center">
                    Stock In
                  </p>
                </div>

                <div
                  onClick={() => {
                    setStockOutToggle((prev) => {
                      let newToggle = !prev;
                      console.log("new ", newToggle);
                      setPrintFilter({
                        ...printFilter,
                        stock_type: newToggle ? "stock_out" : "",
                      });
                      return newToggle;
                    });
                    setSearchFilter({
                      ...searchFilter,
                      stockOut: !searchFilter.stockOut,
                      stockIn: false,
                    });
                    //uppdateFilter("stock_type", searchFilter.stockOut ? "" : "stock_out");
                  }}
                  className={`relative ${
                    searchFilter.stockOut
                      ? "bg-[#407BFF] cursor-pointer text-white"
                      : "bg-gray-100"
                  } border-gray-100 border w-full flex-1 rounded-xl py-2`}
                >
                  <p className="w-full text-[13px] cursor-pointer text-center">
                    Stock Out
                  </p>
                </div>
              </div>
            </div>
          </div>
          <button
            onClick={() => handleReportClick()}
            className=" bg-[#034AFF] cursor-pointer col-span-2 font-nunito text-white rounded-xl px-3 xl:px-5 py-2 text-md"
          >
            Report
          </button>
        </div>
        {/* table */}
        <div>
          <div className="bg-white rounded-3xl font-nunito mt-4 p-[26px]">
            <div className="flex justify-between items-center">
              {/* section title & switch,search & pdf button*/}
              <div className="flex gap-3 items-center">
                {/* section title */}
                {toggle ? (
                  <h2 className="text-xl font-semibold">IMEI/Serial History</h2>
                ) : (
                  <h2 className="text-xl font-semibold">
                    IMEI/Serial Status Report
                  </h2>
                )}
                {/* switch button */}
                <div
                  className="cursor-pointer transform hover:scale-110 duration-200"
                  onClick={() => setToggle(!toggle)}
                  // onClick={handleChangeTable}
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
                // onClick={handleSearch}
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
                    // onChange={(e) => setSearchFilter({...searchFilter, keyword: e.target.value})}
                  />
                  <div className="absolute top-[17px] left-[10px]">
                    <AiOutlineSearch className="text-base text-[#407BFF] font-bold"></AiOutlineSearch>
                  </div>

                  <div className="absolute top-[17px]  right-[10px]">
                    <div
                      // ref={menuRef}
                      // ref={buttonRef}
                      // onClick={handleButtonClick}

                      className=" relative flex flex-col items-center"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <path
                          d="M0.83268 12.6665C0.83268 12.3932 1.05935 12.1665 1.33268 12.1665L8.66602 12.1665C8.93935 12.1665 9.16602 12.3932 9.16602 12.6665C9.16602 12.9398 8.93935 13.1665 8.66602 13.1665L1.33268 13.1665C1.05935 13.1665 0.83268 12.9398 0.83268 12.6665Z"
                          fill="#102048"
                        />
                        <path
                          d="M10.8327 12.6665C10.8327 12.3932 11.0594 12.1665 11.3327 12.1665L14.666 12.1665C14.9393 12.1665 15.166 12.3932 15.166 12.6665C15.166 12.9398 14.9393 13.1665 14.666 13.1665L11.3327 13.1665C11.0594 13.1665 10.8327 12.9398 10.8327 12.6665Z"
                          fill="#102048"
                        />
                        <path
                          d="M0.832684 8C0.832684 7.72667 1.05935 7.5 1.33268 7.5L4.66602 7.5C4.93935 7.5 5.16602 7.72667 5.16602 8C5.16602 8.27333 4.93935 8.5 4.66602 8.5L1.33268 8.5C1.05935 8.5 0.832684 8.27333 0.832684 8Z"
                          fill="#102048"
                        />
                        <path
                          d="M6.83268 8C6.83268 7.72667 7.05935 7.5 7.33268 7.5L14.666 7.5C14.9393 7.5 15.166 7.72667 15.166 8C15.166 8.27333 14.9393 8.5 14.666 8.5L7.33268 8.5C7.05935 8.5 6.83268 8.27333 6.83268 8Z"
                          fill="#102048"
                        />
                        <path
                          d="M0.83268 3.3335C0.83268 3.06016 1.05935 2.8335 1.33268 2.8335L8.66602 2.8335C8.93935 2.8335 9.16602 3.06016 9.16602 3.3335C9.16602 3.60683 8.93935 3.8335 8.66602 3.8335L1.33268 3.8335C1.05935 3.8335 0.83268 3.60683 0.83268 3.3335Z"
                          fill="#102048"
                        />
                        <path
                          d="M10.8327 3.3335C10.8327 3.06016 11.0594 2.8335 11.3327 2.8335L14.666 2.8335C14.9393 2.8335 15.166 3.06016 15.166 3.3335C15.166 3.60683 14.9393 3.8335 14.666 3.8335L11.3327 3.8335C11.0594 3.8335 10.8327 3.60683 10.8327 3.3335Z"
                          fill="#102048"
                        />
                        <path
                          d="M8.16602 4.66667L8.16602 2C8.16602 1.72667 8.39268 1.5 8.66602 1.5C8.93935 1.5 9.16602 1.72667 9.16602 2L9.16602 4.66667C9.16602 4.94 8.93935 5.16667 8.66602 5.16667C8.39268 5.16667 8.16602 4.94 8.16602 4.66667Z"
                          fill="#102048"
                        />
                        <path
                          d="M8.16602 14.0002L8.16602 11.3335C8.16602 11.0602 8.39268 10.8335 8.66602 10.8335C8.93935 10.8335 9.16602 11.0602 9.16602 11.3335L9.16602 14.0002C9.16602 14.2735 8.93935 14.5002 8.66602 14.5002C8.39268 14.5002 8.16602 14.2735 8.16602 14.0002Z"
                          fill="#102048"
                        />
                        <path
                          d="M6.83398 9.33317L6.83398 6.6665C6.83398 6.39317 7.06065 6.1665 7.33398 6.1665C7.60732 6.1665 7.83398 6.39317 7.83398 6.6665L7.83398 9.33317C7.83398 9.6065 7.60732 9.83317 7.33398 9.83317C7.06065 9.83317 6.83398 9.6065 6.83398 9.33317Z"
                          fill="#102048"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
                <div
                  onClick={handlePrint}
                  // onClick={() => handlePrintPdf('transactionHistory')}
                  className="bg-[#EBF1FF] rounded-full w-[34px] h-[34px] flex items-center justify-center cursor-pointer transform hover:scale-110 duration-200"
                >
                  <img className="w-[16px]" src={pdfIcon} alt="pdfIcon" />
                </div>
                <div
                  onClick={generatePdf}
                  // onClick={() => handlePrintPdf('transactionHistory')}
                  className="bg-[#EBF1FF] rounded-full w-[34px] h-[34px] flex items-center justify-center cursor-pointer transform hover:scale-110 duration-200"
                >
                  <MdPictureAsPdf className="text-[#034AFF] text-lg"/>
                </div>
              </div>
            </div>

            {toggle ? (
              <div>
                {/* <div className="select-all-checkbox flex mt-2">
                <input
                  type="checkbox"
                  checked={selectAllChecked}
                  onChange={handleSelectAllChange}
                />
                <p className='text-[14px]  px-2 font-bold'> Select All </p>
              </div> */}
                <div className=" grid grid-cols-12 text-left text-[14px] mt-3 py-[8px] font-nunito font-bold text-[#000232]  border-b-[1px] border-[#E7EBF4]">
                  <div className="text-left">
                    <p className="text-[14px] font-bold justify-start items-center flex">
                      <input
                        className="me-1"
                        type="checkbox"
                        // checked={selectAllChecked}
                        // onChange={handleSelectAllChange}
                        onChange={handleSelectAll}
                      />{" "}
                      Select All{" "}
                    </p>
                  </div>
                  <div className="text-left">Serial</div>
                  <div className="text-left">Date</div>
                  <div className="text-left">Brand</div>
                  <div className="text-left">Product Name</div>
{/*                   <div className="text-left">Color</div>
                  <div className="text-left">Storage</div>
                  <div className="text-left">Battery Health</div> */}
                  <div className="text-left">IMEI/Serial</div>
                  <div className="text-left">Invoice No.</div>
                  <div className="text-left">Purchase Price</div>
                  <div className="text-center">Sale Price</div>
                  <div className="text-center">Product Condition</div>
                  <div className="text-center">Vendor Name</div>
                  <div className="text-center">Customer Name</div>
                </div>

                {console.log("reports ", reports)}
                {Object.keys(reports).map((productName) => (
                  <div key={productName}>
                    <h2 className="text-xl font-semibold mb-2 text-center mt-3">
                      {productName}
                    </h2>

                    {reports[productName].map((item, index) => (
                      <ImeiReportHistory
                        key={index}
                        item={item}
                        checkedAll={checkedAll}
                        onSelect={handleCheckboxChange}
                        index={index}
                        handleCheckboxChange={handleCheckboxChange}
                      />
                    ))}
                  </div>
                ))}
                {/* {
                    reports.map((report, index) => {
                      return  <DueReportHistory
                     key={index}
                     report={report}
                     checkedAll={checkedAll}
                      onSelect={handleCheckboxChange}
                      index={index}
                      handleCheckboxChange={handleCheckboxChange}/>
                    })
                  } */}

                {/* {
                reports.map(report => {
                  return <DueReportHistory report={report}/>
                })
              } */}

                {/* {allFetchedData
              // .sort((a, b) => new Date(b.date) - new Date(a.date))
              .map((cData, index) => {
                return <TransactionHistoryItem
                  index={index}
                  paymentList={paymentList}
                  paymentAccountList={paymentAccountList}
                  transactionData={cData}
                  activeTab={activeTab}
                  selectAllChecked={selectAllChecked}
                  onSelect={handleItemSelect}
                  setAllFetchedData={setAllFetchedData}
                  allFetchedData={allFetchedData}
                  key={index}
                 />
              })} */}

                {/* {shouldRenderPagination && (
                // {invoiceData.length > 2 && (
                <Pagination
                  currentPage={transactionList?.current_page}
                  lastPage={transactionList?.last_page}
                  // currentPage={currentPage}
                  // lastPage={10}
                  onPageChange={onPageChange}
                />
              )} */}
              </div>
            ) : (
              <div>
                <div className="grid text-center text-[14px] mt-8 py-[8px] font-nunito font-bold text-[#000232] grid-cols-5 border-b-[1px] border-[#E7EBF4]">
                  <div className="text-left whitespace-nowrap">
                    <p className="text-[14px] font-bold justify-start items-center flex">
                      <input
                        className="me-1"
                        type="checkbox"
                        // checked={selectAllChecked}
                        // onChange={handleSelectAllChange}
                      />{" "}
                      Select All{" "}
                    </p>
                  </div>
                  <div className="">Transaction Status</div>
                  <div>Transaction Type</div>
                  <div>Transaction Id</div>
                  <div className="text-center">Amount</div>
                </div>

                {/* {allFetchedData.map((cData, index) => {
                return <TransactionHistoryItem4Cols
                index={index}
                paymentList={paymentList}
                paymentAccountList={paymentAccountList}
                transactionData={cData}
                activeTab={activeTab}
                selectAllChecked={selectAllChecked}
                onSelect={handleItemSelect}
                setAllFetchedData={setAllFetchedData}
                allFetchedData={allFetchedData}
                key={index}
                />
              })} */}

                {/* {shouldRenderPagination && (
                // {invoiceData.length > 2 && (
                  <Pagination
                    currentPage={transactionList?.current_page}
                    lastPage={transactionList?.last_page}
                    // currentPage={currentPage}
                    // lastPage={10}
                  onPageChange={onPageChange}
                />
              )} */}
              </div>
            )}

            <div className="hidden">
              { <ImeiReportPrintPage
            componentRef={componentRef}
            reports={reports}
            checkedAll={checkedAll}
            onSelect={handleCheckboxChange}
            handleCheckboxChange={handleCheckboxChange}

          /> }
            </div>

          </div>
        </div>
      </ContentLayout>
    </>
  );
};

export default ImeiReportPage;
