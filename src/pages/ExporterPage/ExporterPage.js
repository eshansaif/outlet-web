import React, { useContext, useEffect, useRef, useState } from "react";
import Exporter from "../../components/Exporter/Exporter";
import { Modal } from "../../utils/Modal";
import { AiOutlineSearch } from "react-icons/ai";
import { RiMoneyDollarCircleLine } from "react-icons/ri";
import { timeDiff, formatPrice } from "../../utils/Common";
import Pagination from "../../utils/pagination"; // Adjust the path accordingly
import { AppContext } from "../../context/context.js";
import ContentLayout from "../../layout/ContentLayout";
import DatePicker from "react-datepicker";
import { get, post } from "../../services/apiService";
import VendorListItem from "../../components/Invoice/VendorListItem.js";
import { useFlashMessage } from "../../context/FlashMessageContext";
import { BiPlus } from "react-icons/bi";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { useLocation } from 'react-router-dom';


const BASE_URL = process.env.REACT_APP_ROOT_URL;
const ExporterPage = () => {
  const {
    getFlashMessageStyle,
    setSuccessFlashMessage,
    flashMessage,
    setErrorFlashMessage,
  } = useFlashMessage(); // Retrieve the dispatch function from your state management library

  //---------------------
  const location = useLocation();
  const navigate = useNavigate();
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
      const exporterFeature = employeeData.role.features.find(
        (feature) => feature.name === "Exporter"
      );

      // Check if the "Exporter" feature and "Visible" option are both active
      if (exporterFeature && exporterFeature.status === 1) {

        // Grant access based on the route and permissions
        if (location.pathname === "/exporter") {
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

  const [showModal, setShowModal] = useState(false);
  const handleOpen = () => setShowModal(!showModal);
  const [exporter, setExporter] = useState(null);
  const [payment, setPayment] = useState(null);

  const [loading, setLoading] = useState(false);
  const loadingCallback = (loading) => {
    setLoading(loading);
  };

  //const navigate = useNavigate();

  const [warningMessage, setWarningMessage] = useState(false);

  const setData = {
    name: "abdullah",
  };
  const [exporterData, setExporterData] = useState([]);
  const [currentTotal, setCurrentTotal] = useState(0);
  const { state, isLoading, updateExporterOrderLists } = useContext(AppContext);
  const { exporterOrderLists, invoiceSetting } = state;

  const token = localStorage.getItem("token");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 20;
  const [showNavMenu, setShowNavMenu] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const [searchFilter, setSearchFilter] = useState({
    keyword: "",
    invoiceId: false,
    startDate: 0,
    endDate: new Date(),
  });
  useEffect(() => {
    //getExporterOrderList(currentPage);
    if (hasPermission) {
      getExporterOrderList(currentPage); // Only make the API call if permission is granted
    }
  }, [currentPage, searchFilter,payment, hasPermission]);

  const getExporterOrderList = (page) => {
    if (searchFilter.keyword !== "") {
      // const reqData = { keyword: searchKeyword };
      const data = {
        keyword: searchFilter.keyword,
        invoiceId: searchFilter.invoiceId,
        startDate: searchFilter.startDate,
        endDate: searchFilter.endDate,
      };
      console.log("search", data);
      loadingCallback(true);
      post(`search-exporter-order?page=${page}&limit=${perPage}`, data, token)
        .then((response) => {
          loadingCallback(false);
          if (response.status === 200) {
            const listData = response.data.data;
            setExporterData(response.data);
            setCurrentTotal(listData.length);

            const transformedVendorArray = listData.map((item) => ({
              id: item.id,
              icon: <RiMoneyDollarCircleLine />,
              name: item.exporter_name,
              booking_date: item.booking_date,
              purchase_number: item.purchased_product_count,
              received_product_no: item.received_product_count,
              purchase_amount: invoiceSetting?.currency_info?.code
                ? formatPrice(item.total_amount) +
                  " " +
                  invoiceSetting?.currency_info?.code
                : formatPrice(item.total_amount) + " BDT",
              due: invoiceSetting?.currency_info?.code
                ? formatPrice(item.due_amount) +
                  " " +
                  invoiceSetting?.currency_info?.code
                : formatPrice(item.due_amount) + " BDT",
            }));
            updateExporterOrderLists(transformedVendorArray);
          }
        })
        .catch((error) => {
          loadingCallback(false);
          console.log(error);
          localStorage.clear();
          localStorage.setItem("token", false);
          // Clear session and local storage
          localStorage.setItem("isPinVerify", false);

          navigate("/login");
        });
    } else {
      loadingCallback(true);
      get(`exporter-order-list?page=${page}&limit=${perPage}`, token)
        .then((response) => {
          loadingCallback(false);
          if (response.data.data) {
            const listData = response.data.data;

            setExporterData(response.data);
            setCurrentTotal(listData.length);

            const transformedVendorArray = listData.map((item) => ({
              id: item.id,
              icon: <RiMoneyDollarCircleLine />,
              name: item.exporter_name,
              booking_date: item.booking_date,
              purchase_number: item.purchased_product_count,
              received_product_no: item.received_product_count,
              purchase_amount: invoiceSetting?.currency_info?.code
                ? formatPrice(item.total_amount) +
                  " " +
                  invoiceSetting?.currency_info?.code
                : formatPrice(item.total_amount) + " BDT",
              due: invoiceSetting?.currency_info?.code
                ? formatPrice(item.due_amount) +
                  " " +
                  invoiceSetting?.currency_info?.code
                : formatPrice(item.due_amount) + " BDT",
            }));
            updateExporterOrderLists(transformedVendorArray);
          }
        })
        .catch((error) => {
          loadingCallback(false);
          console.log(error);
          localStorage.clear();
          localStorage.setItem("token", false);
          // Clear session and local storage
          localStorage.setItem("isPinVerify", false);

          //navigate("/login");
        });
    }
  };
  const onPageChange = (page) => {
    setCurrentPage(page);
  };
  const handleButtonClick = () => {
    console.log("Clicked");
    setShowNavMenu((prevShowNavMenu) => !prevShowNavMenu);
  };
  const handleClickOutside = (event) => {
    if (
      menuRef.current &&
      !menuRef.current.contains(event.target) &&
      buttonRef.current &&
      !buttonRef.current.contains(event.target)
    ) {
      setShowNavMenu(false);
    }
  };
  useEffect(() => {
    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  const showModalBeforeDelete = (id, index) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteData(id, index);
      }
    });
  };

  const deleteData = (id, index) => {
    loadingCallback(true);
    const reqData = { id: id };
    // Use your API service functions to make API requests here
    post("delete-exporter-order", reqData, token)
      .then((response) => {
        loadingCallback(false);
        if (response.success) {
          console.log("order deleted");
          setSuccessFlashMessage("Order deleted successfully.");

          getExporterOrderList(currentPage);
        } else {
          setErrorFlashMessage("Order delete failed.");
          console.log("booking delete failed");
        }
      })
      .catch((error) => {
        loadingCallback(false);
        if (error?.response?.status === 401) {
          localStorage.clear();
          localStorage.setItem("token", false);
          // Clear session and local storage
          localStorage.setItem("isPinVerify", false);

          navigate("/login");
        }
        console.log(error);
      });
  };


  const shouldRenderPagination =
    exporterData?.total != currentTotal && exporterData?.total > perPage;

  console.log("============");
  console.log(loading);
  return (
    <>
      <ContentLayout>
        {showModal ? (
          <Modal
            isOpen={showModal}
            setOpen={setShowModal}
            setData={setExporter}
            setWarningMessage={setWarningMessage}
            title="Exporter Info"
            formId="my_modal_exporter"
            loadingCallback={loadingCallback}
            navigate={navigate}
            type="exporter"
          />
        ) : null}

        <div className="bg-white rounded-[16px] px-4 py-4 mt-[30px]">
          <div className="flex flex-col md:flex-row justify-between mb-4">
            <div>
              <h1 className="text-[#000232] text-[22px] font-[600] font-lato mb-2">
                Exporter Order List
              </h1>
            </div>

            <div className="flex gap-2 justify-center">
              <div className="flex relative w-[95%]">
                <input
                  autoFocus
                  type="text"
                  className="bg-[#E5EDFF] rounded-[11px] w-[100%] pt-[14px] pr-[28px] pl-[35px] pb-[12px] placeholder:text-[#91919F] placeholder:text-[14px] focus:outline-none"
                  placeholder="Search Exporter"
                  onChange={(e) => {
                    // setSearchKeyword(e.target.value);
                    setSearchFilter({
                      ...searchFilter,
                      keyword: e.target.value,
                    });
                  }}
                />

                <div className="absolute top-[37%] left-[10px]">
                  <AiOutlineSearch className="text-base text-[#407BFF] font-bold"></AiOutlineSearch>
                </div>

                <div className="absolute top-[36%] right-[10px]">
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
                {showNavMenu && (
                  <div
                    ref={menuRef}
                    className="absolute z-50 mt-[2px] w-[230px] shadow-sm left-[15px] top-[50px] bg-[#FFF] border-1 border-solid p-3 rounded-[10px]"
                  >
                    <div
                      onClick={(e) =>
                        setSearchFilter({
                          ...searchFilter,
                          invoiceId: !searchFilter.invoiceId,
                        })
                      }
                      className="border-b-[1px] text-center text-sm border-solid  border-[#E7EBF4] py-[8px] font-nunito grid grid-cols-5 items-start"
                    >
                      <div className="">
                        <input
                          type="checkbox"
                          checked={searchFilter.invoiceId}
                          onChange={(e) =>
                            setSearchFilter({
                              ...searchFilter,
                              invoiceId: !searchFilter.invoiceId,
                            })
                          }
                          // className="bg-[#E5EDFF] p-3 "
                        />
                      </div>
                      <div className="">
                        <p className=" text-[#000] font-[500] ps-2 text-xs">
                          InvoiceId
                        </p>
                      </div>
                    </div>
                    <div>
                      <p className="p-2 text-md">Date</p>
                      <div className="flex justify-between w-full col-span-3 items-center mt-[5px] md:mt-0 flex-col md:flex-row font-nunito gap-4">
                        <div className="relative border-[#C1CFEF] py-1 border w-full flex-1 rounded-xl">
                          <DatePicker
                            selected={searchFilter.startDate}
                            onChange={(date) =>
                              setSearchFilter({
                                ...searchFilter,
                                startDate: date,
                              })
                            }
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
                            onChange={(date) =>
                              setSearchFilter({
                                ...searchFilter,
                                endDate: date,
                              })
                            }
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
                )}
              </div>

              <label
                onClick={handleOpen}
                htmlFor="my_modal_exporter"
                className="cursor-pointer bg-[#407BFF] rounded-[5px] text-[#FFF] text-sm font-nunito font-bold py-2.5 pl-[22px] pr-[24px] flex items-center gap-2"
              >
                <BiPlus className="text-xl"></BiPlus>
              </label>
            </div>
          </div>
          {flashMessage && (
            <div
              className={`font-bold text-2xl text-center font-nunito mb-3 ${getFlashMessageStyle(
                flashMessage.type
              )}`}
            >
              {flashMessage.text}
            </div>
          )}
          {loading && (
            <div className="custom-loader-logo">
              {/* <BeatLoader color={"#123abc"} size={20} /> */}
              <img
                className=""
                src={`${process.env.REACT_APP_ROOT_URL + "/smallLogo.png"}`}
                alt="logo"
              />
            </div>
          )}
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-4 font-nunito font-bold text-[14px] text-[#000232] border-b-[1px] border-solid border-[#E7EBF4]">
            <div className="py-[8px]">ID/Name</div>
            <div className="py-[8px] text-center hidden sm:block">
              Booking <br />
              Date
            </div>
            <div className="py-[8px] text-center hidden sm:block">
              Purchase <br />
              Product Number
            </div>
            <div className="py-[8px] text-center hidden sm:block">
              Received
              <br />
              Product Number
            </div>
            <div className="py-[8px] text-center">
              Due
              <br />
              Amount
            </div>
            <div className="py-[8px] text-center">
              Total
              <br />
              Amount
            </div>
            <div className="py-[8px] text-right pr-7">Action</div>
          </div>

          <div className="max-h-[70vh] overflow-y-auto">
            {exporterOrderLists &&
              exporterOrderLists.map((exporter, index) => (
                <Exporter
                  showModalBeforeDelete = {showModalBeforeDelete}
                  key={exporter.id}
                  index={index}
                  exporter={exporter}
                  loadingCallback={loadingCallback}
                  setSuccessFlashMessage={setSuccessFlashMessage}
                  token={token}
                  setPayment={setPayment}
                />
              ))}
          </div>
          <div className="hrtable"></div>
          {/* Pagination component */}
          {shouldRenderPagination && (
            // {invoiceData.length > 2 && (
            <Pagination
              // currentPage={invoiceList.current_page}
              lastPage={exporterData?.last_page}
              currentPage={currentPage}
              //lastPage={10}
              onPageChange={onPageChange}
            />
          )}
        </div>
      </ContentLayout>
    </>
  );
};

export default ExporterPage;
