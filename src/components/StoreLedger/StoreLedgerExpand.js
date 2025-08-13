import React, { useEffect, useRef, useState } from "react";
import ContentLayout from "../../layout/ContentLayout";
import DatePicker from "react-datepicker";
import pdfIcon from "../../assets/images/pdf-Icon.png";
import { AiOutlineSearch } from "react-icons/ai";
import StoreLedgerPdf from "./StoreLedgerPdf";
import jsPDF from "jspdf";
import axios from "axios";
import { BiChevronDown } from "react-icons/bi";
import { format } from "date-fns";
const StoreLedgerExpand = () => {
  const [activeTab, setActiveTab] = useState("daily");
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [loading, setLoading] = useState(false);
  const [keyword, setKeyword] = useState("");
  const [reports, setReports] = useState([]);
  const [options, setOptions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [openingQty, setOpeningQty] = useState(0);
  const [openingAmount, setOpeningAmount] = useState(0);
  const [openingRate, setOpeningRate] = useState(0);
  const [closingQty, setClosingQty] = useState(0);
  const [closingAmount, setClosingAmount] = useState(0);
  const [closingRate, setClosingRate] = useState(0);
  const [placeHolderName, setPlaceHolderName] = useState("");
  const [productCreateDate, setProductCreateDate] = useState("");
  const [formData, setFormData] = useState({
    start_date: startDate,
    end_date: endDate,
    product_id: null,
  });

  const handleOptionClick = (val, id, created_at) => {

    const formattedDate = new Date(created_at).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
    setProductCreateDate(formattedDate);
    setPlaceHolderName(val);
    setKeyword("");
    setIsOpen(false);
    setFormData((prevFormData) => ({ ...prevFormData, product_id: id }));
  };

  const tableRef = useRef(null);
  const token = localStorage.getItem("token");

  const dateFrom = new Date(startDate)
    .toLocaleDateString("en-GB", {
      day: "numeric",
      month: "numeric",
      year: "numeric",
    })
    .split("/")
    .join("-");

  const dateTo = new Date(endDate)
    .toLocaleDateString("en-GB", {
      day: "numeric",
      month: "numeric",
      year: "numeric",
    })
    .split("/")
    .join("-");

  const handleStartDateChange = (date) => {
    setStartDate(date);
    setFormData((prevFormData) => ({ ...prevFormData, start_date: date }));
  };
  const handleEndDateChange = (date) => {
    setEndDate(date);
    setFormData((prevFormData) => ({ ...prevFormData, end_date: date }));
  };

  const handleKeyword = (e) => {};

  const loadingCallback = (loading) => {
    setLoading(loading);
  };

  const handleDataRequest = () => {
    loadingCallback(true);
    axios
      .post(`${process.env.REACT_APP_API_URL}store-ledger-report`, formData, {
        headers: {
          authorization: `Bearer ${token}`,
          "content-type": "application/json",
        },
      })
      .then((res) => {
        loadingCallback(false);
        if (res.data.success) {
          setOpeningQty(res.data.opening_balance_qty);
          setOpeningRate(res.data.opening_balance_rate);
          setOpeningAmount(res.data.opening_balance_amount);
          setClosingQty(res.data.closing_balance_qty);
          setClosingRate(res.data.closing_balance_rate);
          setClosingAmount(res.data.closing_balance_amount);
          setReports(res.data.data);
        }
      })
      .catch((error) => console.log(error));
  };

  const handlePdf = () => {
    const table = tableRef.current;

    // Define padding values (in points)
    const paddingTop = 30;
    const paddingBottom = 30;
    const paddingLeft = 15;
    const paddingRight = 15;

    html2canvas(table, { scale: 2 }).then((canvas) => {
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;

      const pdf = new jsPDF("p", "pt", "a4");
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const pdfWidth = pageWidth - paddingLeft - paddingRight;
      const pdfUsableHeight = pageHeight - paddingTop - paddingBottom;

      // Calculate scaling ratio to fit the image in the PDF width
      const widthRatio = pdfWidth / imgWidth;
      const scaledRowHeight = imgHeight * widthRatio;

      // Convert table rows to canvas and add to PDF page-by-page
      let currentHeight = paddingTop;
      let rowStart = 0;

      for (let row = 0; row < table.rows.length; row++) {
        const rowCanvas = document.createElement("canvas");
        const rowHeight = table.rows[row].offsetHeight * 2; // Adjust for scale (2)
        rowCanvas.width = imgWidth;
        rowCanvas.height = rowHeight;

        const ctx = rowCanvas.getContext("2d");
        ctx.drawImage(
          canvas,
          0,
          rowStart,
          imgWidth,
          rowHeight, // Source rectangle for each row
          0,
          0,
          imgWidth,
          rowHeight // Destination rectangle
        );

        const rowImgData = rowCanvas.toDataURL("image/png");

        // If the row would overflow, add a new page
        if (
          currentHeight + rowHeight * widthRatio >
          pageHeight - paddingBottom
        ) {
          pdf.addPage();
          currentHeight = paddingTop;
        }

        pdf.addImage(
          rowImgData,
          "PNG",
          paddingLeft,
          currentHeight,
          pdfWidth,
          rowHeight * widthRatio // Scaled row height
        );

        currentHeight += rowHeight * widthRatio;
        rowStart += rowHeight; // Update rowStart for the next row
      }

      const pdfBlob = pdf.output("blob");
      const blobUrl = URL.createObjectURL(pdfBlob);
      window.open(blobUrl);
    });
  };

  // select & search
  const getProducts = () => {
    if (keyword) {
      axios
        .post(
          `${
            process.env.REACT_APP_API_URL
          }search-product?page=${1}&limit=${10}`,
          { keyword },
          {
            headers: {
              authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        )
        .then((res) => {
          if (res.data.data) {
            setOptions(res.data.data.data);
          }
        })
        .catch((error) => {
          console.log(error);
        });
    } else {
      axios
        .get(`${process.env.REACT_APP_API_URL}product?page=${1}&limit=${10}`, {
          headers: {
            authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        })
        .then((res) => {
          if (res.data.data) {
            setOptions(res.data.data.data);
          }
        })
        .catch((error) => {
          console.log(error);
        });
    }
  };

  useEffect(() => {
    getProducts();
  }, [keyword]);

  let outwardTotalAmount = 0;
  let outwardTotalQty = 0;
  let inwardTotalAmount = 0;
  let inwardTotalQty = 0;

  return (
    <>
      <ContentLayout>
        <div className="flex flex-row gap-[1%] pt-32 md:pt-0 pb-3 md:!pb-0 fixed md:static bg-[#EBF1FF] md:bg-transparent md:translate-x-0 top-0 left-0 pl-[30px] md:pl-0 w-full z-[9998]">
          {/* tabs */}
          <div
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
        <div className="bg-white rounded-3xl mt-3 font-nunito p-[26px] grid grid-cols-1 gap-y-4 md:gap-y-0 md:gap-x-4 md:grid-cols-12 justify-between items-center">
          {/* card */}
          <div className="shadow-[0_0_5px_rgba(0,0,0,0.1)] w-full col-span-3 items-stretch bg-[#FF7A00] text-white flex justify-between py-7 px-3 rounded-2xl">
            <div className="space-y-1">
              <p className="font-semibold whitespace-nowrap text-xl">
                <sub className="text-[9px] font-extralight ml-1">BDT</sub>
              </p>
              <p className="text-xs font-normal">Store Ledger Report</p>
            </div>
          </div>
          {/* date pickers */}
          <div className="col-span-7">
            <div className="col-span-7">
              <div className="flex justify-between w-full  items-center mt-[12px] md:mt-0 flex-col md:flex-row font-nunito gap-4">
                <div className="relative border-[#C1CFEF] py-2.5 border w-full flex-1 rounded-xl">
                  <DatePicker
                    selected={startDate}
                    onChange={handleStartDateChange}
                    dateFormat="dd/MM/yyyy"
                    className="w-full px-2 focus:outline-none z-20"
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
                    onChange={handleEndDateChange}
                    dateFormat="dd/MM/yyyy"
                    className="w-full px-2 focus:outline-none z-20"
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

              <div className="relative mt-[.7rem] flex items-start justify-normal">
                <div className="relative flex items-center w-64 border border-[#C1CFEF] hover:border-blue-300 rounded-xl focus:outline-blue-400 cursor-pointer">
                  <input
                    type="text"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    onFocus={() => setIsOpen(true)}
                    onBlur={() => setTimeout(() => setIsOpen(false), 100)}
                    placeholder={placeHolderName || "Select/Search Product"}
                    className={`w-full p-2 text-[14px] border-[#C1CFEF] hover:border-blue-300 hover:text-white rounded-xl focus:outline-none cursor-pointer
                        ${
                          keyword && keyword !== ""
                            ? "text-blue-600 font-semibold"
                            : "placeholder:text-black font-bold text-base"
                        }
                      `}
                  />

                  <button
                    className="block px-2 focus:outline-none text-2xl border-l-2 "
                    onClick={() => setIsOpen(!isOpen)}
                  >
                    <BiChevronDown />
                  </button>
                  {isOpen && options.length > 0 && (
                    <ul className="absolute z-10 top-9 w-full bg-white border border-gray-300 rounded-xl mt-1 max-h-60 overflow-y-auto">
                      <li
                        // key={index}
                        /*  onMouseDown={() => handleOptionClick("Select/Search Product",0)}  */ // use onMouseDown to prevent blur
                        className={`p-2 cursor-pointer  ${
                          placeHolderName === "Select/Search Product"
                            ? "bg-blue-400"
                            : ""
                        }`}
                      >
                        Select/Search Product
                      </li>
                      {options.map((option, index) => (
                        <li
                          key={index}
                          onMouseDown={() =>
                            handleOptionClick(option.name, option.id, option.created_at)
                          } // use onMouseDown to prevent blur
                          className={`p-2 cursor-pointer hover:bg-blue-400 ${
                            placeHolderName === option.name ? "bg-blue-400" : ""
                          }`}
                        >
                          {option.name}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                {productCreateDate && (
                  <button
                    type="button"
                    onClick={() => {
                      // Convert productCreateDate (DD/MM/YYYY) to Date object
                      const [day, month, year] = productCreateDate.split("/");
                      const date = new Date(`${year}-${month}-${day}`);

                      setStartDate(date);
                      setFormData((prevFormData) => ({
                        ...prevFormData,
                        start_date: date,
                      }));
                    }}
                    className="ml-4 w-fit px-4 py-2 rounded-xl bg-gray-50 shadow-sm border border-gray-200 flex items-center gap-2 hover:bg-gray-100 transition"
                  >
                    <span className="text-sm font-medium text-gray-500">Created At:</span>
                    <span className="text-sm font-semibold text-gray-800">
                      {productCreateDate}
                    </span>
                  </button>
                )}
              </div>

            </div>
          </div>
          <button
            onClick={() => handleDataRequest()}
            className=" bg-[#034AFF] cursor-pointer col-span-2 font-nunito text-white rounded-xl px-3 xl:px-5 py-2 text-md"
          >
            Report
          </button>
        </div>

        {/* table */}
        <div className="bg-white rounded-3xl font-nunito mt-4 p-[26px]">
          <div className="flex justify-between items-center">
            {/* section title & switch,search & pdf button*/}
            <div className="flex gap-3 items-center">
              {/* section title */}

              <h2 className="text-xl font-semibold">Store Ledger Report</h2>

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
                onClick={handlePdf}
                // onClick={() => handlePrintPdf('transactionHistory')}
                className="bg-[#EBF1FF] rounded-full w-[34px] h-[34px] flex items-center justify-center cursor-pointer transform hover:scale-110 duration-200"
              >
                <img className="w-[16px]" src={pdfIcon} alt="pdfIcon" />
              </div>
            </div>
          </div>
          <div>
            {!loading ? (
              <div className="overflow-x-auto">
              <table className='w-full mt-10 text-black bg-white'>
                <thead  className=" border border-black bg-lime-200">
                  <tr className="text-center border-b-2 text-[14px] border-black">
                    <th colSpan="4" className="py-[8px] px-2 font-semibold font-nunito text-center border-r-2 border-black">Particulars</th>
                    <th colSpan="3" className="py-[8px] px-2 font-semibold font-nunito text-center border-r-2 border-black">Inwards</th>
                    <th colSpan="3" className="py-[8px] px-2 font-semibold font-nunito text-center border-r-2 border-black">Outward</th>
                    <th colSpan="3" className="py-[8px] px-2 font-semibold font-nunito text-center ">Balance</th>
                  </tr>
                  <tr className="text-center border-b text-[14px] border-gray-300">
                    {/* particulars column */}
                    <th className="py-[8px] px-2 font-semibold font-nunito text-center ">Date</th>
                    <th className="py-[8px] px-2 font-semibold font-nunito text-center ">Ledger Name</th>
                    <th className="py-[8px] px-2 font-semibold font-nunito text-center ">Ref. No.</th>
                    <th className="py-[8px] px-2 font-semibold font-nunito text-center border-r-2 border-black">Voucher Type</th>
                    {/* <!-- Inwardward Columns --> */}
                    <th className="py-[8px] px-2 font-semibold font-nunito text-center ">Qty</th>
                    <th className="py-[8px] px-2 font-semibold font-nunito text-center ">Rate</th>
                    <th className="py-[8px] px-2 font-semibold font-nunito text-center border-r-2 border-black">Amount <br /> BDT</th>
                    {/* <!-- Outward Columns --> */}
                    <th className="py-[8px] px-2 font-semibold font-nunito text-center ">Qty</th>
                    <th className="py-[8px] px-2 font-semibold font-nunito text-center ">Rate</th>
                    <th className="py-[8px] px-2 font-semibold font-nunito text-center border-r-2 border-black">Amount <br /> BDT</th>
                    {/* <!-- Balance Columns --> */}
                    <th className="py-[8px] px-2 font-semibold font-nunito text-center ">Qty</th>
                    <th className="py-[8px] px-2 font-semibold font-nunito text-center ">Rate</th>
                    <th className="py-[8px] px-2 font-semibold font-nunito text-center ">Amount <br /> BDT</th>
                  </tr>
                </thead>
                {/* <!-- Body of the table would go here --> */}
                <tbody>
                  {/* opening  stocks*/}
                  <tr className="border-b text-[14px] mt-[2px]">
                    {/* particulars column */}
                    <td></td>
                    <td></td>
                    <td ></td>
                    <td className="py-[8px] px-2 text-[14px] font-semibold font-medium font-nunito text-center ">Opening Balance</td>
                    {/* <!-- Inwardward Columns --> */}
                    <td></td>
                    <td className="py-[8px] px-2 text-[14px] font-medium font-nunito text-center ">{/* {openingRate} */}</td>
                    <td className="py-[8px] px-2 text-[14px] font-medium font-nunito text-center "></td>
                    {/* <!-- Outward Columns --> */}
                    <td></td>
                    <td className="py-[8px] px-2 text-[14px] font-medium font-nunito text-center ">{/* {openingRate} */}</td>
                    <td className="py-[8px] px-2 text-[14px] font-medium font-nunito text-center "></td>
                    {/* <!-- Balance Columns --> */}
                    <td className="py-[8px] px-2 text-[14px] font-medium font-nunito text-center ">{openingQty}</td>
                    <td className="py-[8px] px-2 text-[14px] font-medium font-nunito text-center "></td>
                    <td className="py-[8px] px-2 text-[14px] font-medium font-nunito text-center ">{new Intl.NumberFormat().format(openingAmount)}</td>
                  </tr>
                  {/*dynamic tdata */}
                  {
                  (() => {
                    let currentBalanceQty = openingQty;
                   return reports.length > 0 &&
                    reports.map((report,idx) => {
                        // Calculate and update running total
                        if (report.type === "Sale") {
                          currentBalanceQty -= report.balance_qty;
                          outwardTotalAmount += report.out_amount;
                          outwardTotalQty += report.out_qty;
                        } else {
                          console.log("Out amount......... ",report.out_amount)
                          currentBalanceQty += report.balance_qty;
                          inwardTotalAmount += report.in_amount;
                          inwardTotalQty += report.in_qty;
                        }
                        return (
                        <tr key={idx} className="border-b text-[14px] mt-[2px]">
                          <td className="py-[8px] px-2 font-medium font-nunito text-center ">{format(report?.created_date, "dd-MMM-yyy")}</td>
                          <td className="py-[8px] px-2 font-medium font-nunito text-center">
                            {report.payment_type_name && report.payment_category_name ?
                            `${report.payment_type_name}`
                            :report.payment_type_name}
                          </td>
                          <td className="py-[8px] px-2 font-medium font-nunito text-center ">{report?.invoice_id?.split("-").pop()}</td>
                          <td className="py-[8px] px-2 font-medium font-nunito text-center ">{report.type}</td>
                          <td className="py-[8px] px-2 font-medium font-nunito text-center ">{report.in_qty ?? 0 }</td>
                          <td className="py-[8px] px-2 font-medium font-nunito text-center ">{report.in_rate ?? 0}</td>
                          <td className="py-[8px] px-2 font-medium font-nunito text-center ">{new Intl.NumberFormat().format(report.in_amount ?? 0)}</td>
                          <td className="py-[8px] px-2 font-medium font-nunito text-center ">{report.out_qty ?? 0}</td>
                          <td className="py-[8px] px-2 font-medium font-nunito text-center ">{report.out_rate ?? 0}</td>
                          <td className="py-[8px] px-2 font-medium font-nunito text-center ">{new Intl.NumberFormat().format(report.out_amount ?? 0)}</td>
                          <td className="py-[8px] px-2 font-medium font-nunito text-center ">{currentBalanceQty}</td>
                          <td className="py-[8px] px-2 font-medium font-nunito text-center ">{parseFloat(report.balance_rate).toFixed(2)}</td>
                          <td className="py-[8px] px-2 font-medium font-nunito text-center ">{new Intl.NumberFormat().format(report.balance_amount)}</td>
                      </tr>
                        )
                    })
                  })()
                  }

                  {/* Total balances */}
                  <tr className="border-b  mt-[2px] text-center font-semibold">
                    <td className="py-[8px] px-2 font-semibold font-nunito text-center text-sm">
                     Total
                    </td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td className="py-[8px] px-2 font-medium font-nunito text-center ">{inwardTotalQty}</td>
                    <td className="py-[8px] px-2 font-medium font-nunito text-center ">{/* {closingRate} */}</td>
                    <td className="py-[8px] px-2 font-medium font-nunito text-center ">{inwardTotalAmount}</td>
                    <td className="py-[8px] px-2 font-medium font-nunito text-center ">{outwardTotalQty}</td>
                    <td className="py-[8px] px-2 font-medium font-nunito text-center ">{/* {closingRate} */}</td>
                    <td className="py-[8px] px-2 font-medium font-nunito text-center ">{outwardTotalAmount}</td>
                    <td className="py-[8px] px-2 font-medium font-nunito text-center ">{/* {closingQty} */}</td>
                    <td></td>
                    <td className="py-[8px] px-2 font-medium font-nunito text-center "></td>
                  </tr>
                  {/* closing balance column */}
                  <tr className="border-b  mt-[2px] text-center font-semibold">
                    <td></td>
                    <td></td>
                    <td></td>
                    <td className="py-[8px] px-2 font-semibold font-nunito text-center ">
                      Closing Balance
                    </td>
                    <td className="py-[8px] px-2 font-medium font-nunito text-center ">{/* {outwardTotalQty} */}</td>
                    <td className="py-[8px] px-2 font-medium font-nunito text-center ">{/* {closingRate} */}</td>
                    <td className="py-[8px] px-2 font-medium font-nunito text-center ">{/* {outwardTotalAmount} */}</td>
                    <td className="py-[8px] px-2 font-medium font-nunito text-center ">{/* {outwardTotalQty} */}</td>
                    <td className="py-[8px] px-2 font-medium font-nunito text-center ">{/* {closingRate} */}</td>
                    <td className="py-[8px] px-2 font-medium font-nunito text-center ">{/* {outwardTotalAmount} */}</td>
                    <td className="py-[8px] px-2 font-medium font-nunito text-center ">{closingQty}</td>
                    <td></td>
                    <td className="py-[8px] px-2 font-medium font-nunito text-center ">{ Intl.NumberFormat().format(closingAmount)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            ) : (
              <div className="custom-loader-logo">
                {/* <BeatLoader color={"#123abc"} size={20} /> */}
                <img
                  className=""
                  src={`${process.env.REACT_APP_ROOT_URL + "/smallLogo.png"}`}
                  alt="logo"
                />
              </div>
            )}
          </div>
          <div
            style={{
              position: "absolute",
              opacity: 0,
              pointerEvents: "none",
              top: "-9999px",
              left: "-9999px",
            }}
          >
            {
              <StoreLedgerPdf
                tableRef={tableRef}
                reports={reports}
                openingQty={openingQty}
                openingAmount={openingAmount}
                openingRate={openingRate}
                closingAmount={closingAmount}
                closingQty={closingQty}
                closingRate={closingRate}
                dateTo={dateTo}
                dateFrom={dateFrom}
              />
            }
          </div>
        </div>
      </ContentLayout>
    </>
  );
};

export default StoreLedgerExpand;
