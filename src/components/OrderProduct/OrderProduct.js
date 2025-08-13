import React, { useContext, useEffect, useRef, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import Swal from "sweetalert2";
import FormPayment from "../../forms/FormPayment";
import BarcodeReader from "react-barcode-reader";
import DatePicker from "react-datepicker";
import { get } from "../../services/apiService";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import warrantyIcon from "./../../assets/images/warranty-icon.png";
import ProductVariationIcon from "./../../assets/images/product-variation.png";
import {
  AiOutlineArrowLeft,
  AiOutlineArrowRight,
  AiOutlineSearch,
} from "react-icons/ai";
import { MdClose } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { BeatLoader } from "react-spinners";
import { Modal } from "../../utils/Modal";
import "./OrderProduct.css";
//import categoryDymmyImaage from "../../assits/product1.png";
import { GrFormClose } from "react-icons/gr";
import Pagination from "../../utils/pagination"; // Adjust the path accordingly
import { useFlashMessage } from "../../context/FlashMessageContext";
import { AppContext } from "../../context/context.js";
import SelectBox from "../../forms/Select.js";

import cardIcon from "../../assets/images/card.svg";
import moneyIcon from "../../assets/images/coin-hand.svg";
import qrIcon from "../../assets/images/qr_code.svg";
import wholeSale from "../../assets/images/wholesale.png";
import { formatPrice, eclipse, formatNumber } from "../../utils/Common";
import ItemSelectBox2 from "../../forms/ItemSelectBox2.js";
import { FlashMessage } from "../../utils/FlashMessage.js";
import { useLocation } from "react-router-dom";
import NotepadIcon from "../../pages/home/NotepadIcon.jsx";
import ChatPopup from "../home/calculator/ChatPopup/ChatPopup.js";
import InvoiceCustomerForm from "../../forms/InvoiceCustomerForm.js";
import SelectBox2 from "../../forms/Select2.js";
import TablePopupSelector from "../RestaurantTables/TablePopupSelector.jsx";

function SampleNextArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className="p-[6px] rounded-full absolute top-[40%] -right-[8px]"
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
      className="p-[6px] rounded-full absolute top-[40%] -left-[9px] z-50"
      style={{ ...style, display: "inline-block", background: "#7F8098" }}
      onClick={onClick}
    >
      <AiOutlineArrowLeft className="text-[#FFF] text-base font-bold"></AiOutlineArrowLeft>
    </div>
  );
}
const BASE_URL = process.env.REACT_APP_ROOT_URL;
const shop_logo = `${BASE_URL}/layoutlogo.svg`;

const OrderProduct = (props) => {
  const { type } = props;
  const {
    state,
    setPaperSize,
    setDeliveryMode,
    updateBrandList,
    updateFilteredCustomer,
    updateFilteredWholeSaler,
    updateWarrantyList,
    updateCountryList,
    countryList,
  } = useContext(AppContext);

  //---------------------
  const location = useLocation();
  const navigate = useNavigate();
  const [hasPermission, setHasPermission] = useState(false);
  const [is129Qty, setIs129Qty] = useState("");
  const [is129TotalPrice, setIs129TotalPrice] = useState("");
  const [initialValue129, setInitialValue129] = useState(null);
  const inputRefs = useRef({});
  const [billingType, setBillingType] = useState("billing");
  const [cashChange, setCashChange] = useState(0);

  // editable sub total
  const [editableSubtotals, setEditableSubtotals] = useState({});
  const [editablePrices, setEditablePrices] = useState({});

  // Add these states for user type 2 dropdown functionality
  const [selectedSearchIndex, setSelectedSearchIndex] = useState(0);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);

  //---------------------

  useEffect(() => {
    const employeeApiResponse = localStorage.getItem("employee");

    if (!employeeApiResponse) {
      setHasPermission(true);
      return;
    }

    if (employeeApiResponse) {
      const employeeData = JSON.parse(employeeApiResponse);

      console.log(employeeData);

      // Check for "Purchase Billing" permissions
      const purchaseFeature = employeeData.role.features.find(
        (feature) => feature.name === "Purchase"
      );

      if (purchaseFeature && purchaseFeature.status === 1) {
        const purchaseBillingOptionActive =
          purchaseFeature.feature_options.find(
            (option) =>
              option.name === "Purchase Billing" && option.status === 1
          );
        if (
          purchaseBillingOptionActive &&
          location.pathname === "/purchase-billing"
        ) {
          setHasPermission(true);
          return;
        }
      }

      // Check for "Sale Billing" permissions
      const saleFeature = employeeData.role.features.find(
        (feature) => feature.name === "Sale"
      );

      if (saleFeature && saleFeature.status === 1) {
        const saleBillingOptionActive = saleFeature.feature_options.find(
          (option) => option.name === "Sale Billing" && option.status === 1
        );
        if (saleBillingOptionActive && location.pathname === "/billing") {
          setHasPermission(true);
          return;
        }
      }

      // Default: Deny access
      setHasPermission(false);
      navigate("/dashboard", { replace: true });
      setTimeout(() => {
        Swal.fire({
          icon: "error",
          title: "Permission Denied",
          text: "You do not have permission for this feature.",
        });
      }, 100);
    }
  }, [navigate, location]);
  const online = location?.state?.online ?? false;
  const [orderType, setOrderType] = useState(!online);
  const [remarks, setRemarks] = useState(null);
  const [isRender, setIsRender] = useState(false);
  const [paymentList, setPaymentList] = useState([]);
  const [deliveryList, setDeliveryList] = useState([]);
  const [deliveryAccountList, setDeliveryAccountList] = useState([]);
  const [searchVarientItem, setSearchVarientItem] = useState(""); //this is the state for search of imei of varient item//
  const [selectedImeis, setSelectedImeis] = useState([]); // Track selected IMEIs
  const [status, setStatus] = useState(1);
  const [transactionDate, setTransactionDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const {
    getFlashMessageStyle,
    setSuccessFlashMessage,
    flashMessage,
    setErrorFlashMessage,
  } = useFlashMessage(); // Retrieve the dispatch function from your state management library
  const { currentUser, invoiceSetting } = state;
  const [category, setCategory] = useState("");
  const [categoryList, setCategoryList] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [filterItem, setFilterItem] = useState([]);
  const [invoice, setInvoice] = useState(null);
  const [customer, setCustomer] = useState(null);
  const [wholeSaler, setWholeSaler] = useState(null);
  const [seller, setSeller] = useState(null);
  const [vendor, setVendor] = useState(null);
  const [warningMessage, setWarningMessage] = useState(false);
  const [vat, setVat] = useState(
    invoiceSetting?.vat != "" ? Number(invoiceSetting?.vat) : 0
  );
  const [tax, setTax] = useState(
    invoiceSetting?.tax != "" ? Number(invoiceSetting?.tax) : 0
  );
  const [moodActive, setMoodActive] = useState(null);
  const [sizeActive, setSizeActive] = useState(null);
  const [sugarActive, setSugarActive] = useState(null);
  const [iceActive, setIceActive] = useState(null);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [pagination, setPagination] = useState([]);
  const [selectedFood, setSelectedFood] = useState(null);
  const [orderList, setOrderList] = useState([]);
  console.log("orderList.... ", orderList);
  const [categoryData, setCategoryData] = useState([]);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [moreDiscount, setMoreDiscount] = useState(0);
  const [totalMoreDiscount, setTotalMoreDiscount] = useState(0);
  const [selectedDiscountType, setSelectedDiscountType] = useState("");
  const [grandTotal, setGrandTotal] = useState(0);
  const [subTotalNew, setSubTotalNew] = useState(0);
  const [grandTotalAfterDiscount, setGrandTotalDiscounted] = useState(0);
  const [change, setChange] = useState(false);
  const [loader, setLoader] = useState(true);
  const [paymentAccountList, setPaymentAccountList] = useState([]);
  const [due, setDue] = useState(0.0);
  const [paidAmount, setPaidAmount] = useState(0.0);
  const [selectedProductWarrantyList, setSelectedProductWarrantyList] =
    useState([]);
  const [deliveryAmount, setDeliveryAmount] = useState(0);
  const [isHandToHand, setisHandToHand] = useState(false);
  const [saveNoRedirect, setSaveNoRedirect] = useState(false);
  const [imeis, setImeis] = useState([]);
  const [subtotalPurchasePrice, setSubtotalPurchasePrice] = useState(0); // Control subtotalPurchasePrice with state
  const [warrantyModal, setWarrantyModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showModalWholeSaler, setShowModalWholeSaler] = useState(false);
  const [showDeliveryModal, setShowDeliveryModal] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [warehouseList, setWarehouseList] = useState([]);
  const [warehouse, setWarehouse] = useState("");
  const MAX_MOBILE_SCREEN_WIDTH = 767;
  const [product129, setProduct129] = useState(null);
  const [product129Fields, setProduct129Fields] = useState({});
  // const [scannedImei,setScannedImei] = useState(0);
  const [scannedAmount, setScannedAmount] = useState(0);
  let subtotal = 0;
  // Calculate totals
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));
  const [exchangeSubtotal, setExchangeSubtotal] = useState(0);

  useEffect(() => {
    setOrderType(!online);
  }, [online]);
  const getCountryList = () => {
    const page = 1;
    const perPage = 100;
    axios
      .get(
        `${process.env.REACT_APP_API_URL}get-countries?page=${page}&limit=${perPage}`,
        {
          headers: {
            authorization: `Bearer ${token} `,
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        if (response.data.success) {
          console.log("resData " + response.data.data);
          updateCountryList(response.data.data);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleInputChange129 = (id, field, value) => {
    setProduct129Fields((prevProductField) =>
      orderList.find((product) =>
        product.id === id
          ? setProduct129({ ...product129, [field]: value })
          : product
      )
    );
  };

  const getWarehouseList = () => {
    axios
      .get(`${process.env.REACT_APP_API_URL}warehouses-list`, {
        headers: {
          authorization: `Bearer ${token} `,
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        if (response.data.success) {
          console.log("wareHouseData " + response.data.data);
          setWarehouseList(response.data.data);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    if (warehouseList.length == 0 && type === "purchase") {
      if (hasPermission) {
        getWarehouseList();
      }
    }
  }, [warehouseList, type, hasPermission]);

  useEffect(() => {
    if (orderList.length == 0) {
      setSubTotalNew(0);
      setGrandTotal(0);
      setGrandTotalDiscounted(0);
      setPaidAmount(0);
      setTotalMoreDiscount(0);
      setMoreDiscount(0);
      setDue(0);
      setMoney("");
      setDeliveryAmount(0);
      return;
    }
    let discountTotal = 0;
    let subtotaln = 0;
    orderList.forEach((orderFood) => {
      let discount = 0;
      if (type == "purchase" || type == "wholesale") {
        discount = 0;
      } else {
        if (
          (orderFood?.discount_type === "Percentage" ||
            orderFood?.discount_type === "2") &&
          orderFood?.discount
        ) {
          discount = formatPrice(
            orderFood?.retails_price * (orderFood?.discount / 100)
          );
        } else {
          discount = orderFood?.discount;
        }
      }
      let subtotalPrice = 0;
      if (type == "purchase") {
        if (user.type == 8) {
          if (orderFood.variantsSum) {
            subtotalPrice = orderFood.variants.reduce(
              (s, item) => s + Number(item.product129Price),
              0
            );
          } else {
            subtotalPrice = formatPrice(
              orderFood?.qty * (orderFood?.product129Price - discount)
            );
          }
        } else if (orderFood.variantsSum) {
          subtotalPrice = orderFood.variants.reduce(
            (s, item) => (s += Number(item.purchase_price)),
            0
          );
        } else {
          subtotalPrice = formatPrice(
            orderFood?.qty * (orderFood?.purchase_price - discount)
          );
        }
        subtotaln += Number(subtotalPrice);
      } else if (type == "wholesale") {
        subtotalPrice = formatPrice(
          orderFood?.qty * (orderFood?.wholesale_price - discount)
        );
        subtotaln += Number(subtotalPrice);
      } else {
        if (user.type == 8) {
          subtotalPrice = formatPrice(
            orderFood?.product129Qty * (orderFood?.product129Price - discount)
          );
          subtotaln += Number(subtotalPrice);
        } else {
          // isExchangeMap[orderFood.id] ?  (orderFood.qty * (orderFood?.purchase_price - discount)) : (orderFood.qty * (orderFood?.retails_price - discount));
          console.log(" orderFood ", orderFood);
          console.log(
            " isExchangeMap[orderFood.id] ",
            isExchangeMap[orderFood.id],
            " !orderFood.imei_id ",
            !orderFood.imei_id,
            " orderFood.variantsSum ",
            orderFood.variantsSum
          );
          if (
            isExchangeMap[orderFood.id] &&
            !orderFood.imei_id &&
            orderFood.variantsSum &&
            !orderFood.onExchange
          ) {
            console.log("inside iF............");
            // Subtract variants' purchase price sum from the sale price
            subtotalPrice = formatPrice(
              orderFood.qty *
                (orderFood.retails_price - discount - orderFood.sale_price)
            );
            // -
            // orderFood.variants.reduce(
            //   (s, item) => (s += Number(item.purchase_price)),
            //   0
            // );
          } else if (
            isExchangeMap[orderFood.id] &&
            orderFood.imei_id &&
            !orderFood.onExchange
          ) {
            console.log("inside Else iF 1............");
            // Default exchange logic without variants
            subtotalPrice = formatPrice(
              orderFood.qty * (orderFood.retails_price - discount)
            );
            // -
            // formatPrice(
            //   orderFood.qty * (orderFood.purchase_price - discount)
            // );
          } else if (isExchangeMap[orderFood.id] && !orderFood.imei_id) {
            console.log("inside Else iF 2............"); ////////////////////////////////////////
            // Default exchange logic without variants
            subtotalPrice = formatPrice(
              orderFood.onExchange
                ? /* orderFood.qty * orderFood.purchase_price * -1 */ 0
                : orderFood.qty *
                    (orderFood.retails_price -
                      discount -
                      orderFood.variants.reduce(
                        (s, item) => (s += Number(item.retails_price)),
                        0
                      ))
            );
            setExchangeSubtotal(orderFood.qty * orderFood.purchase_price);
            // -
            // formatPrice(
            //   orderFood.qty * (orderFood.purchase_price - discount)
            // );
          } else {
            console.log("inside Esle............");
            // Default logic for non-exchange
            subtotalPrice = formatPrice(
              orderFood.selectedVariantId
                ? orderFood.qty *
                    (Number(orderFood.selectedVariantPrice) - discount)
                : orderFood.qty * (orderFood.retails_price - discount) ////////////////////////////////////
            );
          }
          console.log(
            "subtotalPrice.......................... ",
            subtotalPrice
          );
          console.log(
            "Number(subtotalPrice).......................... ",
            Number(subtotalPrice)
          );
          console.log(
            "subtotaln before inside if.......................... ",
            subtotaln
          );
          subtotaln += Number(subtotalPrice);
          console.log(
            "subtotaln inside IF.......................... ",
            subtotaln
          );
        }
      }

      //discountTotal += formatPrice(orderFood.current_stock * discount);
    });
    console.log("subtotaln.......................... ", subtotaln);
    setSubTotalNew(subtotaln);
    //const vats = formatPrice(0.15 * subtotal);
    //const taxes = formatPrice(0.1 * subtotal);
    let vats = vat && vat > 0 ? (vat / 100) * subtotaln : 0;
    let taxes = tax && tax > 0 ? (tax / 100) * subtotaln : 0;
    //const vats = 0;
    //const taxes = 0;
    if (type === "purchase") {
      vats = 0;
      taxes = 0;
    }
    const grandTotalnew = formatPrice(subtotaln + Number(vats) + Number(taxes));
    setGrandTotal(grandTotalnew);
    setGrandTotalDiscounted(
      formatPrice(
        Number(grandTotalnew) +
          Number(deliveryAmount) -
          Number(totalMoreDiscount)
      )
    );
    // setGrandTotalDiscounted(formatPrice(Number(grandTotalnew) + Number(deliveryAmount)));
    // setPaidAmount(formatPrice(Number(grandTotalnew) - Number(totalMoreDiscount) - Number(due)));
    setDue(
      Number(grandTotalnew) +
        Number(deliveryAmount) -
        Number(paidAmount) -
        Number(totalMoreDiscount)
    );
  }, [orderList, totalMoreDiscount, paidAmount, deliveryAmount]);

  useEffect(() => {
    setDue(Number(grandTotalAfterDiscount) - paidAmount);
  }, [paidAmount]);

  const getCategoryList = () => {
    axios
      .get(`${process.env.REACT_APP_API_URL}get-all-category`, {
        headers: {
          authorization: `Bearer ${token} `,
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        if (response.data.success) {
          console.log(response.data.data.data);
          setCategoryList(response.data.data.data);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };
  useEffect(() => {
    getCategoryList();
  }, []);

  const handleChangeSelectCategory = (name, option) => {
    const { value, label } = option;
    console.log("name option ..", name, option);
    if (name === "category_id") {
      // If the selected category changes, filter and update the subcategories
      if (value != "Select Category") {
        setCategory(value);
      }
      if (value == "Select Category") {
        setCategory("");
      }
    }
  };

  const getCategoryProducts = () => {
    axios
      .post(
        `${process.env.REACT_APP_API_URL}top-sales-by-category`,
        {
          limit: 40,
          category_id: category,
        },
        {
          headers: {
            authorization: `Bearer ${token} `,
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        if (response.data.success) {
          console.log("Response for filtered products..", filteredProducts);
          console.log(
            "Response for category products..",
            response.data.data.data
          );
          setFilteredProducts(response.data.data.data);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    getCategoryProducts();
  }, [category]);

  const notify = (type, msg) => {
    if (type == "success") {
      toast.success(msg, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        // transition: Bounce,
      });
    }
    if (type == "error") {
      toast.error(msg, {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        // transition: Bounce,
      });
    }
  };

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      document.documentElement.clientWidth <= MAX_MOBILE_SCREEN_WIDTH
    ) {
      setIsMobile(true);
    }

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [isMobile]);

  const handleResize = () => {
    if (
      typeof window !== "undefined" &&
      document.documentElement.clientWidth <= MAX_MOBILE_SCREEN_WIDTH
    ) {
      setIsMobile(true);
    } else {
      setIsMobile(false);
    }
  };

  const [showNavMenu, setShowNavMenu] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  const [searchFilter, setSearchFilter] = useState({
    keyword: "",
    categoryId: false,
    subCategoryId: false,
    unitId: false,
    brandId: false,
    product_type: "",
    imei: false,
    stockIn: false,
    stockOut: false,
    startDate: 0,
    endDate: new Date(),
  });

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

  const handleChangePaidAmount = (value) => {
    //if value is number then set the value
    if (!isNaN(value)) {
      // if (value <= Number(grandTotalAfterDiscount)) {
      console.log(value);
      if (value[0] == "0") {
        value = String(value).slice(1, value?.length);
        setPaidAmount(value);
      } else {
        if (value > Number(grandTotalAfterDiscount)) {
          return;
        } else {
          setPaidAmount(value);
        }
      }
      setDue(Number(grandTotalAfterDiscount) - value);
      // }
      // else {
      //   return;
      // }
    } else {
      return;
    }
  };
  const handleChangeDeliveryAmount = (value) => {
    //if value is number then set the value
    if (!orderList.length) {
      showModalWarning("Please Select A product");
      return;
    }
    if (!/[0-9.]/.test(String(value).slice(-1))) {
      setDeliveryAmount(0);
      return;
    }
    const parseFlat = parseFloat(value);
    if (!isNaN(parseFlat) && parseFlat) {
      // if (value <= Number(grandTotalAfterDiscount)) {
      console.log(value);
      if (value[0] == "0") {
        value = String(value).slice(1, value?.length);
        setDeliveryAmount(value);
      } else {
        setDeliveryAmount(value);
      }
      // setGrandTotalDiscounted(Number(grandTotalAfterDiscount) + parseFloat(value));
      // }
      // else {
      //   return;
      // }
    } else {
      setDeliveryAmount(0);
    }
  };
  // useEffect(()=>{
  //   handleChangePaidAmount(paidAmount)
  // },[paidAmount])

  const handleChangeWarehouse = (e) => {
    e.preventDefault();
    setWarehouse(e.target.value);
  };

  const handleChangeDiscount = (value) => {
    // if not integer then return
    if (isNaN(value)) {
      setMoreDiscount();
      return;
    }
    if (selectedDiscountType === "Percentage" || selectedDiscountType === "2") {
      // Check if the discount percentage is 100%
      if (value > 100) {
        // Set the discount equal to the grand total
        setTotalMoreDiscount(0);
        setMoreDiscount(0);
      } else {
        // Apply other percentage discount
        setTotalMoreDiscount(formatPrice(Number(grandTotal) * (value / 100)));
        setMoreDiscount(value);
      }
    } else {
      // If discount type is not percentage, set the discount directly
      //but discount should not be more than grand total
      if (value > Number(grandTotal)) {
        setTotalMoreDiscount(0);
        setMoreDiscount(0);
      } else {
        setTotalMoreDiscount(value);
        setMoreDiscount(value);
      }
    }
  };

  const handleChangeDiscountType = (e) => {
    const { name, value } = e.target;
    setSelectedDiscountType(value);
  };
  const [loading, setLoading] = useState(false);
  const loadingCallback = (loading) => {
    setLoading(loading);
  };
  //const navigate = useNavigate();

  const [money, setMoney] = useState("");

  let vats = 0;
  let taxes = 0;
  let discountTotal = 0;
  //let grandTotal = 0;
  const discountType = ["Fixed", "Percentage"];

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedValue, setSelectedValue] = useState("A4");
  const [firstTime, setfirstTime] = useState(true);
  const perPage = 15;

  // const [prevSearchKeyword, setPrevSearchKeyword] = useState('');

  // product api ----------->>>>>
  const getTopSaleProductlist = (page) => {
    if (
      searchFilter.keyword ||
      searchFilter.brandId ||
      searchFilter.categoryId ||
      searchFilter.subCategoryId ||
      searchFilter.unitId ||
      searchFilter.stockIn ||
      searchFilter.stockOut
    ) {
      // //setCurrentPage(1);
      // if (firstTime) {
      //   //loadingCallback(true);
      //   setfirstTime(false);
      // }
      // getFilteredProductlist(page, searchKeyword);
      // console.log("custom search");
      getFilteredProductlist2(page);
    } else {
      if (firstTime) {
        setLoader(true);
        //loadingCallback(true);
        setfirstTime(false);
      }
      // console.log("get data array");
      loadingCallback(true);
      axios
        .get(
          `${process.env.REACT_APP_API_URL}top-sales?page=${page}&limit=${perPage}`,
          {
            headers: {
              authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        )
        .then((response) => {
          setLoader(false);
          loadingCallback(true);
          if (response.data.success) {
            loadingCallback(false);
            setFilterItem(response?.data?.data?.data);
            setFilteredProducts(response?.data?.data?.data);
            const produ = response?.data?.data?.data;
            produ?.map((valu) => {
              // console.log(valu?.current_stock);
            });
            setPagination(response?.data?.data);
            setSelectedFood(response?.data?.data?.data[0]);
            if (response?.data?.data?.data[0]?.image_path) {
              setSelectedFoodImg(response?.data?.data?.data[0]?.image_path);
            }
          }
        })
        .catch((error) => {
          console.log(error);
          loadingCallback(false);
          if (error?.response?.status === 401) {
            localStorage.clear();
            localStorage.setItem("token", false);
            // Clear session and local storage
            localStorage.setItem("isPinVerify", false);

            navigate("/login");
          }
        });
    }
  };

  useEffect(() => {
    // Check if the search keyword has changed
    // const isSearchKeywordChanged = searchKeyword !== prevSearchKeyword;

    // Update the previous search keyword
    // setPrevSearchKeyword(searchKeyword);

    // If it's a new search keyword, set the page to 1
    if (searchKeyword) {
      setCurrentPage(1);
      // setfirstTime(true);
    } else {
      // It's the same search keyword, proceed with your logic
      if (firstTime) {
        setfirstTime(false);
      }
      if (hasPermission) {
        getTopSaleProductlist(currentPage, searchKeyword);
      }
    }
  }, [currentPage, searchKeyword, firstTime, hasPermission]);

  useEffect(() => {
    // getProductData();
    const updateProduct = filterItem.filter((curElement) => {
      return curElement?.category_id === category;
    });
    //setFilteredProducts(updateProduct);
  }, [category, filterItem]);

  const [selectedPaymentAccountList, setSelectedPaymentAccountList] = useState(
    []
  );
  const [filteredAccountList, setFilteredAccountList] = useState({});

  console.log("selectedPaymentAccountList... ", selectedPaymentAccountList);

  const getPayment = () => {
    loadingCallback(true);
    axios
      .get(`${process.env.REACT_APP_API_URL}payment-type-list`, {
        headers: {
          authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        if (response.data.success) {
          loadingCallback(false);
          console.log("payment Response... ", response?.data?.data?.data);
          const paymentList = response?.data?.data?.data || [];

          // Find the "cash" item
          const cashItem = paymentList.find(
            (item) => item.type_name.toLowerCase() === "cash"
          );

          // Filter out the cash item from the rest
          const otherItems = paymentList.filter(
            (item) => item.type_name.toLowerCase() !== "cash"
          );

          // Re-arrange so that "cash" is always first (if it exists)
          const reorderedList = cashItem
            ? [cashItem, ...otherItems]
            : paymentList;

          setPaymentList(reorderedList);
        }
      })
      .catch((error) => {
        navigate("/login");
        console.log(error);
      });
  };

  useEffect(() => {
    if (hasPermission) {
      getPayment();
      getWarranty();
      getPaymentAccountList();
      getDelivery();
      getDeliveryAccountList();
    }
  }, [currentPage, hasPermission]);

  useEffect(() => {
    getDelivery();
    getDeliveryAccountList();
  }, [currentPage]);

  useEffect(() => {
    if (showPaymentModal) {
      getPaymentAccountList();
    }
  }, [showPaymentModal]);

  useEffect(() => {
    getWarranty();
  }, []);

  // payment type category
  const getPaymentAccountList = () => {
    loadingCallback(true);
    axios
      .get(`${process.env.REACT_APP_API_URL}payment-type-category-list`, {
        headers: {
          authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        if (response?.data.success) {
          loadingCallback(false);
          setPaymentAccountList(response?.data?.data?.data);
        }
      })
      .catch((error) => {
        navigate("/login");
        console.log(error);
      });
  };
  // payment type category  ends   ->>>>>

  const handleSelectChange = (event) => {
    setChange(true);
    setSelectedValue(event.target.value);
    setPaperSize(event.target.value);
  };

  const getFilteredProductlist2 = (page) => {
    const data = {
      keyword: searchFilter.keyword,
      categoryId: searchFilter.categoryId,
      subCategoryId: searchFilter.subCategoryId,
      unitId: searchFilter.unitId,
      brandId: searchFilter.brandId,
      product_type: searchFilter.product_type,
      imei: searchFilter.imei,
      stockIn: searchFilter.stockIn,
      stockOut: searchFilter.stockOut,
    };
    // console.log('type',type)
    // check if data.keyword string length is greater than 2
    if (
      type === "purchase" &&
      (data.brandId || data.unitId
        ? data.keyword.length >= 2
        : data.keyword.length >= 3)
    ) {
      setLoader(true);
      const token = localStorage.getItem("token");
      axios
        .post(
          `${process.env.REACT_APP_API_URL}search-product-purchase?page=${page}&limit=${perPage}`,
          // { keyword: searchKeyword },
          data,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        )
        .then((response) => {
          //loadingCallback(false);
          setLoader(false);

          if (response.status === 200) {
            console.log("Search Data", response.data);
            //setCategoryData(response.data.data.data);
            setFilterItem(response?.data?.data?.data);
            setFilteredProducts(response?.data?.data?.data);
            setPagination(response?.data?.data);
            setSelectedFood(response?.data?.data?.data[0]);
            setProductVariants(response?.data?.data?.data[0]?.product_variants);
            if (response?.data?.data?.data[0]?.image_path) {
              setSelectedFoodImg(response?.data?.data?.data[0]?.image_path);
            }
          } else {
            console.log("Data Not Found!");
          }
        })
        .catch((error) => {
          loadingCallback(false);
          //setLoader(false)
          console.log(error);
          if (error?.response?.status === 401) {
            localStorage.clear();
            localStorage.setItem("token", false);
            // Clear session and local storage
            localStorage.setItem("isPinVerify", false);
            navigate("/login");
          }
        });
    } else if (
      type != "purchase" &&
      (data.brandId || data.unitId
        ? data.keyword.length >= 2
        : data.keyword.length >= 3)
    ) {
      setLoader(true);
      const token = localStorage.getItem("token");
      axios
        .post(
          `${process.env.REACT_APP_API_URL}search-product?page=${page}&limit=${perPage}`,
          // { keyword: searchKeyword },
          data,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        )
        .then((response) => {
          //loadingCallback(false);
          setLoader(false);

          if (response.status === 200) {
            // console.log("Search Data", response.data);
            //setCategoryData(response.data.data.data);
            setFilterItem(response?.data?.data?.data);
            setFilteredProducts(response?.data?.data?.data);
            setPagination(response?.data?.data);
            setSelectedFood(response?.data?.data?.data[0]);
            if (response?.data?.data?.data[0]?.image_path) {
              setSelectedFoodImg(response?.data?.data?.data[0]?.image_path);
            }
          } else {
            console.log("Data Not Found!");
          }
        })
        .catch((error) => {
          loadingCallback(false);
          //setLoader(false)
          console.log(error);
          if (error?.response?.status === 401) {
            localStorage.clear();
            localStorage.setItem("token", false);
            // Clear session and local storage
            localStorage.setItem("isPinVerify", false);
            navigate("/login");
          }
        });
    }
  };

  useEffect(() => {
    // getFilteredProductlist2(currentPage);
    getFilteredProductlist2(currentPage);
    if (hasPermission) {
      //getTopSaleProductlist(currentPage);
    }
  }, [searchFilter, hasPermission]);

  const showModalWarning = (msg, data = null) => {
    Swal.fire({
      title: msg,
      text: "",
      icon: "warning",
    });
  };
  ////////////////////////////////////////////////////////////////////////////handleSelectedFood Function
  const handleSelectedFood = (
    newItem,
    order = "increment",
    userId,
    button = null,
    inx
  ) => {
    // console.log("selected Product", item);
    const item = { ...newItem };
    if (
      type != "purchase" &&
      item.have_product_variant === 1 &&
      !item.selectedVariantId
    ) {
      return;
    }
    const isVariantAlreadyInOrderList = orderList.some(
      (orderItem) => orderItem.selectedVariantId === item.selectedVariantId
    );
    // console.log(item)
    // return
    setProduct129(item);
    // if(type != 'purchase' && (item?.stock_unit_no)===0 && isImeis ){
    //   console.log("true1");
    //   showModalWarning('This product is stockout test!');
    //   return;
    // }
    if (
      //item?.have_variant != "1" && // Skip the logic if the item has a variant
      item?.product_type !== "service" &&
      type !== "purchase" &&
      item?.is_variable_weight === 0 &&
      Number.parseInt(item?.current_stock ? item?.current_stock : 0) <= 0 &&
      !item.onExchange
    ) {
      setSelectedFood(item);
      if (item?.image_path) {
        setSelectedFoodImg(item.image_path);
      }
      showModalWarning("This product is stockout!");
      console.log("Reached stockout......................1");
      return;
    }

    const existingIndex = orderList.findIndex(
      (orderItem) => orderItem?.id === item?.id
    );

    if (order == "decrement") {
      // Item already exists, update its current_stock
      // for non-variable weight product
      if (item?.is_variable_weight == 0) {
        const updatedOrderList = [...orderList];
        const parseQty =
          userId == 8 && type !== "purchase"
            ? parseFloat(updatedOrderList[existingIndex].product129Qty)
            : parseFloat(updatedOrderList[existingIndex]?.qty);
        if (parseQty <= 1) {
          handleDelete(existingIndex);
        } else if (item.have_product_variant == 1 && button === "decrement") {
          console.log(
            "ITEM EXIST Decrement AND PRODUCT VARIANT......................"
          );
          const updatedOrderList = [...orderList];
          const parseQty = parseFloat(updatedOrderList[inx]?.qty);
          updatedOrderList[inx].qty = parseQty - 1;
          setOrderList(updatedOrderList);

          const cashItem = paymentList.find(
            (item) => item.type_name.toLowerCase() === "cash"
          );

          if (cashItem && cashItem.payment_type_category?.length > 0) {
            const newAccount = {
              AccountName: cashItem.type_name,
              Amount: 0,
              account_number: cashItem.payment_type_category[0].account_number,
              methodName: cashItem.type_name,
              payment_type_category_id: cashItem.payment_type_category[0].id,
              payment_type_id: cashItem.id,
            };

            setSelectedPaymentAccountList((prev) => [...prev, newAccount]);
          }
          setPaymentData([cashItem?.id]);
          setMoney(cashItem?.type_name);
          setShowSeller(true);
        } else {
          const initialVariationData = Array.from(
            { length: Number.parseInt(parseQty - 1) },
            () => ({
              ...variationForm,
              product_id: item.id,
              purchase_price: item.purchase_price,
              wholesale_price: item.wholesale_price,
              retails_price: item.retails_price,
            })
          );
          updatedOrderList[existingIndex].variantsSum = 0;
          updatedOrderList[existingIndex].variants = initialVariationData;
          if (userId == 8) {
            updatedOrderList[existingIndex].product129Qty = parseQty - 1;
          } else {
            updatedOrderList[existingIndex].qty = parseQty - 1;
          }

          // Add this after quantity updates for user type 2 and purchase (Added by saif)
          if ((user?.type == "1" || user?.type == "2") && type == "purchase") {
            setEditableSubtotals((prev) => ({
              ...prev,
              [item.id]:
                updatedOrderList[existingIndex].purchase_price *
                updatedOrderList[existingIndex].qty,
            }));
          }

          setOrderList(updatedOrderList);
          const cashItem = paymentList.find(
            (item) => item.type_name.toLowerCase() === "cash"
          );

          setPaymentData([cashItem?.id]);
          setMoney(cashItem?.type_name);
        }
      } else if (item?.is_variable_weight == 1) {
        const updatedOrderList = [...orderList];
        const parseQty =
          userId == 8 && type !== "purchase"
            ? parseFloat(updatedOrderList[existingIndex].product129Qty)
            : parseFloat(updatedOrderList[existingIndex]?.qty);
        console.log("Reached");
        if (parseQty <= 0.1) {
          handleDelete(existingIndex);
        } else {
          const initialVariationData = Array.from(
            {
              length: Number.parseInt(
                parseQty > 1 ? parseQty - 1 : (parseQty - 0.1).toFixed(2)
              ),
            },
            () => ({
              ...variationForm,
              product_id: item.id,
              purchase_price: item.purchase_price,
              wholesale_price: item.wholesale_price,
              retails_price: item.retails_price,
            })
          );

          updatedOrderList[existingIndex].variantsSum = 0;
          updatedOrderList[existingIndex].variants = initialVariationData;
          if (user.type == 8) {
            updatedOrderList[existingIndex].product129Qty =
              parseQty > 1 ? parseQty - 1 : (parseQty - 0.1).toFixed(2);
          } else {
            updatedOrderList[existingIndex].qty =
              parseQty > 1 ? parseQty - 1 : (parseQty - 0.1).toFixed(2);
          }
          // console.log(updatedOrderList)
          setOrderList(updatedOrderList);
          const cashItem = paymentList.find(
            (item) => item.type_name.toLowerCase() === "cash"
          );

          if (cashItem && cashItem.payment_type_category?.length > 0) {
            const newAccount = {
              AccountName: cashItem.type_name,
              Amount: 0,
              account_number: cashItem.payment_type_category[0].account_number,
              methodName: cashItem.type_name,
              payment_type_category_id: cashItem.payment_type_category[0].id,
              payment_type_id: cashItem.id,
            };

            setSelectedPaymentAccountList((prev) => [...prev, newAccount]);
          }

          setPaymentData([cashItem?.id]);
          setMoney(cashItem?.type_name);
          setShowSeller(true);
        }
      }
    } else {
      //const current_stock = item.current_stock;
      if (
        existingIndex !== -1 &&
        !item.onExchange &&
        !item.have_product_variant == 1
      ) {
        // Item already exists, update its current_stock
        if (item?.is_variable_weight == 0) {
          const updatedOrderList = [...orderList];
          const parseQty =
            userId == 8 && type !== "purchase"
              ? parseFloat(updatedOrderList[existingIndex].product129Qty)
              : parseFloat(updatedOrderList[existingIndex]?.qty);
          if (
            item?.have_variant !== "1" && //added this logic for skip the have vairant product
            item?.product_type != "service" &&
            type != "purchase" &&
            item.current_stock < parseQty + 1
          ) {
            console.log("true1");
            showModalWarning("This product is stockout!", item);
            return;
          } else {
            const initialVariationData = Array.from(
              { length: Number.parseInt(parseQty + 1) },
              () => ({
                ...variationForm,
                product_id: item.id,
                purchase_price: item.purchase_price,
                wholesale_price: item.wholesale_price,
                retails_price: item.retails_price,
              })
            );
            updatedOrderList[existingIndex].variantsSum = 0;
            updatedOrderList[existingIndex].variants = initialVariationData;
            if (user.type == 8 && type !== "purchase") {
              updatedOrderList[existingIndex].product129Qty = parseQty + 1;
            } else {
              updatedOrderList[existingIndex].qty = parseQty + 1;
            }
            setOrderList(updatedOrderList);

            // Add this after quantity updates for user type 2 and purchase
            if ((user?.type == "1" || user?.type == "2") && type == "purchase") {
              setEditableSubtotals((prev) => ({
                ...prev,
                [item.id]:
                  updatedOrderList[existingIndex].purchase_price *
                  updatedOrderList[existingIndex].qty,
              }));
            }

            const cashItem = paymentList.find(
              (item) => item.type_name.toLowerCase() === "cash"
            );

            if (cashItem && cashItem.payment_type_category?.length > 0) {
              const newAccount = {
                AccountName: cashItem.type_name,
                Amount: 0,
                account_number:
                  cashItem.payment_type_category[0].account_number,
                methodName: cashItem.type_name,
                payment_type_category_id: cashItem.payment_type_category[0].id,
                payment_type_id: cashItem.id,
              };

              setSelectedPaymentAccountList((prev) => [...prev, newAccount]);
            }

            setPaymentData([cashItem?.id]);
            setMoney(cashItem?.type_name);
            setShowSeller(true);
          }
        } else if (item?.is_variable_weight == 1) {
          const updatedOrderList = [...orderList];
          const parseQty =
            userId == 8 && type !== "purchase"
              ? parseFloat(updatedOrderList[existingIndex].product129Qty)
              : parseFloat(updatedOrderList[existingIndex]?.qty);
          if (
            item?.product_type != "service" &&
            type != "purchase" &&
            item.current_stock < parseQty + 0.1
          ) {
            console.log("true2");
            showModalWarning("This product is stockout!", item);
            return;
          } else {
            const initialVariationData = Array.from(
              {
                length: Number.parseInt(
                  parseQty > 0.9 ? parseQty + 1 : (parseQty + 0.1).toFixed(2)
                ),
              },
              () => ({
                ...variationForm,
                product_id: item.id,
                purchase_price: item.purchase_price,
                wholesale_price: item.wholesale_price,
                retails_price: item.retails_price,
              })
            );
            updatedOrderList[existingIndex].variantsSum = 0;
            updatedOrderList[existingIndex].variants = initialVariationData;
            if (user.type == 8) {
              updatedOrderList[existingIndex].product129Qty =
                parseQty > 0.9 ? parseQty + 1 : (parseQty + 0.1).toFixed(2);
            } else {
              updatedOrderList[existingIndex].qty =
                parseQty > 0.9 ? parseQty + 1 : (parseQty + 0.1).toFixed(2);
            }
            setOrderList(updatedOrderList);

            const cashItem = paymentList.find(
              (item) => item.type_name.toLowerCase() === "cash"
            );

            if (cashItem && cashItem.payment_type_category?.length > 0) {
              const newAccount = {
                AccountName: cashItem.type_name,
                Amount: 0,
                account_number:
                  cashItem.payment_type_category[0].account_number,
                methodName: cashItem.type_name,
                payment_type_category_id: cashItem.payment_type_category[0].id,
                payment_type_id: cashItem.id,
              };

              setSelectedPaymentAccountList((prev) => [...prev, newAccount]);
            }

            setPaymentData([cashItem?.id]);
            setMoney(cashItem?.type_name);
            setShowSeller(true);
          }
        }
      } else if (
        item.have_product_variant == 1 &&
        button === "increment" &&
        type === "purchase"
      ) {
        console.log("ITEM EXIST AND PRODUCT VARIANT......................");
        const updatedOrderList = [...orderList];
        const parseQty = parseFloat(updatedOrderList[inx]?.qty);
        updatedOrderList[inx].qty = parseQty + 1;
        setOrderList(updatedOrderList);

        const cashItem = paymentList.find(
          (item) => item.type_name.toLowerCase() === "cash"
        );
        if (cashItem && cashItem.payment_type_category?.length > 0) {
          const newAccount = {
            AccountName: cashItem.type_name,
            Amount: 0,
            account_number: cashItem.payment_type_category[0].account_number,
            methodName: cashItem.type_name,
            payment_type_category_id: cashItem.payment_type_category[0].id,
            payment_type_id: cashItem.id,
          };

          setSelectedPaymentAccountList((prev) => [...prev, newAccount]);
        }
        setPaymentData([cashItem?.id]);
        setMoney(cashItem?.type_name);
        setShowSeller(true);
      } else if (
        item.have_product_variant == 1 &&
        isVariantAlreadyInOrderList &&
        type != "purchase"
      ) {
        console.log(
          "ITEM EXIST AND PRODUCT VARIANT FOR SALE INCREASE......................"
        );
        const updatedOrderList = [...orderList];
        console.log(
          " updatedOrderList[inx] ... ",
          updatedOrderList[inx],
          "inx ... ",
          inx
        );
        const parseQty = parseFloat(updatedOrderList[inx]?.qty);
        if (item.selectedVariantId) {
          if (parseQty >= item.selectedVariantQuantity) {
            showModalWarning("Product variant stock out");
            return;
          } else {
            updatedOrderList[inx].qty = parseQty + 1;
          }
        } else {
          updatedOrderList[inx].qty = parseQty + 1;
        }

        setOrderList(updatedOrderList);
        const cashItem = paymentList.find(
          (item) => item.type_name.toLowerCase() === "cash"
        );
        if (cashItem && cashItem.payment_type_category?.length > 0) {
          const newAccount = {
            AccountName: cashItem.type_name,
            Amount: 0,
            account_number: cashItem.payment_type_category[0].account_number,
            methodName: cashItem.type_name,
            payment_type_category_id: cashItem.payment_type_category[0].id,
            payment_type_id: cashItem.id,
          };

          setSelectedPaymentAccountList((prev) => [...prev, newAccount]);
        }
        setPaymentData([cashItem?.id]);
        setMoney(cashItem?.type_name);
        setShowSeller(true);
      } else {
        console.log("ITEM DOESENT EXIST......................");
        item.qty = 1;
        // Item doesn't exist, add it to the orderList with current_stock 1
        const initialVariationData = Array.from(
          { length: Number.parseInt(1) },
          () => ({
            ...variationForm,
            product_id: item.id,
            purchase_price: item.purchase_price,
            wholesale_price: item.wholesale_price,
            retails_price: item.retails_price,
          })
        );
        item.variants = initialVariationData;
        item.variantsSum = 0;
        let newOrderArr = [...orderList, item];
        if (item.selectedVariantId) {
          setProductVariantIndex(0);
        }
        setOrderList(newOrderArr);

        // Add this after quantity updates for user type 2 and purchase
        if ((user?.type == "1" || user?.type == "2") && type == "purchase") {
          setEditableSubtotals((prev) => ({
            ...prev,
            [item.id]: item.purchase_price * item.qty,
          }));
        }

        const cashItem = paymentList.find(
          (item) => item.type_name.toLowerCase() === "cash"
        );

        if (cashItem && cashItem.payment_type_category?.length > 0) {
          const newAccount = {
            AccountName: cashItem.type_name,
            Amount: 0,
            account_number: cashItem.payment_type_category[0].account_number,
            methodName: cashItem.type_name,
            payment_type_category_id: cashItem.payment_type_category[0].id,
            payment_type_id: cashItem.id,
          };

          setSelectedPaymentAccountList((prev) => [...prev, newAccount]);
        }

        setPaymentData([cashItem?.id]);
        setMoney(cashItem?.type_name);
        setShowSeller(true);

        const value = {
          id: item?.id,
          warranty: [
            {
              id: "",
              product_id: item?.id,
              warranty_id: "",
              warranties_count: item.warranties_count
                ? item.warranties_count
                : "",
              name: item.warrenty ? item.warrenty : "",
            },
          ],
        };

        // if (item?.warranties_count !== null && item?.warrenty !== null) {
        if (
          selectedProductWarrantyList &&
          selectedProductWarrantyList?.length
        ) {
          const newWarrantyList = [...selectedProductWarrantyList, value];
          setSelectedProductWarrantyList(newWarrantyList);
        } else {
          setSelectedProductWarrantyList([value]);
        }
        //   console.log("warranty1", value);
        //   setSelectedProductWarrantyList([value]);
        // }
        // else{
        //   console.log("warranty2", value);
        // }
      }
      //item.current_stock -= 1;
      setSelectedFood(item);
      if (item?.image_path) {
        setSelectedFoodImg(item.image_path);
      }
    }

    setTimeout(() => {
      inputRefs.current[newItem.id]?.focus();
    }, 0);
  };

  const handleSelectedFoodForImei = (newItem, order = "increment") => {
    // console.log("selected Product", item);
    const item = { ...newItem };
    console.log("handleSelectedFoodForImei.............. ");
    console.log("item .......... ", item);
    console.log("OrederList .......... ", orderList);
    const existingIndex = orderList.findIndex(
      (orderItem) => orderItem?.imei_id === item?.imei_id
    );

    if (order == "decrement") {
      // Item already exists, update its current_stock
      const updatedOrderList = [...orderList];
      const parseQty =
        user.type == 8
          ? parseFloat(updatedOrderList[existingIndex].product129Qty)
          : parseFloat(updatedOrderList[existingIndex]?.qty);
      if (parseQty <= 1) {
        handleDelete(existingIndex);
      } else {
        const initialVariationData = Array.from(
          { length: Number.parseInt(parseQty - 1) },
          () => ({
            ...variationForm,
            product_id: item.id,
            purchase_price: item.purchase_price,
            wholesale_price: item.wholesale_price,
            retails_price: item.retails_price,
            storage: item.storage,
            color: item.color,
            color_code: t.color_code,
            ram: item.ram,
            battery_life: item.battery_life,
            region: item.region,
            product_condition: item.product_condition,
            image_path: item.image_path,
          })
        );
        updatedOrderList[existingIndex].variantsSum = 0;
        updatedOrderList[existingIndex].variants = initialVariationData;
        updatedOrderList[existingIndex].qty = parseQty - 1;
        setOrderList(updatedOrderList);
      }
    } else {
      //const current_stock = item.current_stock;
      console.log("ExistingIndex........... ", existingIndex);
      if (existingIndex !== -1) {
        // Item already exists, update its current_stock
        const updatedOrderList = [...orderList];
        const parseQty =
          user.type == 8
            ? parseFloat(updatedOrderList[existingIndex].product129Qty)
            : parseFloat(updatedOrderList[existingIndex]?.qty);
        if (
          item?.product_type != "service" &&
          type != "purchase" &&
          item.current_stock < parseQty + 1
        ) {
          showModalWarning("This product is stockout!", item);
          return;
        } else {
          const initialVariationData = Array.from(
            { length: Number.parseInt(parseQty + 1) },
            () => ({
              ...variationForm,
              product_id: item.id,
              purchase_price: item.purchase_price,
              wholesale_price: item.wholesale_price,
              retails_price: item.retails_price,
              storage: item.storage,
              color: item.color,
              color_code: t.color_code,
              ram: item.ram,
              battery_life: item.battery_life,
              region: item.region,
              product_condition: item.product_condition,
              image_path: item.image_path,
            })
          );
          updatedOrderList[existingIndex].variantsSum = 0;
          updatedOrderList[existingIndex].variants = initialVariationData;
          if (user.type == 8) {
            updatedOrderList[existingIndex].product129Qty = parseQty + 1;
            console.log(updatedOrderList[existingIndex].product129Qty);
          } else {
            updatedOrderList[existingIndex].qty = parseQty + 1;
          }
          console.log("updatedOrderList ", updatedOrderList);
          setOrderList(updatedOrderList);
        }
      } else {
        item.qty = 1;
        // Item doesn't exist, add it to the orderList with current_stock 1
        const initialVariationData = Array.from(
          { length: Number.parseInt(1) },
          () => ({
            ...variationForm,
            product_id: item.id,
            purchase_price: item.purchase_price,
            wholesale_price: item.wholesale_price,
            retails_price: item.retails_price,
          })
        );
        item.variants = initialVariationData;
        item.variantsSum = 0;
        let newOrderArr = [...orderList, item];
        console.log("newOrderArr in else........ ", newOrderArr);
        setOrderList(newOrderArr);

        const value = {
          id: item?.id,
          warranty: [
            {
              id: "",
              product_id: item?.id,
              warranty_id: "",
              warranties_count: item.warranties_count
                ? item.warranties_count
                : "",
              name: item.warrenty ? item.warrenty : "",
            },
          ],
        };

        // if (item?.warranties_count !== null && item?.warrenty !== null) {
        if (
          selectedProductWarrantyList &&
          selectedProductWarrantyList?.length
        ) {
          const newWarrantyList = [...selectedProductWarrantyList, value];
          setSelectedProductWarrantyList(newWarrantyList);
        } else {
          setSelectedProductWarrantyList([value]);
        }
        //   console.log("warranty1", value);
        //   setSelectedProductWarrantyList([value]);
        // }
        // else{
        //   console.log("warranty2", value);
        // }
      }
      //item.current_stock -= 1;
      console.log("item in else............ ", item);
      setSelectedFood(item);
      if (item?.image_path) {
        setSelectedFoodImg(item.image_path);
      }
    }
  };

  const [selectedFoodImg, setSelectedFoodImg] = useState(null);
  const handleSelectedFoodImage = (imgPath = "") => {
    setSelectedFoodImg(imgPath);
  };

  const handleSelectedFoodQtyHoverMove = (item, e) => {
    console.log("function call");
    if (e.target.value.slice(-1) == ".") {
      const existingIndex = orderList.findIndex(
        (orderItem) => orderItem?.id === item?.id
      );
      const updatedOrderList = [...orderList];
      updatedOrderList[existingIndex].qty = 0;
      setOrderList(updatedOrderList);
    }
  };
  const variationForm = {
    product_id: "",
    name: "",
    serial: "",
    purchase_price: 0,
    wholesale_price: 0,
    retails_price: 0,
    discount_type: 0,
    storage: "",
    color: "",
    color_code: "",
    ram: "",
    battery_life: "",
    region: "",
    product_condition: "",
    image_path: "",
    quantity: 1,
  };

  const handleSelectedItemQty129 = (item, field, e) => {
    const qty = e.target.value;
    const modifiedQty = qty.split("x")[1];
    const parsedQty = parseInt(modifiedQty, 10);
    const parsedPrice = parseInt(e.target.value);
    const existingIndex = orderList.findIndex(
      (orderItem) => orderItem?.id === item.id
    );
    console.log("INSIDE.................handleSelectedItemQty129");
    if (
      type !== "purchase" &&
      orderList[existingIndex] &&
      orderList[existingIndex].current_stock < parsedQty
    ) {
      showModalWarning("This product is stockout!", item);
      return;
    }

    if (field === "qty") {
      if (existingIndex !== -1) {
        const updatedOrderList = [...orderList];
        if (
          item.selectedVariantId &&
          parsedQty > item.selectedVariantQuantity
        ) {
          showModalWarning("Product variant stock out");
          return;
        }
        updatedOrderList[existingIndex] = {
          ...updatedOrderList[existingIndex],
          product129Qty: parsedQty,
        };
        setOrderList(updatedOrderList);
      }
    }

    if (field === "price") {
      if (existingIndex !== -1) {
        const updatedOrderList = [...orderList];
        updatedOrderList[existingIndex] = {
          ...updatedOrderList[existingIndex],
          product129Price: parsedPrice,
        };
        setOrderList(updatedOrderList);
      }
    }
  };

  // const handleSelectedFoodQty = (item, e, inx) => {
  //   console.log("inside... handleSelectedFoodQty item", item);

  //   const qty = e.target.value.startsWith("x")
  //     ? e.target.value.slice(1)
  //     : e.target.value;
  //   console.log("inside... handleSelectedFoodQty qty", qty);
  //   const parsedQty = parseFloat(qty);
  //   const existingIndex = orderList.findIndex(
  //     (orderItem) => orderItem?.id === item.id
  //   );
  //   console.log("inside... handleSelectedFoodQty existingIndex", existingIndex);
  //   console.log("inside... handleSelectedFoodQty inx", inx);
  //   console.log(
  //     "inside... handleSelectedFoodQty -> item.selectedVariantId, ",
  //     item.selectedVariantId,
  //     parsedQty,
  //     item.selectedVariantQuantity
  //   );
  //   const updatedOrderList = [...orderList];
  //   if (item.selectedVariantId && parsedQty > item.selectedVariantQuantity) {
  //     showModalWarning("Product variant stock out");
  //     updatedOrderList[inx ?? existingIndex].qty = item.selectedVariantQuantity;
  //     setOrderList(updatedOrderList);
  //     return;
  //   }
  //   if (qty[0] == "0" && qty.length == 2 && qty[1] != ".") {
  //     updatedOrderList[inx ?? existingIndex].qty = parsedQty;

  //     const initialVariationData = Array.from(
  //       { length: Number.parseFloat(qty) },
  //       () => ({
  //         ...variationForm,
  //         product_id: item.id,
  //         purchase_price: item.purchase_price,
  //         wholesale_price: item.wholesale_price,
  //         retails_price: item.retails_price,
  //       })
  //     );
  //     // updatedOrderList[existingIndex].qty = qty;

  //     updatedOrderList[inx ?? existingIndex].variants = initialVariationData;
  //     // console.log("increate data", updatedOrderList);
  //     setOrderList(updatedOrderList);

  //   } else if (qty && (inx ?? existingIndex) !== -1 && !isNaN(qty)) {
  //     const existingProductIndex = filteredProducts.filter(
  //       (filteredItem) => filteredItem?.id === item?.id
  //     );
  //     // Item already exists, update its current_stock
  //     const updatedOrderList = [...orderList];
  //     // if (type != 'purchase' && existingProductIndex && existingProductIndex[0] && existingProductIndex[0].current_stock < qty) {
  //     if (
  //       item?.product_type != "service" &&
  //       type != "purchase" &&
  //       existingProductIndex &&
  //       existingProductIndex[0] &&
  //       existingProductIndex[0].current_stock < parsedQty
  //     ) {
  //       showModalWarning("This product is stockout!", item);
  //       return;
  //     } else {
  //       //console.log("inside 1 " + qty)
  //       const initialVariationData = Array.from(
  //         { length: qty /* Number.parseInt(qty) */ },
  //         () => ({
  //           ...variationForm,
  //           product_id: item.id,
  //           purchase_price: item.purchase_price,
  //           wholesale_price: item.wholesale_price,
  //           retails_price: item.retails_price,
  //         })
  //       );
  //       //console.log("inside 2 " + qty)
  //       updatedOrderList[inx ?? existingIndex].qty =
  //         parsedQty /* parseInt(qty) */;
  //       updatedOrderList[inx ?? existingIndex].variants = initialVariationData;
  //       //console.log("increate data", updatedOrderList);
  //       //console.log("inside 3 " + qty)

  //       setOrderList(updatedOrderList);
  //       //console.log("inside 4 " + qty)
  //       //console.log("update " +updatedOrderList[inx ?? existingIndex].qty);
  //     }
  //   } else {
  //     const updatedOrderList = [...orderList];
  //     updatedOrderList[inx ?? existingIndex].qty = 0;
  //     updatedOrderList[inx ?? existingIndex].variants = [];
  //     setOrderList(updatedOrderList);
  //   }
  // };
  ///////////////////////////////////////////////////////////////////////////////////////

  const handleSelectedFoodQty = (item, e, inx) => {
  console.log("inside... handleSelectedFoodQty item", item);
  const qty = e.target.value.startsWith("x")
    ? e.target.value.slice(1)
    : e.target.value;
  console.log("inside... handleSelectedFoodQty qty", qty);
  const parsedQty = parseFloat(qty);
  const existingIndex = orderList.findIndex(
    (orderItem) => orderItem?.id === item.id
  );
  console.log("inside... handleSelectedFoodQty existingIndex", existingIndex);
  console.log("inside... handleSelectedFoodQty inx", inx);
  console.log(
    "inside... handleSelectedFoodQty -> item.selectedVariantId, ",
    item.selectedVariantId,
    parsedQty,
    item.selectedVariantQuantity
  );
  const updatedOrderList = [...orderList];
  if (item.selectedVariantId && parsedQty > item.selectedVariantQuantity) {
    showModalWarning("Product variant stock out");
    updatedOrderList[inx ?? existingIndex].qty = item.selectedVariantQuantity;
    setOrderList(updatedOrderList);
    // Update subtotal when quantity changes
    if (type === "purchase" && (user?.type == "1" || user?.type == "2")) {
      const updatedItem = updatedOrderList[inx ?? existingIndex];
      const newSubtotal = (updatedItem.purchase_price * updatedItem.qty).toFixed(2);
      setEditableSubtotals((prev) => ({
        ...prev,
        [item.id]: newSubtotal,
      }));
      // ADD THIS LINE:
  setEditablePrices((prev) => ({ ...prev, [item.id]: undefined }));
    }
    return;
  }
  if (qty[0] == "0" && qty.length == 2 && qty[1] != ".") {
    updatedOrderList[inx ?? existingIndex].qty = parsedQty;
    const initialVariationData = Array.from(
      { length: Number.parseFloat(qty) },
      () => ({
        ...variationForm,
        product_id: item.id,
        purchase_price: item.purchase_price,
        wholesale_price: item.wholesale_price,
        retails_price: item.retails_price,
      })
    );
    // updatedOrderList[existingIndex].qty = qty;
    updatedOrderList[inx ?? existingIndex].variants = initialVariationData;
    // console.log("increate data", updatedOrderList);
    setOrderList(updatedOrderList);
    // Update subtotal when quantity changes
    if (type === "purchase" && (user?.type == "1" || user?.type == "2")) {
      const updatedItem = updatedOrderList[inx ?? existingIndex];
      const newSubtotal = (updatedItem.purchase_price * updatedItem.qty).toFixed(2);
      setEditableSubtotals((prev) => ({
        ...prev,
        [item.id]: newSubtotal,
      }));
      // ADD THIS LINE:
  setEditablePrices((prev) => ({ ...prev, [item.id]: undefined }));
    }
  } else if (qty && (inx ?? existingIndex) !== -1 && !isNaN(qty)) {
    const existingProductIndex = filteredProducts.filter(
      (filteredItem) => filteredItem?.id === item?.id
    );
    // Item already exists, update its current_stock
    const updatedOrderList = [...orderList];
    // if (type != 'purchase' && existingProductIndex && existingProductIndex[0] && existingProductIndex[0].current_stock < qty) {
    if (
      item?.product_type != "service" &&
      type != "purchase" &&
      existingProductIndex &&
      existingProductIndex[0] &&
      existingProductIndex[0].current_stock < parsedQty
    ) {
      showModalWarning("This product is stockout!", item);
      return;
    } else {
      //console.log("inside 1 " + qty)
      const initialVariationData = Array.from(
        { length: qty /* Number.parseInt(qty) */ },
        () => ({
          ...variationForm,
          product_id: item.id,
          purchase_price: item.purchase_price,
          wholesale_price: item.wholesale_price,
          retails_price: item.retails_price,
        })
      );
      //console.log("inside 2 " + qty)
      updatedOrderList[inx ?? existingIndex].qty =
        parsedQty /* parseInt(qty) */;
      updatedOrderList[inx ?? existingIndex].variants = initialVariationData;
      //console.log("increate data", updatedOrderList);
      //console.log("inside 3 " + qty)
      setOrderList(updatedOrderList);
      // Update subtotal when quantity changes
      if (type === "purchase" && (user?.type == "1" || user?.type == "2")) {
        const updatedItem = updatedOrderList[inx ?? existingIndex];
        const newSubtotal = (updatedItem.purchase_price * updatedItem.qty).toFixed(2);
        setEditableSubtotals((prev) => ({
          ...prev,
          [item.id]: newSubtotal,
        }));
        // ADD THIS LINE:
  setEditablePrices((prev) => ({ ...prev, [item.id]: undefined }));
      }
      //console.log("inside 4 " + qty)
      //console.log("update " +updatedOrderList[inx ?? existingIndex].qty);
    }
  } else {
    const updatedOrderList = [...orderList];
    updatedOrderList[inx ?? existingIndex].qty = 0;
    updatedOrderList[inx ?? existingIndex].variants = [];
    setOrderList(updatedOrderList);
    // Update subtotal when quantity changes
    if (type === "purchase" && (user?.type == "1" || user?.type == "2")) {
      const updatedItem = updatedOrderList[inx ?? existingIndex];
      const newSubtotal = (updatedItem.purchase_price * updatedItem.qty).toFixed(2);
      setEditableSubtotals((prev) => ({
        ...prev,
        [item.id]: newSubtotal,
      }));
      // ADD THIS LINE:
  setEditablePrices((prev) => ({ ...prev, [item.id]: undefined }));
    }
  }
};


  const handleSelectedFoodPrice = (item, price, idx) => {
    //const newPriceStr = String(price);
    console.log(item);
    const newPriceStr = price;
    const existingIndex = orderList.findIndex(
      (orderItem) => orderItem?.id === item?.id
    );
    if (typeof newPriceStr === "string" && newPriceStr.slice(-1) == ".") {
      const updatedOrderList = [...orderList];
      updatedOrderList[existingIndex].purchase_price = newPriceStr;
      setOrderList(updatedOrderList);
      return;
    }
    // const newPrice = parseFloat(newPriceStr) / parseInt(item.qty);
    // Skip parsing while typing; only process full numbers or decimals
    const newPrice = newPriceStr ? newPriceStr / item.qty : 0; //const newPrice = newPriceStr ? parseFloat(newPriceStr) / parseInt(item.qty) : 0;
    if (price && newPrice && existingIndex !== -1 && !isNaN(newPrice)) {
      //
      const updatedOrderList = [...orderList];
      if (updatedOrderList[idx].variantsSum) {
        updatedOrderList[idx].variantsSum = 0;
      }
      // Only update when there is a valid number input
      updatedOrderList[idx].purchase_price = !isNaN(newPrice) ? newPrice : 0; //!isNaN(newPrice) ? newPrice : 0
      // console.log('updatedOrderList ', updatedOrderList[idx].purchase_price);
      setSubtotalPurchasePrice(updatedOrderList[idx].purchase_price);
      setOrderList(updatedOrderList);
    } else {
      const updatedOrderList = [...orderList];
      updatedOrderList[existingIndex].purchase_price = 0;
      setOrderList(updatedOrderList);
      setSubtotalPurchasePrice(0);
    }
  };

  // Function to select the whole input value on focus
  const handleFocus = (event) => {
    event.target.select();
  };

  const handleSelectedFoodPriceBilling = (item, price, idx, type) => {
    console.log("type checking", item);
    //const newPriceStr = String(price)
    const newPriceStr = price;
    const existingIndex = orderList.findIndex(
      (orderItem) => orderItem?.id === item?.id
    );
    // if(newPriceStr.slice(-1)=='.'){
    //   const updatedOrderList = [...orderList];
    //   updatedOrderList[existingIndex].purchase_price = newPriceStr;
    //   setOrderList(updatedOrderList);
    //   return;
    // }
    // console.log("orderList", idx,price,item);
    const newPrice =
      user.type == 8 && type === "billing"
        ? newPriceStr / item?.product129Qty
        : newPriceStr / item.qty; // const newPrice = parseFloat(newPriceStr) / parseInt(item.qty);

    if (type === "wholesale") {
      if (price && newPrice && existingIndex !== -1 && !isNaN(newPrice)) {
        const updatedOrderList = [...orderList];
        if (updatedOrderList[idx].variantsSum) {
          updatedOrderList[idx].variantsSum = 0;
        }
        updatedOrderList[idx].wholesale_price = newPrice + item.discount;
        setOrderList(updatedOrderList);
      } else {
        const updatedOrderList = [...orderList];
        updatedOrderList[existingIndex].wholesale_price = 0 + item.discount;
        setOrderList(updatedOrderList);
      }
    }
    console.log("Price String.......... ", price);
    console.log("Price Qty Divided.......... ", newPrice);
    if (
      price &&
      newPrice &&
      existingIndex !== -1 &&
      !isNaN(newPrice) &&
      user.type == 8
    ) {
      const updatedOrderList = [...orderList];
      if (updatedOrderList[idx].variantsSum) {
        updatedOrderList[idx].variantsSum = 0;
      }
      updatedOrderList[idx].product129Price = newPrice + item.discount;
      setOrderList(updatedOrderList);
    } else if (!item.onExchange) {
      console.log("Insedie 1st else ...........");
      const updatedOrderList = [...orderList];
      updatedOrderList[existingIndex].product129Price = 0 + item.discount;
      setOrderList(updatedOrderList);
    }
    if (
      price &&
      newPrice &&
      existingIndex !== -1 &&
      !isNaN(newPrice) &&
      !item.onExchange
    ) {
      console.log("Insedie 2nd if ...........");
      const updatedOrderList = [...orderList];
      if (updatedOrderList[idx].variantsSum) {
        updatedOrderList[idx].variantsSum = 0;
      }
      updatedOrderList[idx].retails_price = newPrice + item.discount;
      updatedOrderList[idx].selectedVariantPrice = newPrice + item.discount;
      setOrderList(updatedOrderList);
    } else if (!item.onExchange) {
      console.log("Insedie 2nd else ...........");
      const updatedOrderList = [...orderList];
      updatedOrderList[existingIndex].retails_price = 0 + item.discount;
      setOrderList(updatedOrderList);
    } else {
      const updatedOrderList = [...orderList];
      updatedOrderList[idx].purchase_price = newPrice;
      if (updatedOrderList[idx]?.variants?.length > 0) {
        updatedOrderList[idx].variants[0].purchase_price = newPrice;
      }
      setOrderList(updatedOrderList);
      //setSelectedItem(updatedOrderList[idx]);
    }
  };

  // useEffect(()=>{
  //   console.log("order product", orderList);
  // },[orderList])

  const [paymentData, setPaymentData] = useState([]);

  const handleDeliveryClicks = () => {
    if (!orderList.length) {
      showModalWarning("Please Select A product");
      return;
    }
  };

  useEffect(() => {}, [orderList]);

  const handleClicks = (data) => {
    setIsRender(true);
    // console.log('orderList ',orderList)
    console.log("Billing Type............ ", billingType);
    if (
      billingType == "billing" &&
      deliveryFormData?.deliveryName?.toLowerCase() === "pathao" &&
      pathaoStore.store_id === ""
    ) {
      showModalWarning("Please Select Pathao Store!");
      return;
    }

    if (
      billingType == "billing" &&
      deliveryFormData?.deliveryName?.toLowerCase() === "pathao" &&
      pathaoCity.city_id === ""
    ) {
      showModalWarning("Please Select Pathao City!");
      return;
    }

    if (
      billingType == "billing" &&
      deliveryFormData?.deliveryName?.toLowerCase() === "pathao" &&
      pathaoZone.zone_id === ""
    ) {
      showModalWarning("Please Select Pathao Zone!");
      return;
    }

    if (billingType == "billing" && user.type == 4 && selectedTable == "") {
      showModalWarning("Please Select Table for order!");
      return;
    }
    if (
      type == "purchase" &&
      orderList?.every(
        (order) =>
          order.have_variant == 1 &&
          order.variants?.every((variation) => variation.serial == "")
      )
    ) {
      showModalWarning(
        "Please Enter Variation Information for Variation Product!"
      );
      return;
    }
    const filteredOrders = orderList?.filter(
      (order) =>
        order.onExchange === true &&
        order.have_variant == 1 &&
        order.variants?.every((variation) => variation.serial == "")
    );
    if (billingType === "exchange" && filteredOrders.length > 0) {
      showModalWarning(
        "Please Enter Variation Information for Exchange Product!"
      );
      return;
    }
    if (!orderList.length) {
      showModalWarning("Please Select A product");
      return;
    }
    /* name: "",
    method_id: 0,
    account_id: 0,
    account_number: "",
    methodLabel: "",
    accountLabel: "",
    type_name: "", */
    // else{
    setShowPaymentModal(!showPaymentModal);
    setPaidAmount(0);
    // console.log("paydata ", paymentData)
    console.log("data " + JSON.stringify(data));
    let val = paymentList.find((items) => {
      return items?.type_name == data?.type_name;
    });
    setFilteredAccountList(val.payment_type_category);
    if (val) {
      setFormData({
        ...formData,
        payment_id: data?.id,
        account_id: data?.payment_type_category[0]?.id,
        account_number: data?.payment_type_category[0]?.account_number,
      });
      setMoney(data?.type_name);
    }
    if (showPaymentModal) {
      setPaymentData((prevPaymentData) => [...prevPaymentData, data]);

      // setSelectedPaymentAccountList([]);
    } else {
      setPaymentData([data]);
    }
    // }
  };

  const handlePurchesClicks = (active) => {
    if (active === "cash" || active === "card" || active === "qr") {
      return setMoney(active);
    }
  };

  const handleDelete = async (index) => {
    if (user.type == 8) {
      setInitialValue129(null);
      setIs129TotalPrice("");
      setIs129Qty("");
    }
    // console.log(index);
    // const findImei = imeis.find( e => e.product_id===orderList[index].id);
    // if(findImei) {
    const newImeis = imeis.filter((e) => e.product_id !== orderList[index].id);
    setImeis(newImeis);
    // }

    const newOrderList = [...orderList];
    newOrderList.splice(index, 1); // Remove the item from the copied array
    setOrderList(newOrderList);

    const newWarrantyList = [...selectedProductWarrantyList];
    newWarrantyList.splice(index, 1);
    setSelectedProductWarrantyList(newWarrantyList);
  };
  //  const handleDelete=(index)=>{
  //   console.log(index)
  //   const newOrderList = [...orderList];
  //   newOrderList.splice(index, 1); // Remove the item from the copied array
  //   setOrderList(newOrderList);
  //  }

  // Calculate the number of products to show in the carousel
  const numberOfProducts = Math.min(filteredProducts.length - 2, 5); // Set a maximum number of 7 products

  let settings = {};

  if (isMobile) {
    settings = {
      className: "sliderArea w-[300px]",
      dots: false,
      infinite: true,
      speed: 500,
      slidesToShow: 1, // Adjust slidesToShow based on the number of products
      slidesToScroll: 1, // Adjust slidesToScroll as well
      variableWidth: true,
      nextArrow: <SampleNextArrow />,
      prevArrow: <SamplePrevArrow />,
    };
  } else {
    settings = {
      //className: "sliderArea w-[920px]",
      className:
        "sliderArea md:max-w-[550px] lg:max-w-[600px] 2xl:max-w-[800px]",
      dots: false,
      infinite: true,
      speed: 500,
      slidesToShow: 2, // Adjust slidesToShow based on the number of products
      slidesToScroll: 3, // Adjust slidesToScroll as well
      variableWidth: true,
      nextArrow: <SampleNextArrow />,
      prevArrow: <SamplePrevArrow />,
    };
  }

  const [deliveryFormData, setDeliveryFormData] = useState({
    deliveryName: "",
    deliveryId: "",
    companyName: "",
    companyId: "",
    customerName: customer?.name ?? "",
    customerAddress: customer?.address ?? "",
    customerPhone: customer?.mobile_number ?? "",
    deliveryFee: "",
    parcel_type: "",
    delivery_area: "",
    note: "",
  });
  // const [isHold, setIsHold] = useState(false);
  // const paymentDetailsMap = {
  //   payment_type_id: "",
  //   payment_type_category_id: "",
  //   payment_amount: ""
  // }

  const [formData, setFormData] = useState({
    name: "",
    method_id: 0,
    account_id: 0,
    account_number: "",
    methodLabel: "",
    accountLabel: "",
    type_name: "",
  });

  useEffect(() => {
    setDeliveryFormData({
      ...deliveryFormData,
      customerName: customer?.name ?? "",
      customerAddress: customer?.address ?? "",
      customerPhone: customer?.mobile_number ?? "",
    });
  }, [customer]);

  const [isExchangeMap, setIsExchangeMap] = useState({});

  const defaultPayment = paymentList.find(
    (p) => p.type_name.toLowerCase() == "cash"
  );

  // Initialize state with the default payment
  const [
    selectedPaymentAccountListForExchange,
    setSelectedPaymentAccountListForExchange,
  ] = useState(defaultPayment);

  useEffect(() => {
    console.log(
      "selectedPaymentAccountListForExchange......... ",
      selectedPaymentAccountListForExchange
    );
    console.log("defaultPayment......... ", defaultPayment);

    // Ensure default payment is set when component mounts or paymentList updates
    if (!selectedPaymentAccountListForExchange) {
      setSelectedPaymentAccountListForExchange(defaultPayment);
    }
    console.log(
      "selectedPaymentAccountListForExchange.........After ",
      selectedPaymentAccountListForExchange
    );
  }, [paymentList]);

  console.log(
    "selectedPaymentAccountListForExchange........ outside",
    selectedPaymentAccountListForExchange
  );

  let exchangedProducts = orderList.filter((item) => isExchangeMap[item.id]);

  // const [paymentMap, setPaymentMap] = useState([])
  const handleSubmitOrder = async (value, isSave = false) => {
    // Check if exchangedProducts exist and handle their variants
    if (isExchangeMap) {
      orderList.forEach((product) => {
        if (
          exchangedProducts.some((exProduct) => exProduct.id === product.id)
        ) {
          console.log(
            "exchanged product Inside onSubmit with condition ",
            exchangedProducts
          );
          product.variation = exchangedProducts.find(
            (exProduct) => exProduct.id === product.id && !exProduct.imei_id
          ).variants;
        }
      });
    }

    // Separate exchanged products and others
    const exchangedProductsList = orderList.filter((product) =>
      exchangedProducts.some(
        (exProduct) => exProduct.id === product.id && !exProduct.imei_id
      )
    );
    console.log(
      "exchangedProductsList.................. ",
      exchangedProductsList
    );
    const remainingProducts = orderList.filter(
      (product) =>
        product.imei_id ||
        product.have_variant === null ||
        product.have_variant == 0
    );
    console.log("remainingProducts.................. ", remainingProducts);
    console.log("OrderList in exchange Product ", orderList);

    console.log(exchangedProductsList);
    // return
    // console.log(remainingProducts);

    // console.log("status Data", status, type, value);
    if (change === false) {
      setSelectedValue("A4");
      setPaperSize("A4");
    }
    //const { pay_mode, paid_amount, sub_total } = isSave ? values : values.target.elements;
    // {
    //         "product_id": 1,
    //         "qty": 1,
    //         "price": 1,
    //         "mode": 1,
    //         "size": 1,
    //         "sales_id": 1
    //     },
    // Transform orderList array
    let transformedProductArray = orderList.map((item) => ({
      product_id: item?.id,
      qty:
        user.type == 8 && type !== "purchase" ? item.product129Qty : item.qty,
      price:
        type === "purchase"
          ? user.type == 8
            ? item?.product129Price
            : item?.purchase_price
          : type === "wholesale"
          ? item.wholesale_price
          : item?.discount_type === "Percentage" || item?.discount_type === "2"
          ? user.type == 8
            ? item.product129Price -
              item?.product129Price * (item.discount / 100)
            : item.retails_price - item?.retails_price * (item.discount / 100)
          : user.type == 8
          ? item?.product129Price - item?.discount
          : item?.retails_price - item?.discount,

      retails_price: item?.retails_price || 0, // This will be included automatically
      mode: 1,
      size: 1,
      sales_id: 1,
      imei_id: item?.imei_id ? item?.imei_id : null,
      have_variant: item?.have_variant,
      have_product_variant: item?.have_product_variant,
      product_variant_id: item?.selectedVariantId
        ? item?.selectedVariantId
        : null,
    }));

    console.log("transformed product array after ", transformedProductArray);

    transformedProductArray.map((item) => console.log(item));
    let totalPrice = transformedProductArray.reduce((total, item) => {
      // Calculate the total price for each item
      const itemTotalPrice = item.qty * item.price;

      // Add the item's total price to the overall total
      return total + itemTotalPrice;
    }, 0);
    const vatsN = vat && vat > 0 ? (vat / 100) * totalPrice : 0;
    const taxN = tax && tax > 0 ? (tax / 100) * totalPrice : 0;
    const sub_total_c = totalPrice - Number(totalMoreDiscount) + vatsN + taxN;

    const paymentMap = selectedPaymentAccountList.map((item) => ({
      payment_type_id: item?.payment_type_id,
      payment_type_category_id: item?.payment_type_category_id,
      payment_amount:
        parseInt(user?.type) === 4 ? item?.Amount - cashChange : item?.Amount,
    }));

    const defaultWarrantyList = selectedProductWarrantyList?.flatMap((item) => {
      // const { id, warranty } = item;
      return item?.warranty?.map((warrantyItem) => ({
        product_id: item?.id,
        warranty_id: warrantyItem?.id,
        default_warranties_count: warrantyItem?.warranties_count,
      }));
    });

    if (!selectedPaymentAccountList.length) {
      showModalWarning("Select At-least one payment method!");
      return;
    }

    let variationsData = [];
    const uniqueProduct = new Set();
    if (type == "purchase") {
      variationsData = orderList.flatMap((item) => {
        return item.variants
          .filter((t) => t.serial.length)
          .map((t) => ({
            product_id: t.product_id,
            name: t.name,
            serial: t.serial,
            purchase_price: t.purchase_price,
            wholesale_price: t.wholesale_price,
            retails_price: t.retails_price,
            storage: t.storage,
            color: t.color,
            color_code: t.color_code,
            ram: t.ram,
            battery_life: t.battery_life,
            region: t?.region,
            image_path: t?.image_path,
            product_condition: t.product_condition,
            discount_type: 0,
            quantity: 1,
          }));
      });
      variationsData.map((item) => {
        if (!uniqueProduct.has(item.product_id)) {
          uniqueProduct.add(item.product_id);
        }
      });
      console.log(
        "transformedProductArray inside TYPE ===PURCHASE Before",
        transformedProductArray
      );
      transformedProductArray = transformedProductArray.filter((item) => {
        if (item.have_variant === 1) {
          // Keep all items with have_variant == 1, even if duplicate
          return true;
        }

        if (item.have_product_variant === 1) {
          // Keep all items with have_product_variant == 1, even if duplicate
          return true;
        }

        // For non-variant items (0, null, undefined), filter out duplicates
        if (!uniqueProduct.has(item.product_id)) {
          uniqueProduct.add(item.product_id);
          return true;
        }

        return false;
      });
      console.log(
        "transformedProductArray inside TYPE ===PURCHASE ",
        transformedProductArray
      );
      totalPrice = transformedProductArray.reduce((total, item) => {
        const itemTotalPrice = item.qty * item.price;
        return total + itemTotalPrice;
      }, 0);
      totalPrice += variationsData.reduce((total, item) => {
        return total + Number(item.purchase_price);
      }, 0);
    }
    if (type == "billing") {
      const uniqueProductIds = new Set();
      /*       transformedProductArray = transformedProductArray.filter(item => {
        if (!uniqueProductIds.has(item.product_id)) {
          uniqueProductIds.add(item.product_id);
          return true;
        }
        return false;
      }); */

      transformedProductArray = transformedProductArray.filter((item) => {
        // If item has imei_id, always include it, even if product_id already exists
        if (item.imei_id) {
          return true;
        }

        if (item.product_variant_id) {
          return true;
        }

        // Otherwise, check if the product_id already exists in the Set
        if (!uniqueProductIds.has(item.product_id)) {
          uniqueProductIds.add(item.product_id);
          return true;
        }

        // If product_id exists and item does not have imei_id, filter it out
        return false;
      });
      console.log(
        "transformed product array after filter ",
        transformedProductArray
      );
    }
    const transformImeis = imeis.map((e) => e.id);

    if (exchangedProducts.length > 0 && type !== "purchase") {
      transformedProductArray = remainingProducts.map((item) => ({
        product_id: item?.id,
        qty:
          user.type == 8 && type !== "purchase" ? item.product129Qty : item.qty,
        price:
          type === "purchase"
            ? user.type == 8
              ? item?.product129Price
              : item?.purchase_price
            : type === "wholesale"
            ? item.wholesale_price
            : item?.discount_type === "Percentage" ||
              item?.discount_type === "2"
            ? user.type == 8
              ? item.product129Price -
                item?.product129Price * (item.discount / 100)
              : item.retails_price - item?.retails_price * (item.discount / 100)
            : user.type == 8
            ? item?.product129Price - item?.discount
            : item?.retails_price - item?.discount,
        // -
        // exchangedProducts[0].variants[0].purchase_price,
        mode: 1,
        size: 1,
        sales_id: 1,
        imei_id: item?.imei_id ? item?.imei_id : null,
      }));
      totalPrice = transformedProductArray.reduce((total, item) => {
        // Calculate the total price for each item
        const itemTotalPrice = item.qty * item.price;

        // Add the item's total price to the overall total
        return total + itemTotalPrice;
      }, 0);
      let transformedProductArrayForExchange = exchangedProductsList.map(
        (item) => ({
          product_id: item?.id,
          qty:
            user.type == 8 && type !== "purchase"
              ? item.product129Qty
              : item.qty,
          price:
            type === "purchase"
              ? user.type == 8
                ? item?.product129Price
                : item?.purchase_price
              : type === "wholesale"
              ? item.wholesale_price
              : item?.discount_type === "Percentage" ||
                item?.discount_type === "2"
              ? user.type == 8
                ? item.product129Price -
                  item?.product129Price * (item.discount / 100)
                : item.retails_price -
                  item?.retails_price * (item.discount / 100)
              : user.type == 8
              ? item?.product129Price - item?.discount
              : item?.retails_price - item?.discount,
          mode: 1,
          size: 1,
          sales_id: 1,
          imei_id: item?.imei_id ? item?.imei_id : null,
        })
      );

      console.log(exchangedProducts[0]);

      const sale_data = {
        pay_mode: money,
        paid_amount: Number(paidAmount),
        //sub_total: sub_total_c,
        sub_total: totalPrice,
        vat:
          vat && vat > 0
            ? Number(formatNumber((vat / 100) * Number(totalPrice)))
            : 0,
        tax:
          tax && tax > 0
            ? Number(formatNumber((tax / 100) * Number(totalPrice)))
            : 0,
        discount: Number(totalMoreDiscount),
        remarks: remarks,
        order_type: orderType,
        product: transformedProductArray,
        delivery_method_id: deliveryFormData?.deliveryId,
        delivery_info_id: deliveryFormData?.companyId,
        delivery_customer_name: deliveryFormData?.customerName,
        delivery_customer_address: deliveryFormData?.customerAddress,
        delivery_customer_phone: deliveryFormData?.customerPhone,
        delivery_fee: deliveryAmount,
        payment_method: paymentMap,
        warranty: defaultWarrantyList,
        variants: variationsData,
        imeis: transformImeis,
        customer_id: customer ? customer?.id : null,
        customer_name: customer ? customer?.name : null,
        customer_phone: customer ? customer?.mobile_number : null,
        created_at: transactionDate,
      };

      // const paymentMapForExchangeProduct = selectedPaymentAccountList.map((item) => ({
      //   payment_type_id: item?.payment_type_id,
      //   payment_type_category_id: item?.payment_type_category_id,
      //   payment_amount: Number(exchangedProducts[0].variants[0].purchase_price), // Ensuring it's a number
      // }));

      const paymentMapForExchangeProduct =
        selectedPaymentAccountListForExchange?.payment_type_category?.map(
          (item) => ({
            payment_type_id: selectedPaymentAccountListForExchange?.id, // Ensuring payment type ID comes from the parent object
            payment_type_category_id: item?.id, // ID from payment_type_category
            payment_amount:
              Number(exchangedProducts[0]?.variants[0]?.purchase_price) || 0, // Ensuring valid number
          })
        );

      const exchange_data = {
        pay_mode: money,
        paid_amount: Number(exchangedProducts[0].variants[0].purchase_price),
        //sub_total: sub_total_c,
        sub_total: Number(exchangedProducts[0].variants[0].purchase_price),
        vat:
          vat && vat > 0
            ? Number(formatNumber((vat / 100) * Number(totalPrice)))
            : 0,
        tax:
          tax && tax > 0
            ? Number(formatNumber((tax / 100) * Number(totalPrice)))
            : 0,
        discount: Number(totalMoreDiscount),
        product: [],
        delivery_method_id: deliveryFormData?.deliveryId,
        delivery_info_id: deliveryFormData?.companyId,
        delivery_customer_name: deliveryFormData?.customerName,
        delivery_customer_address: deliveryFormData?.customerAddress,
        delivery_customer_phone: deliveryFormData?.customerPhone,
        delivery_fee: deliveryAmount,
        payment_method: paymentMapForExchangeProduct,
        warranty: defaultWarrantyList,
        variants: exchangedProducts.flatMap((item) => {
          return item.variants
            .filter((t) => t.serial.length)
            .map((t) => ({
              product_id: t.product_id,
              name: t.name,
              serial: t.serial,
              purchase_price: t.purchase_price,
              wholesale_price: t.wholesale_price,
              retails_price: t.retails_price,
              storage: t.storage,
              color: t.color,
              color_code: t.color_code,
              ram: t.ram,
              battery_life: t.battery_life,
              region: t?.region,
              image_path: t?.image_path,
              product_condition: t.product_condition,
              discount_type: 0,
              quantity: 1,
            }));
        }),
        // vendor_id: customer ? customer?.id : "",
        // vendor_name: customer ? customer?.name : "",
        // vendor_phone: customer ? customer?.customer_phone  : null,
        vat: 0,
        tax: 0,
        warehouse_id: warehouse || null,
        imeis: transformImeis || null,
        created_at: transactionDate,
      };

      if (type == "billing") {
        sale_data.status = value;
      }

      await axios
        .post(`${process.env.REACT_APP_API_URL}save-sales`, sale_data, {
          headers: {
            authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        })
        // .then(
        //   await axios.post(
        //     `${process.env.REACT_APP_API_URL}save-purchase`,
        //     exchange_data,
        //     {
        //       headers: {
        //         authorization: `Bearer ${token}`,
        //         "Content-Type": "application/json",
        //       },
        //     }
        //   )

        // )
        .then(async (salesResponse) => {
          // Extract invoice_id from save-sales response
          const invoice_id = salesResponse.data.data.invoice_id;
          const sale_id = salesResponse.data.data.sales_id;

          // Set invoice_id as sales_id in variants[0]
          exchange_data.variants[0].sales_id = invoice_id;
          exchange_data.variants[0].exchange = 1;
          exchange_data.vendor_id = vendor ? vendor?.id : "" || 1;
          // exchange_data.vendor_id =  1;
          exchange_data.vendor_name = vendor ? vendor?.name : "" || "Vendor";
          //----------------------------------------------------STEAD FAST BLOCK-------------------------------
          if (
            (deliveryFormData?.deliveryName).toLowerCase() === "steadfast" &&
            invoice_id
          ) {
            const steadFastOrder = {
              invoice: invoice_id,
              recipient_name: deliveryFormData?.customerName,
              recipient_phone: deliveryFormData?.customerPhone,
              recipient_address: deliveryFormData?.customerAddress,
              // parcel_type: deliveryFormData?.parcel_type,
              cod_amount: Number.parseFloat(due).toFixed(2),
              // delivery_area: deliveryFormData?.delivery_area,
              note: deliveryFormData?.note,
            };

            await axios
              .post(
                `${process.env.REACT_APP_API_URL}courier/create-order`,
                steadFastOrder,
                {
                  headers: {
                    authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                  },
                }
              )
              .then(async (response) => {
                console.log("✅ Order placed successfully:", response.data);
                const steadFastOrderResponse = {
                  consignment_id:
                    response.data?.data?.consignment?.consignment_id,
                  invoice: invoice_id,
                  sale_id: sale_id,
                  tracking_code:
                    response.data?.data?.consignment?.tracking_code,
                  recipient_name: deliveryFormData?.customerName,
                  recipient_phone: deliveryFormData?.customerPhone,
                  recipient_address: deliveryFormData?.customerAddress,
                  cod_amount: Number.parseFloat(due).toFixed(2),
                  delivery_status:
                    response.data?.data?.consignment?.delivery_status,
                  note: deliveryFormData?.note,
                };
                try {
                  const courierResponse = await axios.post(
                    `${process.env.REACT_APP_API_URL}steadfast-couriers`,
                    steadFastOrderResponse,
                    {
                      headers: {
                        authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                      },
                    }
                  );
                  console.log("📦 Courier order placed:", courierResponse.data);
                } catch (courierError) {
                  if (courierError.response) {
                    console.error(
                      "Courier Error (response):",
                      courierError.response.data
                    );
                  } else if (courierError.request) {
                    console.error(
                      "Courier Error (no response):",
                      courierError.request
                    );
                  } else {
                    console.error(
                      "Courier Error (setup):",
                      courierError.message
                    );
                  }
                }
              })
              .catch((error) => {
                if (error.response) {
                  // Server responded with a status other than 2xx
                  console.error(
                    "🛑 Server responded with an error:",
                    error.response.status
                  );
                  console.error("Error data:", error.response.data);
                } else if (error.request) {
                  // Request was made but no response received
                  console.error("🛑 No response received:", error.request);
                } else {
                  // Something else happened while setting up the request
                  console.error("🛑 Error in request setup:", error.message);
                }
              });
          }
          //----------------------------------------------------STEAD FAST BLOCK END-------------------------------
          //----------------------------------------------------PATHAO BLOCK-------------------------------
          if (
            (deliveryFormData?.deliveryName).toLowerCase() === "pathao" &&
            invoice_id
          ) {
            console.log("Pathao Block1");
            const namesString = {
              names: orderList
                .map((item) => {
                  const baseName =
                    item.product_info?.name || item.name || "Unnamed Product";
                  const variantName =
                    item.product_variant_id && item.product_variant?.name
                      ? ` (${item.product_variant.name})`
                      : "";
                  return baseName + variantName;
                })
                .filter(Boolean)
                .join(", "),
            };

            const totalQty = orderList.reduce(
              (sum, item) => sum + (item.qty || 0),
              0
            );
            console.log("Pathao Block1 nameString, ", namesString);
            const pathaoOrder = {
              store_id: pathaoStore.store_id,
              merchant_order_id: invoice_id,
              recipient_name: deliveryFormData?.customerName,
              recipient_phone: deliveryFormData?.customerPhone,
              recipient_address: deliveryFormData?.customerAddress,
              recipient_city: pathaoCity.city_id,
              recipient_zone: pathaoZone.zone_id,
              item_quantity: totalQty,
              item_description: namesString.names,
              amount_to_collect: Number.parseFloat(due).toFixed(2),
            };
            console.log(
              "Steadfast ",
              invoice_id,
              " Due ",
              Number.parseFloat(due).toFixed(2)
            );

            await axios
              .post(
                `${process.env.REACT_APP_API_URL}pathao/create-order`,
                pathaoOrder,
                {
                  headers: {
                    authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                  },
                }
              )
              .then(async (response) => {
                console.log("✅ Order placed successfully:", response.data);
                const steadFastOrderResponse = {
                  consignment_id: response.data?.data?.consignment_id,
                  invoice: invoice_id,
                  sale_id: sale_id,
                  recipient_name: deliveryFormData?.customerName,
                  recipient_phone: deliveryFormData?.customerPhone,
                  recipient_address: deliveryFormData?.customerAddress,
                  cod_amount: Number.parseFloat(due).toFixed(2),
                  delivery_status:
                    response.data?.data?.order_status.toLowerCase(),
                  note: deliveryFormData?.note,
                };
                try {
                  const courierResponse = await axios.post(
                    `${process.env.REACT_APP_API_URL}steadfast-couriers`,
                    steadFastOrderResponse,
                    {
                      headers: {
                        authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                      },
                    }
                  );
                  console.log("📦 Courier order placed:", courierResponse.data);
                } catch (courierError) {
                  if (courierError.response) {
                    console.error(
                      "Courier Error (response):",
                      courierError.response.data
                    );
                  } else if (courierError.request) {
                    console.error(
                      "Courier Error (no response):",
                      courierError.request
                    );
                  } else {
                    console.error(
                      "Courier Error (setup):",
                      courierError.message
                    );
                  }
                }
              })
              .catch((error) => {
                if (error.response) {
                  // Server responded with a status other than 2xx
                  console.error(
                    "🛑 Server responded with an error:",
                    error.response.status
                  );
                  console.error("Error data:", error.response.data);
                } else if (error.request) {
                  // Request was made but no response received
                  console.error("🛑 No response received:", error.request);
                } else {
                  // Something else happened while setting up the request
                  console.error("🛑 Error in request setup:", error.message);
                }
              });
          }
          //----------------------------------------------------PATHAO BLOCK END-------------------------------
          // Return both salesResponse and purchaseResponse
          const purchaseResponse = await axios.post(
            `${process.env.REACT_APP_API_URL}save-purchase`,
            exchange_data,
            {
              headers: {
                authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
              },
            }
          );

          return { salesResponse, purchaseResponse };
        })
        .then(({ salesResponse }) => {
          loadingCallback(false);
          if (salesResponse.data.success) {
            // setInvoice(response.data.data);
            // console.log(response.data.data);
            setOrderList([]);
            navigate(`/invoice/${salesResponse.data.data.invoice_id}`);
          } else {
            if (salesResponse.data.message) {
              // setErrorFlashMessage('something went wrong!');
              FlashMessage("something went wrong!", "error");
            }
            if (salesResponse.data.errors) {
              // setErrorFlashMessage(salesResponse.data.errors?.customer_id[0]);
              FlashMessage(salesResponse.data.errors?.customer_id[0], "error");
            }
          }
        })
        .catch((error) => {
          loadingCallback(false);
          if (error?.salesResponse?.status === 401) {
            localStorage.clear();
            localStorage.setItem("token", false);
            // Clear session and local storage
            localStorage.setItem("isPinVerify", false);

            navigate("/login");
          }
        });

      return;
    }

    const data = {
      pay_mode: money,
      paid_amount: Number(paidAmount),
      cash_change: cashChange,
      //sub_total: sub_total_c,
      sub_total: totalPrice,
      vat:
        vat && vat > 0
          ? Number(formatNumber((vat / 100) * Number(totalPrice)))
          : 0,
      tax:
        tax && tax > 0
          ? Number(formatNumber((tax / 100) * Number(totalPrice)))
          : 0,
      discount: Number(totalMoreDiscount),
      remarks: remarks,
      order_type: orderType,
      product: transformedProductArray,
      delivery_method_id: deliveryFormData?.deliveryId,
      delivery_info_id: deliveryFormData?.companyId,
      delivery_customer_name: deliveryFormData?.customerName,
      delivery_customer_address: deliveryFormData?.customerAddress,
      delivery_customer_phone: deliveryFormData?.customerPhone,
      delivery_fee: deliveryAmount,
      payment_method: paymentMap,
      table_id: selectedTable,
      warranty: defaultWarrantyList,
      variants: variationsData,
      imeis: transformImeis,
      created_at: transactionDate,
    };

    // return

    // console.log("default WarrantyList:", defaultWarrantyList);
    if (type === "purchase") {
      data.vendor_id = vendor?.id;
      data.vendor_name = vendor.name;
      data.vat = 0;
      data.tax = 0;
      data.warehouse_id = warehouse;
      //data.sales_id = seller?.id ? seller?.id : currentUser.id;
    } else {
      if (type === "wholesale") {
        data.wholeseller_id = wholeSaler ? wholeSaler?.id : null;
        data.wholeseller_name = wholeSaler ? wholeSaler?.name : null;
      } else {
        data.customer_id = customer ? customer?.id : null;
        data.customer_name = customer ? customer?.name : null;
      }
      if (currentUser) {
        data.sales_id = seller?.id ? seller?.id : currentUser.id;
      } else {
        data.sales_id = seller?.id ? seller?.id : null;
      }
    }
    if (type == "billing" || type == "wholesale" || type == "purchase") {
      data.status = value;
    }
    if (type == "wholesale") {
      data.sales_type = "wholesale";
    }
    // console.log("============");
    // console.log(data);
    // console.log(transformedProductArray);
    // return false;

    console.log(exchangedProducts);
    // return

    //if type is purchase then axios post to save-purchase else save-sales
    const url =
      type === "purchase"
        ? "save-purchase"
        : type === "booking"
        ? "save-advance-sales"
        : "save-sales";
    setDeliveryMode(deliveryFormData.deliveryName);
    loadingCallback(true);
    console.log(data);
    await axios
      .post(`${process.env.REACT_APP_API_URL}${url}`, data, {
        headers: {
          authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
      .then(async (response) => {
        loadingCallback(false);
        if (response.data.success) {
          // setInvoice(response.data.data);
          // console.log(response.data.data);

          //----------------------------------------------------STEAD FAST BLOCK-------------------------------
          const invoice_id = response.data.data.invoice_id;
          const sale_id = response.data.data.sales_id;
          if (
            (deliveryFormData?.deliveryName).toLowerCase() === "steadfast" &&
            invoice_id
          ) {
            const steadFastOrder = {
              invoice: invoice_id,
              recipient_name: deliveryFormData?.customerName,
              recipient_phone: deliveryFormData?.customerPhone,
              recipient_address: deliveryFormData?.customerAddress,
              // parcel_type: deliveryFormData?.parcel_type,
              cod_amount: Number.parseFloat(due).toFixed(2),
              // delivery_area: deliveryFormData?.delivery_area,
              note: deliveryFormData?.note,
            };
            console.log(
              "Steadfast ",
              invoice_id,
              " Due ",
              Number.parseFloat(due).toFixed(2),
              "pareceltype ",
              deliveryFormData?.parcel_type,
              "delivery_area",
              deliveryFormData?.delivery_area
            );

            await axios
              .post(
                `${process.env.REACT_APP_API_URL}courier/create-order`,
                steadFastOrder,
                {
                  headers: {
                    authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                  },
                }
              )
              .then(async (response) => {
                console.log("✅ Order placed successfully:", response.data);
                const steadFastOrderResponse = {
                  consignment_id:
                    response.data?.data?.consignment?.consignment_id,
                  invoice: invoice_id,
                  sale_id: sale_id,
                  tracking_code:
                    response.data?.data?.consignment?.tracking_code,
                  recipient_name: deliveryFormData?.customerName,
                  recipient_phone: deliveryFormData?.customerPhone,
                  recipient_address: deliveryFormData?.customerAddress,
                  cod_amount: Number.parseFloat(due).toFixed(2),
                  delivery_status:
                    response.data?.data?.consignment?.delivery_status,
                  note: deliveryFormData?.note,
                };
                try {
                  const courierResponse = await axios.post(
                    `${process.env.REACT_APP_API_URL}steadfast-couriers`,
                    steadFastOrderResponse,
                    {
                      headers: {
                        authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                      },
                    }
                  );
                  console.log("📦 Courier order placed:", courierResponse.data);
                } catch (courierError) {
                  if (courierError.response) {
                    console.error(
                      "Courier Error (response):",
                      courierError.response.data
                    );
                  } else if (courierError.request) {
                    console.error(
                      "Courier Error (no response):",
                      courierError.request
                    );
                  } else {
                    console.error(
                      "Courier Error (setup):",
                      courierError.message
                    );
                  }
                }
              })
              .catch((error) => {
                if (error.response) {
                  // Server responded with a status other than 2xx
                  console.error(
                    "🛑 Server responded with an error:",
                    error.response.status
                  );
                  console.error("Error data:", error.response.data);
                } else if (error.request) {
                  // Request was made but no response received
                  console.error("🛑 No response received:", error.request);
                } else {
                  // Something else happened while setting up the request
                  console.error("🛑 Error in request setup:", error.message);
                }
              });
          }
          //----------------------------------------------------STEAD FAST BLOCK END-------------------------------
          //----------------------------------------------------PATHAO BLOCK-------------------------------
          if (
            (deliveryFormData?.deliveryName).toLowerCase() === "pathao" &&
            invoice_id
          ) {
            console.log("Pathao Block2 ");
            const namesString = {
              names: orderList
                .map((item) => {
                  const baseName =
                    item.product_info?.name || item.name || "Unnamed Product";
                  const variantName =
                    item.product_variant_id && item.product_variant?.name
                      ? ` (${item.product_variant.name})`
                      : "";
                  return baseName + variantName;
                })
                .filter(Boolean)
                .join(", "),
            };

            console.log("Pathao Block2 nameString, ", namesString);
            const totalQty = orderList.reduce(
              (sum, item) => sum + (item.qty || 0),
              0
            );
            console.log("Pathao Block2 totalQty, ", totalQty);

            const pathaoOrder = {
              store_id: pathaoStore.store_id,
              merchant_order_id: invoice_id,
              recipient_name: deliveryFormData?.customerName,
              recipient_phone: deliveryFormData?.customerPhone,
              recipient_address: deliveryFormData?.customerAddress,
              recipient_city: pathaoCity.city_id,
              recipient_zone: pathaoZone.zone_id,
              item_quantity: totalQty,
              item_description: namesString.names,
              amount_to_collect: Number.parseFloat(due).toFixed(2),
            };
            console.log(
              "Steadfast ",
              invoice_id,
              " Due ",
              Number.parseFloat(due).toFixed(2)
            );

            await axios
              .post(
                `${process.env.REACT_APP_API_URL}pathao/create-order`,
                pathaoOrder,
                {
                  headers: {
                    authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                  },
                }
              )
              .then(async (response) => {
                console.log("✅ Order placed successfully:", response.data);
                const steadFastOrderResponse = {
                  consignment_id: response.data?.data?.consignment_id,
                  invoice: invoice_id,
                  sale_id: sale_id,
                  recipient_name: deliveryFormData?.customerName,
                  recipient_phone: deliveryFormData?.customerPhone,
                  recipient_address: deliveryFormData?.customerAddress,
                  cod_amount: Number.parseFloat(due).toFixed(2),
                  delivery_status:
                    response.data?.data?.order_status.toLowerCase(),
                  note: deliveryFormData?.note,
                };
                try {
                  const courierResponse = await axios.post(
                    `${process.env.REACT_APP_API_URL}steadfast-couriers`,
                    steadFastOrderResponse,
                    {
                      headers: {
                        authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                      },
                    }
                  );
                  console.log("📦 Courier order placed:", courierResponse.data);
                } catch (courierError) {
                  if (courierError.response) {
                    console.error(
                      "Courier Error (response):",
                      courierError.response.data
                    );
                  } else if (courierError.request) {
                    console.error(
                      "Courier Error (no response):",
                      courierError.request
                    );
                  } else {
                    console.error(
                      "Courier Error (setup):",
                      courierError.message
                    );
                  }
                }
              })
              .catch((error) => {
                if (error.response) {
                  // Server responded with a status other than 2xx
                  console.error(
                    "🛑 Server responded with an error:",
                    error.response.status
                  );
                  console.error("Error data:", error.response.data);
                } else if (error.request) {
                  // Request was made but no response received
                  console.error("🛑 No response received:", error.request);
                } else {
                  // Something else happened while setting up the request
                  console.error("🛑 Error in request setup:", error.message);
                }
              });
          }
          //----------------------------------------------------PATHAO BLOCK END-------------------------------
          setOrderList([]);
          setLoader(false); // Ensure button is enabled even if there's an error
          if (type === "purchase") {
            navigate(`/purchase-invoice/${response.data.data.invoice_id}`);
          } else if (type === "booking") {
            if (value) {
              navigate(`/advance-bookings/${response.data.data.invoice_id}`);
            } else {
              notify(
                "success",
                "Order submitted successfully.Go to booking list to update"
              );
            }
          } else {
            if (isSave === false && value === 1) {
              if (type === "wholesale") {
                navigate(`/wholesale-invoice/${response.data.data.invoice_id}`);
              } else {
                if (
                  type === "booking" &&
                  saveNoRedirect &&
                  saveNoRedirect === 1
                ) {
                  notify(
                    "success",
                    "Order submitted successfully.Go to booking list to update"
                  );
                } else {
                  navigate(`/invoice/${response.data.data.invoice_id}`);
                }
              }
            } else if (parseInt(user.type) == 4 && value === 0) {
              navigate(`/invoice/${response.data.data.invoice_id}`);
            } else {
              // console.log("Hold", isSave, status, deliveryFormData, type);
              setStatus(1);
              if (type === "wholesale") {
                setWholeSaler(null);
              } else {
                setCustomer(null);
              }
              setSeller(null);
              if (type === "booking") {
                // notify('success', 'Order submitted successfully.Go to booking list to update')
                FlashMessage(
                  "Order submitted successfully.Go to booking list to update",
                  "success"
                );
                // setSuccessFlashMessage("Order submitted successfully.Go to booking list to update");
              } else {
                if (type === "wholesale") {
                  // notify('success', 'Order submitted successfully.Go to hold wholesale invoice list to update')
                  FlashMessage(
                    "Order submitted successfully.Go to hold wholesale invoice list to update",
                    "success"
                  );
                  // setSuccessFlashMessage("Order submitted successfully.Go to hold wholesale invoice list to update");
                } else {
                  // notify('success', 'Order submitted successfully.Go to hold list to update')
                  FlashMessage(
                    "Order submitted successfully.Go to hold list to update",
                    "success"
                  );
                  window.location.reload();
                  // setSuccessFlashMessage("Order submitted successfully.Go to hold list to update");
                }
              }
            }
          }
        } else {
          if (response.data.message) {
            // setErrorFlashMessage('something went wrong!');
            FlashMessage("something went wrong!", "error");
          }
          if (response.data.errors) {
            // setErrorFlashMessage(response.data.errors?.customer_id[0]);
            FlashMessage(response.data.errors?.customer_id[0], "error");
          }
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
      });
  };

  const onPageChange = (page) => {
    setCurrentPage(page);
  };
  const shouldRenderPagination = pagination.total > perPage;
  const [showQuickProductAddForm, setShowQuickProductAddForm] = useState(false);
  const handleQuickProductFormClick = () => {
    setShowQuickProductAddForm(!showQuickProductAddForm);
  };

  const [showModal, setShowModal] = useState(false);
  const handleOpen = () => {
    setShowModal(!showModal);
    getCountryList();
  };

  const handleOpenWholesaler = () =>
    setShowModalWholeSaler(!showModalWholeSaler);
  const [showModalSeller, setShowModalSeller] = useState(false);
  const handleOpenSeller = () => setShowModalSeller(!showModalSeller);
  const [showModalVendor, setShowModalVendor] = useState(false);
  const handleOpenVendor = () => setShowModalVendor(!showModalVendor);
  const handleOpenPayment = () => setShowPaymentModal(!showPaymentModal);

  // Gneral Focus Hook
  const useFocus = () => {
    const htmlElRef = useRef(null);
    const setFocus = () => {
      htmlElRef.current && htmlElRef.current.focus();
    };

    return [htmlElRef, setFocus];
  };

  const [inputRef, setInputFocus] = useFocus();
  const [filteredCustomers, setFilteredCustomers] = useState(
    state.customerList
  );
  const [filteredWholeSaler, setFilteredWholeSaler] = useState(
    state.wholeSalerList
  );
  const eclipse = (str, length) => {
    return str && str.length > 0 && str.length > length
      ? str.substring(0, length) + "..."
      : str;
  };
  const modifiedFilteredProducts = [...filteredProducts];
  const filteredWithoutSelected = modifiedFilteredProducts.filter(
    (item) => item?.id !== selectedFood?.id
  );
  filteredWithoutSelected.unshift(selectedFood);
  useEffect(() => {
    if (hasPermission && isRender) {
      getSellerListData();
    }
  }, [hasPermission, isRender]);

  const [filteredSeller, setFilteredSeller] = useState([{ id: 1 }]);
  const [showSeller, setShowSeller] = useState(false);

  // employee list api
  const getSellerListData = async (searchKeyword = "") => {
    //loadingCallback(true);
    setFilteredSeller([]);
    const page1 = 1;

    const options = [{ id: "", name: "Select" }];
    axios
      .get(`${process.env.REACT_APP_API_URL}employee`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        loadingCallback(false);
        if (response.status === 200) {
          const sellers = response.data.data.data;
          // Append other options if there are sellers
          if (sellers.length > 0) {
            const sellerOptions = sellers.map((seller) => ({
              id: seller?.id,
              employee_type: seller.employee_type,
              name: seller.name,
              email: seller.email,
              country_code: seller.country_code,
              mobile_number: seller.mobile_number,
              address: seller.address,
              country: seller.country,
              district: seller.district,
              city: seller.city,
              zipcode: seller.zipcode,
              nid: seller.nid,
              joining_date: seller.joining_date,
              blood_group_id: seller.blood_group_id,
              emergency_contact_name: seller.emergency_contact_name,
              emergency_country_code: seller.emergency_country_code,
              emergency_mobile_numbers: seller.emergency_mobile_numbers,
              relation_with: seller.relation_with,
              status: seller.status,
            }));
            options.push(...sellerOptions);
            setShowSeller(true);
          } else {
            setSeller(currentUser ? currentUser?.id : null);
          }
        } else {
          // console.log("Data Not Found!");
        }
        setFilteredSeller(options);
      })
      .catch((error) => {
        loadingCallback(false);
        // console.log(error);
        if (error?.response?.status === 401) {
          localStorage.clear();
          localStorage.setItem("token", false);
          // Clear session and local storage
          localStorage.setItem("isPinVerify", false);

          navigate("/login");
        }
      });
  };

  // employee list api  ----->

  const minWidth = 80; // Set a reasonable minimum width
  const inputStyle = {
    width: `${Math.max(paidAmount.length * 10 + 30, minWidth)}px`,
  };

  const [barcodeRead, setBarcodeRead] = useState("");

  const handleScan = (data) => {
    if (data) {
      // Immediately send the scanned data in the request
      axios
        .post(
          `${
            process.env.REACT_APP_API_URL
          }search-product?page=${1}&limit=${10}`,
          { keyword: data },
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        )
        .then((res) => {
          const items = res?.data?.data?.data;
          items.map((item) => {
            if (item.imeis.length > 0) {
              const productImeis = item.imeis;
              const thisProduct = productImeis.find(
                (item) => item.imei == data
              );
              // console.log(thisProduct);
              handleSelectedImeis(item);
              handleImeisSelect(thisProduct, item);
              setBarcodeImei(thisProduct.imei);
            } else {
              handleSelectedFood(item);
            }
          });

          // console.log("Product data:", res.data);
        })
        .catch((err) => {
          console.error("Error fetching product:", err);
        });
    }
  };

  const handleError = (error) => {
    // console.log(error);
    setBarcodeRead(error);
  };

  const handleBarCodeSearch = () => {};
  const fetchProductData = (productId) => {
    //loadingCallback(true);
    // Make an API request to fetch product data by ID
    // Once data is retrieved, update the form fields with the data
    get("product-details/" + productId, token)
      .then((response) => {
        const productData = response.data; // Replace with your API response data

        loadingCallback(false);
        //setProductData(productData);
        handleSelectedFood(productData);
      })
      .catch((error) => {
        // console.log(error);
        loadingCallback(false);
        if (error?.response?.status === 401) {
          localStorage.clear();
          localStorage.setItem("token", false);
          // Clear session and local storage
          localStorage.setItem("isPinVerify", false);

          navigate("/login");
          // Navigate to the '/login' route
        }
      });
  };

  const [methodIndex, setMethodIndex] = useState(null);

  const handleChangeSelect = (name, option) => {
    const { value, label } = option; //some error in this code.
    setDeliveryFormData({
      ...deliveryFormData,
      deliveryId: value,
      deliveryName: label,
    });
  };

  useEffect(() => {
    if (deliveryList?.length) {
      // console.log(deliveryList);
      let selectInitial = deliveryList.find(
        (item) => (item?.type_name).toLowerCase() == "hand-to-hand"
      );
      setDeliveryFormData({
        ...deliveryFormData,
        deliveryId: selectInitial?.id,
        deliveryName: selectInitial?.type_name,
      });
    }
  }, [deliveryList]);

  // delivery method api
  const getDelivery = () => {
    loadingCallback(true);
    axios
      .get(`${process.env.REACT_APP_API_URL}delivery-method-list`, {
        headers: {
          authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        if (response.data.success) {
          loadingCallback(false);
          setDeliveryList(response.data.data.data);
        }
      })
      .catch((error) => {
        navigate("/login");
        // console.log(error);
      });
  };
  // delivery method api ----->

  // delivery-info api
  const getDeliveryAccountList = () => {
    loadingCallback(true);
    axios
      .get(`${process.env.REACT_APP_API_URL}delivery-info-list`, {
        headers: {
          authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        if (response.data.success) {
          loadingCallback(false);
          setDeliveryAccountList(response.data.data.data);
        }
      })
      .catch((error) => {
        navigate("/login");
        // console.log(error);
      });
  };
  // delivery-info api ------> ends

  // warranty api
  const getWarranty = () => {
    loadingCallback(true);
    axios
      .get(`${process.env.REACT_APP_API_URL}get-warranty-list`, {
        headers: {
          authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        if (response.data.success) {
          loadingCallback(false);
          setWarrantyList(response.data.data.data);
          updateWarrantyList(response.data.data);
          // setSelectedProductWarrantyList(response.data.data.data)
        }
      })
      .catch((error) => {
        navigate("/login");
        // console.log(error);
      });
  };

  const [productVariation, setProductVariation] = useState(false);
  const [productVariantListModal, setProductVariantListModal] = useState(false);
  const [productVariants, setProductVariants] = useState([]);
  const [productVariantIndex, setProductVariantIndex] = useState(null);
  const [warrantyList, setWarrantyList] = useState([]);
  const [barcodeImei, setBarcodeImei] = useState("");

  useEffect(() => {}, [orderList]);
  useEffect(() => {}, [productVariantIndex, productVariants]);

  // handle exchange checkbox
  const handleCheckboxChange = (item, index) => {
    console.log("item /.......... ", item);
    setIsExchangeMap((prev) => {
      const newState = { ...prev }; // Clone the previous state
      console.log("item, in handle check for exchange ", item);
      if (newState[item.id]) {
        delete newState[item.id]; // Remove if already true
        handleDelete(index); // Call handleDelete when unchecking
      } else {
        newState[item.id] = true; // Set to true for the selected item
      }
      return newState;
    });
    setBillingType("exchange");
    const itemWithExchange = { ...item, onExchange: true };
    itemWithExchange.imei_id && delete itemWithExchange.imei_id;
    //item.onExchange = true;
    //handleSelectedFood(item); // Handle the selected food for exchange {commented out ot add itemWithExchange }
    handleSelectedFood(itemWithExchange);
  };

  const isItemInExchange = isExchangeMap[orderList.id] || false;

  console.log(isItemInExchange);

  const [selectedItem, setSelectedItem] = useState({});

  const handleImeisSelect = (imei, selectedFood) => {
    // console.log(imei.imei);
    setBarcodeImei(imei.imei);
    const newItems = { ...selectedFood };
    newItems.checked = 1;

    newItems.retails_price =
      imei?.currency_rate !== null
        ? Number.parseFloat(imei?.sale_price).toFixed(2)
        : Number.parseFloat(imei?.sale_price).toFixed(2);
    newItems.currency_code =
      imei?.currency_rate !== null
        ? imei?.base_currency_code
        : imei.purchase_currency_code;
    //newItems.purchase_price = imei.purchase_price;

    newItems.purchase_price =
      imei?.currency_rate !== null
        ? Number.parseFloat(imei?.purchase_price).toFixed(2)
        : Number.parseFloat(imei?.purchase_price).toFixed(2);
    newItems.wholesale_price =
      imei?.currency_rate !== null
        ? Number.parseFloat(imei?.wholesale_price).toFixed(2)
        : Number.parseFloat(imei?.wholesale_price).toFixed(2);
    newItems.imei_id = imei.id;
    const findImei = imeis.find((e) => e.id === imei.id);
    if (findImei) {
      handleSelectedFoodForImei(newItems, "decrement", 1);
      const newImeis = imeis.filter((e) => e.id !== imei.id);
      // const transformArray =  newImeis.map( e=>({ id: e.id, product_id: e.product_id}))
      setImeis(newImeis);
    } else {
      handleSelectedFoodForImei(newItems, "increment", 1);
      setImeis((e) => [...e, { id: imei.id, product_id: imei.product_id }]);
    }
  };

  const handleSelectedImeis = (item) => {
    // console.log(item);
    setSelectedFood(item);
    if (item?.image_path) {
      setSelectedFoodImg(item.image_path);
    }
  };

  useEffect(() => {
    // console.log("imei list", imeis);
  }, [imeis]);

  // console.log(selectedFood);
  // Filter the IMEIs based on the search term
  const filteredImeis = selectedFood?.imeis?.filter((imei) =>
    imei?.imei?.includes(searchVarientItem)
  );

  const toggleImeiSelection = (imei) => {
    const isSelected = selectedImeis.includes(imei.id);
    const updatedSelections = isSelected
      ? selectedImeis.filter((id) => id !== imei.id)
      : [...selectedImeis, imei.id];
    setSelectedImeis(updatedSelections);
    console.log("selectedFood ................ ", selectedFood);
    const changedSelectedFood = { ...selectedFood };
    delete changedSelectedFood.onExchange;
    handleImeisSelect(imei, changedSelectedFood); // You might need to update this logic if you handle selection differently
  };

  const debounceTimeout = useRef(null);

  const handleInputChange = (e) => {
    const { value } = e.target;

    // Clear the existing timeout to reset debounce
    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }

    // Set a new timeout
    debounceTimeout.current = setTimeout(() => {
      setSearchFilter((prev) => ({ ...prev, keyword: value }));
    }, 700); // Adjust the debounce delay as needed (500ms here)
  };

  // Disable scroll in number input
  useEffect(() => {
    const preventScroll = (event) => {
      if (document.activeElement.type === "number") {
        event.preventDefault();
      }
    };

    document.addEventListener("wheel", preventScroll, { passive: false });

    return () => {
      document.removeEventListener("wheel", preventScroll);
    };
  }, []);

  const [type8PurchaseQty, setType8PurchaseQty] = useState({});
  const selectedVariantId = orderList[productVariantIndex]?.selectedVariantId;
  const handleSelectVariant = (
    selectedVariantId,
    selectedVariantName,
    selectedVariantPrice,
    selectedVariantQuantity
  ) => {
    if (selectedVariantQuantity <= 0) {
      showModalWarning("This product variant is stockout!");
      return;
    }
    const isVariantAlreadyInOrderList = orderList.some(
      (orderItem) => orderItem.selectedVariantId === selectedVariantId
    );
    if (isVariantAlreadyInOrderList) {
      showModalWarning("This product variant already added in order list!");
      return;
    }

    const updatedSelectedFood = {
      ...selectedFood,
      selectedVariantId,
      selectedVariantName,
      selectedVariantPrice,
      selectedVariantQuantity,
    };
    handleSelectedFood(updatedSelectedFood);
  };

  const [restaurantTables, setRestaurantTables] = useState([]);
  const [selectedTable, setSelectedTable] = useState(() => {
    const saved = localStorage.getItem("selected_table");
    return saved ? JSON.parse(saved)?.value : null;
  });
  const getRestaurantTableList = () => {
    axios
      .get(`${process.env.REACT_APP_API_URL}table-list`, {
        headers: {
          authorization: `Bearer ${token} `,
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        if (response.data.status === "success") {
          setRestaurantTables(response.data.data);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    if (user.type == 4) getRestaurantTableList();
  }, []);

  const [tablesLoaded, setTablesLoaded] = useState(false);

  useEffect(() => {
    if (restaurantTables?.length > 0) {
      setTablesLoaded(true);
    }
  }, [restaurantTables]);

  const [pathaoStores, setPathaoStores] = useState([]);
  const [pathaoStore, setPathaoStore] = useState({
    store_id: "",
    store_name: "Select store",
  });
  const getPathaoStoreList = () => {
    axios
      .get(`${process.env.REACT_APP_API_URL}pathao/stores`, {
        headers: {
          authorization: `Bearer ${token} `,
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        console.log("Pathao Stores... ", response.data.data.data);
        setPathaoStores(response.data.data.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    if (deliveryFormData?.deliveryName?.toLowerCase() === "pathao")
      getPathaoStoreList();
  }, [deliveryFormData?.deliveryName]);

  const handlePathaoStoreChangeSelect = (name, option) => {
    const { value, label } = option; //some error in this code.

    setPathaoStore({
      store_id: value,
      store_name: label,
    });
  };

  const [pathaoCities, setPathaoCities] = useState([]);
  const [pathaoCity, setPathaoCity] = useState({
    city_id: "",
    city_name: "Select city",
  });
  const getPathaoCityList = () => {
    axios
      .get(`${process.env.REACT_APP_API_URL}pathao/cities`, {
        headers: {
          authorization: `Bearer ${token} `,
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        console.log("Pathao Cities... ", response.data.data.data);
        setPathaoCities(response.data.data.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    if (deliveryFormData?.deliveryName?.toLowerCase() === "pathao")
      getPathaoCityList();
  }, [deliveryFormData?.deliveryName]);

  const handlePathaoCityChangeSelect = (name, option) => {
    const { value, label } = option; //some error in this code.

    setPathaoCity({
      city_id: value,
      city_name: label,
    });
  };

  const [pathaoZones, setPathaoZones] = useState([]);
  const [pathaoZone, setPathaoZone] = useState({
    zone_id: "",
    zone_name: "Select zone",
  });
  const getPathaoZoneList = () => {
    axios
      .get(
        `${process.env.REACT_APP_API_URL}pathao/zones/${pathaoCity?.city_id}`,
        {
          headers: {
            authorization: `Bearer ${token} `,
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        console.log("Pathao Zones... ", response.data.data.data);
        setPathaoZones(response.data.data.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    if (
      deliveryFormData?.deliveryName?.toLowerCase() === "pathao" &&
      pathaoCity.city_id !== ""
    )
      getPathaoZoneList();
  }, [pathaoCity.city_id]);

  const handlePathaoZoneChangeSelect = (name, option) => {
    const { value, label } = option; //some error in this code.

    setPathaoZone({
      zone_id: value,
      zone_name: label,
    });
  };

  return (
    <div className="mt-[30px]">
      <BarcodeReader onScan={handleScan} onError={handleError} />
      <ToastContainer />

      <div className="flex gap-x-[2%] flex-col md:flex-row">
        <div className="w-full md:w-[55%] p-3 box-border shadow-xs bg-[#fff] rounded-[15px] mb-4 md:!mb-0">
          <div className="pt-0 slider-area">
            <div className="flex justify-between md:flex-row flex-col px-0 md:px-2">
              <div>
                <p className="text-[#A0AEC0] font-nunito text-bases font-normal">
                  Home <span className="text-xs">/</span>{" "}
                  {type == "billing" ? "POS" : "Purchase"}
                </p>
                <p className="text-[#2D3748] font-nunito text-sm font-bold">
                  {type !== "purchase" ? "Point Of Sale" : "Purchase Billing"}
                </p>
              </div>
              <div className="flex flex-col md:flex-row gap-2 w-full md:w-[80%] items-center">
                <div className="flex relative w-full md:w-[50%]">
                  {(type === "booking" || type === "billing") && (
                    <div className="relative w-full flex-1">
                      {/* <span className="absolute inset-y-0 left-0 flex items-center pl-3"></span> */}

                      <InvoiceCustomerForm
                        className="col-sm-12 col-md-12"
                        formId="my_modal_2"
                        loadingCallback={loadingCallback}
                        navigate={navigate}
                        setData={setCustomer}
                        setCustomer={setCustomer}
                        setWarningMessage={setWarningMessage}
                        state={state}
                        setShowModal={() => {}}
                        filteredCustomers={state.customerList} // or any fallback, if necessary
                        setFilteredCustomers={updateFilteredCustomer} // from context
                        // showNestedModal={showNestedModal}
                        // setShowNestedModal={setShowNestedModal}
                        // setNestedModalData={setCustomerList}
                        pageDesign="newSalesBilling"
                        notify={notify}
                      />
                    </div>
                  )}
                </div>
                <div className="flex relative w-full md:w-[50%] h-[48px]">
                  <input
                    tabIndex={1}
                    autoFocus
                    type="text"
                    // className="bg-[#E5EDFF] rounded-[11px] w-[100%] pt-[17px] pr-[45px] pl-[21px] pb-[15px] placeholder:text-[#91919F]"
                    className="bg-[#E5EDFF] rounded-[11px] w-[100%] pt-[14px] pr-[45px] pl-[35px] pb-[12px] placeholder:text-[#91919F] placeholder:text-[14px] "
                    placeholder="Search Product"
                    // onChange={(e) => setSearchKeyword(e.target.value)}
                    onChange={(e) => {
                      // getFilteredProductlist2(1, e.target.value)
                      //setSearchFilter({ ...searchFilter, keyword: e.target.value })
                      handleInputChange(e);
                    }}
                    onKeyDown={(e) => {
                      // Keyboard navigation for user type 2
                      if ((user?.type == "1" || user?.type == "2")) {
                        if (e.key === "ArrowDown") {
                          e.preventDefault();
                          setSelectedSearchIndex((prev) =>
                            prev < filteredProducts.length - 1 ? prev + 1 : 0
                          );
                        } else if (e.key === "ArrowUp") {
                          e.preventDefault();
                          setSelectedSearchIndex((prev) =>
                            prev > 0 ? prev - 1 : filteredProducts.length - 1
                          );
                        } else if (e.key === "Enter") {
                          e.preventDefault();
                          if (filteredProducts[selectedSearchIndex]) {
                            handleSelectedFood(
                              filteredProducts[selectedSearchIndex]
                            );
                          }
                        }
                      }
                      // Right arrow navigation to last product's quantity
                      // Right arrow navigation to last product's quantity
                      if (
                        e.key === "ArrowRight" &&
                        e.target.selectionStart === e.target.value.length
                      ) {
                        if (orderList.length > 0) {
                          const lastProductIndex = orderList.length - 1;
                          const lastProductQuantityTabIndex =
                            type === "purchase"
                              ? lastProductIndex * 4 + 2 // Purchase: Qty, Price, Subtotal, MRP
                              : lastProductIndex * 3 + 2; // Billing: Qty, Price, Subtotal
                          document
                            .querySelector(
                              `[tabindex="${lastProductQuantityTabIndex}"]`
                            )
                            ?.focus();
                        }
                      }
                    }}
                    onFocus={() => {
                      if ((user?.type == "1" || user?.type == "2")) {
                        setSelectedSearchIndex(0);
                      }
                    }}
                  />
                  <div className="absolute top-[37%] left-[10px] ">
                    <AiOutlineSearch className="text-base text-[#407BFF] font-bold"></AiOutlineSearch>
                  </div>
                  <div
                    ref={buttonRef}
                    onClick={handleButtonClick}
                    className="absolute top-[36%] right-[10px]"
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
                  {showNavMenu && (
                    <div
                      ref={menuRef}
                      className="absolute z-50  w-[230px] shadow-sm left-[40px] top-[52px] bg-[#FFF] border-1 border-solid p-3 rounded-[10px]"
                    >
                      <div
                        onClick={(e) =>
                          setSearchFilter({
                            ...searchFilter,
                            categoryId: !searchFilter.categoryId,
                          })
                        }
                        className="border-b-[1px] text-center text-sm border-solid  border-[#E7EBF4] py-[8px] font-nunito grid grid-cols-5 items-start"
                      >
                        <div className="">
                          <input
                            type="checkbox"
                            checked={searchFilter.categoryId}
                            onChange={(e) =>
                              setSearchFilter({
                                ...searchFilter,
                                categoryId: !searchFilter.categoryId,
                              })
                            }
                            // className="bg-[#E5EDFF] p-3 "
                          />
                        </div>
                        <div className="">
                          <p className=" text-[#000] font-[500] ps-2 text-xs">
                            Category
                          </p>
                        </div>
                      </div>
                      <div
                        onClick={(e) =>
                          setSearchFilter({
                            ...searchFilter,
                            subCategoryId: !searchFilter.subCategoryId,
                          })
                        }
                        className="border-b-[1px] text-center text-sm border-solid  border-[#E7EBF4] py-[8px] font-nunito grid grid-cols-5 items-start"
                      >
                        <div className="">
                          <input
                            type="checkbox"
                            checked={searchFilter.subCategoryId}
                            onChange={(e) =>
                              setSearchFilter({
                                ...searchFilter,
                                subCategoryId: !searchFilter.subCategoryId,
                              })
                            }
                            // className="bg-[#E5EDFF] p-3 "
                          />
                        </div>
                        <div className="">
                          <p className=" text-[#000] whitespace-nowrap font-[500] ps-2 text-xs">
                            Sub Category
                          </p>
                        </div>
                      </div>
                      <div
                        onClick={(e) =>
                          setSearchFilter({
                            ...searchFilter,
                            unitId: !searchFilter.unitId,
                          })
                        }
                        className="border-b-[1px] text-center text-sm border-solid  border-[#E7EBF4] py-[8px] font-nunito grid grid-cols-5 items-start"
                      >
                        <div className="">
                          <input
                            type="checkbox"
                            checked={searchFilter.unitId}
                            onChange={(e) =>
                              setSearchFilter({
                                ...searchFilter,
                                unitId: !searchFilter.unitId,
                              })
                            }
                            // className="bg-[#E5EDFF] p-3 "
                          />
                        </div>
                        <div className="">
                          <p className=" text-[#000] font-[500] ps-2 text-xs">
                            Unit
                          </p>
                        </div>
                      </div>
                      <div
                        onClick={(e) =>
                          setSearchFilter({
                            ...searchFilter,
                            brandId: !searchFilter.brandId,
                          })
                        }
                        className="border-b-[1px] text-center text-sm border-solid  border-[#E7EBF4] py-[8px] font-nunito grid grid-cols-5 items-start"
                      >
                        <div className="">
                          <input
                            type="checkbox"
                            checked={searchFilter.brandId}
                            onChange={(e) =>
                              setSearchFilter({
                                ...searchFilter,
                                brandId: !searchFilter.brandId,
                              })
                            }
                            // className="bg-[#E5EDFF] p-3 "
                          />
                        </div>
                        <div className="">
                          <p className=" text-[#000] font-[500] ps-2 text-xs">
                            Brand
                          </p>
                        </div>
                      </div>
                      <div
                        onClick={(e) => {
                          // Prevent the checkbox from being toggled twice
                          if (e.target.tagName !== "INPUT") {
                            setSearchFilter({
                              ...searchFilter,
                              product_type: "service",
                            });
                          }
                        }}
                        className="border-b-[1px] text-center text-sm border-solid border-[#E7EBF4] py-[8px] font-nunito grid grid-cols-5 items-start"
                      >
                        <div>
                          <input
                            type="checkbox"
                            checked={searchFilter.product_type === "service"}
                            onChange={(e) => {
                              setSearchFilter({
                                ...searchFilter,
                                product_type: e.target.checked ? "service" : "",
                              });
                            }}
                          />
                        </div>
                        <div className="">
                          <p className="text-[#000] font-[500] ps-2 text-xs">
                            Service
                          </p>
                        </div>
                      </div>
                      <div
                        onClick={(e) => {
                          // Prevent the checkbox from being toggled twice
                          if (e.target.tagName !== "INPUT") {
                            setSearchFilter({
                              ...searchFilter,
                              imei: !searchFilter.imei,
                            });
                          }
                        }}
                        className="border-b-[1px] text-center text-sm border-solid border-[#E7EBF4] py-[8px] font-nunito grid grid-cols-5 items-start"
                      >
                        <div>
                          <input
                            type="checkbox"
                            checked={searchFilter.imei}
                            onChange={(e) => {
                              setSearchFilter({
                                ...searchFilter,
                                imei: !searchFilter.imei,
                              });
                            }}
                          />
                        </div>
                        <div className="">
                          <p className="text-[#000] font-[500] ps-2 text-xs">
                            IMEI
                          </p>
                        </div>
                      </div>
                      <div className="flex justify-between w-full col-span-3 items-center pt-[10px] md:mt-0 flex-col md:flex-row font-nunito gap-4">
                        <div
                          onClick={(e) =>
                            setSearchFilter({
                              ...searchFilter,
                              stockIn: !searchFilter.stockIn,
                            })
                          }
                          className={`relative ${
                            searchFilter.stockIn
                              ? "bg-[#407BFF] cursor-pointer text-white"
                              : "bg-gray-100"
                          }  border-gray-100 py-1 border w-full flex-1 rounded-xl`}
                        >
                          <p className="w-full text-[13px] cursor-pointer text-center">
                            Stock In
                          </p>
                        </div>
                        <div
                          onClick={(e) =>
                            setSearchFilter({
                              ...searchFilter,
                              stockOut: !searchFilter.stockOut,
                            })
                          }
                          className={`relative ${
                            searchFilter.stockOut
                              ? "bg-[#407BFF] cursor-pointer text-white"
                              : "bg-gray-100"
                          }  border-gray-100 py-1 border w-full flex-1 rounded-xl`}
                        >
                          <p className="w-full text-[13px] cursor-pointer text-center ">
                            Stock Out
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* <label
                  htmlFor="my_modal_product"
                  onClick={handleQuickProductFormClick}
                  className="flex w-[5%]  justify-center items-center bg-[#407BFF] text-[#FFF] text-[11px] font-nunito font-bold py-2 px-4 cursor-pointer rounded-[5px] capitalize"
                >
                  <i className="fa-solid fa-plus"></i>
                </label> */}
              </div>
            </div>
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

            {user?.type !== "1" && user?.type !== "2" && user?.type !== "4" &&
            searchKeyword &&
            filteredProducts?.length > 0 &&
            filteredProducts?.length < 5 ? (
              <div className="searchList sliderArea">
                {loader && (
                  <div className="w-full relative px-[27px] overflow-x-auto sm:rounded-lg">
                    {" "}
                    <div className="custom-loader"></div>{" "}
                  </div>
                )}

                {!loader
                  ? filteredProducts?.map((item, index) =>
                      item?.imeis?.length > 0 ? (
                        <div
                          key={index}
                          // onClick={() => {handleSelectedFood(item)}}
                          onClick={
                            // item?.imeis?.length
                            item?.imeis?.length && item?.have_variant == "1"
                              ? () => handleSelectedImeis(item)
                              : () => handleSelectedFood(item)
                          }
                          className="flex flex-col gap"
                        >
                          <div
                            className={`overflow-hidden border-2 ${
                              // item?.current_stock === 0
                              (
                                item?.imeis?.length
                                  ? Number.parseInt(
                                      item?.current_stock
                                        ? item?.current_stock
                                        : 0
                                    ) <= 0
                                  : Number.parseInt(
                                      item?.current_stock
                                        ? item?.current_stock
                                        : 0
                                    ) <= 0
                              )
                                ? // (Number.parseInt(item?.stock_unit_no ? item?.stock_unit_no : 0)) <= 0)
                                  // ( Number.parseInt(item?.stock_unit_no ? item?.stock_unit_no : 0))  === 0
                                  "border-[#ca1830]"
                                : // : item?.current_stock <= 5
                                (
                                    item?.imeis?.length
                                      ? Number.parseInt(
                                          item?.current_stock
                                            ? item?.current_stock
                                            : 0
                                        ) <= 5
                                      : Number.parseInt(
                                          item?.current_stock
                                            ? item?.current_stock
                                            : 0
                                        ) <= 5
                                  )
                                ? //  (Number.parseInt(item?.stock_unit_no ? item?.stock_unit_no : 0)) <= 5)
                                  // ( Number.parseInt(item?.stock_unit_no ? item?.stock_unit_no : 0))  <= 5
                                  "border-[#FBBC05]"
                                : "border-[#18CA29]"
                            } bg-white mr-[20px] shadow-sm rounded-[16px] single-product hover:scale-[1.2] hover:sticky hover:z-10  transform duration-300  relative md:mr-[25px]`}
                          >
                            <img
                              src={
                                item?.image_path ? item?.image_path : shop_logo
                              }
                              alt="categoryDymmyImaage"
                              className="w-[130px] lg:w-[150px] object-contain rounded-tl-[16px] rounded-tr-[16px]"
                            />
                            <div className="mt-[10px] text-center flex justify-center items-center h-[62px] font-nunito text-sm px-1.5 w-[150px] font-bold">
                              <p className="break-words">
                                {item?.name?.length > 28
                                  ? eclipse(item.name, 28)
                                  : item.name}
                              </p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div
                          key={index}
                          // onClick={() => {handleSelectedFood(item)}}
                          onClick={() => {
                            handleSelectedFood(item);
                            setSelectedFood(item);
                          }}
                          className="flex flex-col gap"
                        >
                          {console.log("Inside Slider 1....")}
                          <div
                            className={`overflow-hidden border-2 ${
                              // item?.current_stock === 0
                              (
                                item?.imeis?.length
                                  ? Number.parseInt(
                                      item?.current_stock
                                        ? item?.current_stock
                                        : 0
                                    ) <= 0
                                  : Number.parseInt(
                                      item?.current_stock
                                        ? item?.current_stock
                                        : 0
                                    ) <= 0
                              )
                                ? //  (Number.parseInt(item?.stock_unit_no ? item?.stock_unit_no : 0)) <= 0)
                                  // ( Number.parseInt(item?.current_stock ? item?.current_stock : 0))  === 0
                                  "border-[#ca1830]"
                                : // : item?.current_stock <= 5
                                (
                                    item?.imeis?.length
                                      ? Number.parseInt(
                                          item?.current_stock
                                            ? item?.current_stock
                                            : 0
                                        ) <= 5
                                      : Number.parseInt(
                                          item?.current_stock
                                            ? item?.current_stock
                                            : 0
                                        ) <= 5
                                  )
                                ? // (Number.parseInt(item?.stock_unit_no ? item?.stock_unit_no : 0)) <= 5)
                                  // ( Number.parseInt(item?.current_stock ? item?.current_stock : 0))  <= 5
                                  "border-[#FBBC05]"
                                : "border-[#18CA29]"
                            } bg-white mr-[20px] shadow-sm rounded-[16px] single-product hover:scale-[1.2] hover:sticky hover:z-10  transform duration-300  relative md:mr-[25px]`}
                          >
                            {/* <img src={item.foodImg} alt="" /> */}
                            <img
                              src={
                                item?.image_path ? item?.image_path : shop_logo
                              }
                              alt="categoryDymmyImaage"
                              className="w-[130px] lg:w-[150px] object-contain rounded-tl-[16px] rounded-tr-[16px]"
                            />
                            <div className="mt-[10px] text-center flex justify-center items-center h-[62px] font-nunito text-sm px-1.5 w-[150px] font-bold">
                              <p className="break-words">
                                {item?.name?.length > 28
                                  ? eclipse(item.name, 28)
                                  : item.name}
                              </p>
                            </div>
                          </div>
                        </div>
                      )
                    )
                  : null}
              </div>
            ) : user?.type !== "1" && user?.type != "2" && user?.type !== "4" &&
              ((!loader && searchKeyword && filteredProducts.length > 3) ||
                (!loader && filteredProducts.length > 3)) ? (
              <div>
                <div className="parent-sliderArea mb-[40px] md:mb-[0px]">
                  <Slider {...settings}>
                    {filteredProducts?.map((item, index) =>
                      type !== "purchase" && item?.imeis?.length ? (
                        <div
                          key={index}
                          // onClick={() => {handleSelectedFood(item)}}
                          onClick={
                            item?.imeis?.length
                              ? () => handleSelectedImeis(item)
                              : () => handleSelectedFood(item)
                          }
                          className="flex flex-col justify-center items-center"
                        >
                          <div
                            className={`overflow-hidden border-2 ${
                              // item?.current_stock === 0
                              (
                                item?.imeis?.length
                                  ? Number.parseInt(
                                      item?.current_stock
                                        ? item?.current_stock
                                        : 0
                                    ) <= 0
                                  : Number.parseInt(
                                      item?.current_stock
                                        ? item?.current_stock
                                        : 0
                                    ) <= 0
                              )
                                ? // (Number.parseInt(item?.stock_unit_no ? item?.stock_unit_no : 0)) <= 0)
                                  // ( Number.parseInt(item?.stock_unit_no ? item?.stock_unit_no : 0))  === 0
                                  "border-[#ca1830]"
                                : // : item?.current_stock <= 5
                                (
                                    item?.imeis?.length
                                      ? Number.parseInt(
                                          item?.current_stock
                                            ? item?.current_stock
                                            : 0
                                        ) <= 5
                                      : Number.parseInt(
                                          item?.current_stock
                                            ? item?.current_stock
                                            : 0
                                        ) <= 5
                                  )
                                ? // (Number.parseInt(item?.stock_unit_no ? item?.stock_unit_no : 0)) <= 5)
                                  // ( Number.parseInt(item?.stock_unit_no ? item?.stock_unit_no : 0))  <= 5
                                  "border-[#FBBC05]"
                                : "border-[#18CA29]"
                            } bg-white mr-[20px] shadow-sm rounded-[16px] single-product hover:scale-[1.2] hover:sticky hover:z-10  transform duration-300  relative md:mr-[25px]`}
                          >
                            {/* <img
                            src={item?.image_path ? item.image_path : shop_logo}
                            alt="categoryDymmyImaage"
                            className="w-[130px] lg:w-[125px] object-cover rounded-tl-[16px] rounded-tr-[16px]"
                          /> */}
                            <div className="w-[150px] flex justify-center ">
                              <img
                                src={
                                  item.image_path ? item.image_path : shop_logo
                                }
                                alt="categoryDymmyImaage"
                                className="h-[140px] object-contain"
                              />
                            </div>
                            <div className="mt-[10px] text-center flex justify-center items-center h-[62px] font-nunito text-sm px-1.5 w-[150px] font-bold">
                              {/*  */}
                              <p className="break-words">
                                {item.name.length > 28
                                  ? eclipse(item.name, 28)
                                  : item.name}
                              </p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div
                          key={index}
                          // onClick={() => {handleSelectedFood(item)}}
                          onClick={() => {
                            console.log("Inside Slider PUrchase Click....", item);
                            console.log("index ", index);
                            console.log("ProductVariantIndex ", productVariantIndex);
                            if (item?.have_product_variant === 1) {
                              setSelectedFood(item);
                              setProductVariantIndex(orderList.length - 1);
                              setProductVariants(item?.product_variants);
                              handleSelectedFood(item);
                            } else {
                              handleSelectedFood(item);
                            }
                          }}
                          className="flex flex-col justify-center items-center"
                        >
                          {console.log("inside 1")}
                          <div
                            className={`overflow-hidden border-2 ${
                              // item?.current_stock === 0
                              Number.parseInt(
                                item?.current_stock ? item?.current_stock : 0
                              ) <= 0
                                ? "border-[#ca1830]"
                                : // : item?.current_stock <= 5
                                Number.parseInt(
                                    item?.current_stock
                                      ? item?.current_stock
                                      : 0
                                  ) <= 5
                                ? "border-[#FBBC05]"
                                : "border-[#18CA29]"
                            } bg-white mr-[20px] shadow-sm rounded-[16px] single-product hover:scale-[1.2] hover:sticky hover:z-10  transform duration-300  relative md:mr-[25px]`}
                          >
                            {/* <img
                            src={item?.image_path ? item.image_path : shop_logo}
                            alt="categoryDymmyImaage"
                            className="w-[130px] lg:w-[125px] object-cover rounded-tl-[16px] rounded-tr-[16px]"
                          /> */}
                            <div className="w-[150px] flex justify-center ">
                              <img
                                src={
                                  item.image_path ? item.image_path : shop_logo
                                }
                                alt="categoryDymmyImaage"
                                className="h-[140px] object-contain"
                              />
                            </div>
                            <div className="mt-[10px] text-center flex justify-center items-center h-[62px] font-nunito text-sm px-1.5 w-[150px] font-bold">
                              {/*  */}
                              <p className="break-words">
                                {item.name.length > 28
                                  ? eclipse(item.name, 28)
                                  : item.name}
                              </p>
                            </div>
                          </div>
                        </div>
                      )
                    )}
                  </Slider>
                </div>
              </div>
            ) : (
              user?.type != "1" && user?.type != "2" &&  user?.type !== "4" &&(
                <div className="searchList sliderArea !justify-start">
                  {console.log("inside 2")}
                  {loader && (
                    <div className="w-full relative px-[27px] overflow-x-auto sm:rounded-lg">
                      {" "}
                      <div className="custom-loader"></div>{" "}
                    </div>
                  )}

                  {!loader && type !== "purchase"
                    ? filteredProducts?.map((item, index) => {
                        // console.log('executing ');
                        const hasImeis = item?.imeis?.length > 0;
                        const hasProductVariant =
                          item?.have_product_variant === 1;
                        const stock = Number.parseInt(
                          item?.current_stock || "0"
                        );

                        // Define onClick handler based on whether the item has IMEIs
                        const handleClick = () => {
                          if (hasImeis) {
                            handleSelectedImeis(item);
                          } else if (hasProductVariant) {
                            setSelectedFood(item);
                          } else {
                            handleSelectedFood(item);
                          }
                        };

                        // Define border color based on stock level
                        let borderColor;
                        if (stock <= 0) {
                          borderColor = "border-[#ca1830]"; // Out of stock
                        } else if (stock <= 5) {
                          borderColor = "border-[#FBBC05]"; // Low stock
                        } else {
                          borderColor = "border-[#18CA29]"; // Sufficient stock
                        }

                        return (
                          <div
                            key={index}
                            onClick={handleClick}
                            className="flex flex-col min-w-[152px] justify-center items-center"
                          >
                            <div
                              className={`overflow-hidden border-2 ${borderColor} bg-white mr-[20px] shadow-sm rounded-[16px] single-product hover:scale-[1.2] hover:sticky hover:z-10 transform duration-300 relative md:mr-[25px]`}
                            >
                              <img
                                src={item?.image_path || shop_logo}
                                alt="categoryDummyImage"
                                className="w-[150px] object-contain rounded-tl-[16px] rounded-tr-[16px]"
                              />
                              <div className="mt-[10px] text-center flex justify-center items-center h-[62px] font-nunito text-sm px-1.5 w-[150px] font-bold">
                                <p className="break-words">
                                  {item?.name?.length > 28
                                    ? eclipse(item.name, 28)
                                    : item.name}
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })
                    : filteredProducts?.length > 0 &&
                      filteredProducts.length < 3 &&
                      filteredProducts?.map((item, index) => {
                        // console.log('executing ');
                        // const hasImeis = item?.imeis?.length > 0;
                        const hasProductVariant =
                          item?.have_product_variant === 1;
                        const stock = Number.parseInt(
                          item?.current_stock || "0"
                        );

                        // Define onClick handler based on whether the item has IMEIs
                        const handleClick = () => {
                          if (hasProductVariant) {
                            setSelectedFood(item);
                            handleSelectedFood(item);
                            setProductVariants(item?.product_variants);
                          } else {
                            handleSelectedFood(item);
                          }
                        };

                        // Define border color based on stock level
                        let borderColor;
                        if (stock <= 0) {
                          borderColor = "border-[#ca1830]"; // Out of stock
                        } else if (stock <= 5) {
                          borderColor = "border-[#FBBC05]"; // Low stock
                        } else {
                          borderColor = "border-[#18CA29]"; // Sufficient stock
                        }

                        return (
                          <div
                            key={index}
                            onClick={handleClick}
                            className="flex flex-col min-w-[152px] justify-center items-center"
                          >
                            <div
                              className={`overflow-hidden border-2 ${borderColor} bg-white mr-[20px] shadow-sm rounded-[16px] single-product hover:scale-[1.2] hover:sticky hover:z-10 transform duration-300 relative md:mr-[25px]`}
                            >
                              <img
                                src={item?.image_path || shop_logo}
                                alt="categoryDummyImage"
                                className="w-[150px] object-contain rounded-tl-[16px] rounded-tr-[16px]"
                              />
                              <div className="mt-[10px] text-center flex justify-center items-center h-[62px] font-nunito text-sm px-1.5 w-[150px] font-bold">
                                <p className="break-words">
                                  {item?.name?.length > 28
                                    ? eclipse(item.name, 28)
                                    : item.name}
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                </div>
              )
            )}
          </div>

          {/* {searchKeyword !== '' && modifiedFilteredProducts.length != 0 ? ( */}
          <div className="">
            <div className="flex flex-col mt-[0px] md:mt-[10px] mb-[20px] px-0 md:px-3">
              <div>
                {/* pagination component */}
                {/* {shouldRenderPagination && (
                  <Pagination
                    lastPage={pagination.last_page}
                    currentPage={currentPage}
                    onPageChange={onPageChange}
                  />
                )} */}
              </div>

              {user?.type !== "1" && user?.type !== "2" && (
                <div className="flex justify-between">
                  {/* <h4 className="text-[#000232] font-nunito text-[23px] font-bold">
                  Menu
                </h4> */}
                  <h4
                    className={`${
                      !shouldRenderPagination && "right-0"
                    } text-[#00023252] ml-5 font-nunito text-lg font-bold px-3`}
                  >
                    {pagination && pagination.total} Results
                  </h4>
                </div>
              )}
            </div>
            {/* <div className="flex items-center justify-center py-3 gap-3 ">
              <SelectBox
                name="category_id"
                options={categoryList}
                value={category}
                //onChange={handleChangeSelect}
                onChange={handleChangeSelectCategory.bind(this, "category_id")}
                label={"Category"}
                className=""
                placeholder="Select Category"
                style={{ maxHeight: "300px", overflowY: "scroll" }}
              />
            </div> */}
            {user?.type == 4 && (
              <div className="px-2 my-3 w-[800px]">
                <div className="overflow-x-auto w-full">
                  <div className="flex items-center gap-2 whitespace-nowrap py-2 px-2 rounded-lg bg-gray-100 min-w-max">
                    {categoryList.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() =>
                          handleChangeSelectCategory("category_id", {
                            value: cat.id,
                            label: cat.name,
                          })
                        }
                        className={`px-3 py-1.5 text-sm rounded-full border transition-colors duration-200
                            ${
                              category === cat.id
                                ? "bg-blue-600 text-white border-blue-600"
                                : "bg-white text-gray-800 border-gray-300 hover:bg-blue-50"
                            }`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div className="foodList p-2.5 cursor-pointer">
              {!loader && (
                <div
                  className={`flex flex-col sm:flex-row gap-[2%] ${
                    type != "purchase" && selectedFood?.have_variant == 1
                      ? ""
                      : "lg:flex-col"
                  }`}
                >
                  {(type == "purchase" ||
                    ((selectedFood?.have_variant == null ||
                      selectedFood?.have_variant == 0) &&
                      (selectedFood?.have_product_variant == null ||
                        selectedFood?.have_product_variant == 0))) && (
                    <div className="flex w-[100%] align-top bg-transparent bg-base-100 mb-1 gap-2 p-2 border-b text-gray-400">
                      <div className="flex-2">
                        <div className="flex flex-col items-center">
                          <h2 className="font-nunito text-sm px-1 font-bold mb-[2px]">
                            No.
                          </h2>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-col items-start">
                          <h2 className="font-nunito text-sm px-1 font-bold mb-[2px]">
                            Name
                          </h2>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-col items-center">
                          <h2 className=" font-nunito text-sm px-1 font-bold mb-[2px]">
                            Stock
                          </h2>
                        </div>
                      </div>

                      <div className="flex-1">
                        <div className="flex flex-col items-center">
                          <h2 className=" font-nunito text-sm px-1 font-bold mb-[2px]">
                            Purchase Price
                          </h2>
                        </div>
                      </div>

                      <div className="flex-1">
                        <div className="flex flex-col items-center">
                          <h2 className=" font-nunito text-sm px-1 font-bold mb-[2px]">
                            Price
                          </h2>
                        </div>
                      </div>
                    </div>
                  )}
                  <div
                    className={`w-[100%] sm:w-[100%] ${
                      (selectedFood?.have_variant == 1 ||
                        selectedFood?.have_product_variant == 1) &&
                      type != "purchase"
                        ? // ? "md:w-[47%]"
                          // : "md:w-[100%]"
                          "hidden"
                        : "w-[100%]"
                    } h-[761px] overflow-y-auto custom-scrollbar`}
                  >
                    <div className="w-[100%] ml-[3px] mt-[1px]">
                      {((user?.type == "1" || user?.type == "2")
                        ? filteredProducts
                        : modifiedFilteredProducts
                      ).map((item, index) => {
                        let discount = 0;
                        if (
                          (item?.discount_type == "Percentage" ||
                            item?.discount_type == "2") &&
                          item?.discount
                        ) {
                          discount =
                            type === "purchase"
                              ? formatPrice(0)
                              : type === "wholesale"
                              ? formatPrice(0)
                              : formatPrice(
                                  item.retails_price * (item.discount / 100)
                                );
                        } else {
                          discount =
                            type === "purchase"
                              ? formatPrice(0)
                              : type === "wholesale"
                              ? formatPrice(0)
                              : formatPrice(item.discount);
                        }
                        return item?.imeis?.length ? (
                          <div
                            // onClick={() => {
                            //   handleSelectedFood(item);
                            // }}
                            onClick={
                              item?.imeis?.length && type != "purchase"
                                ? () => handleSelectedImeis(item)
                                : () => handleSelectedFood(item)
                            }
                            className={`${
                              selectedFood ? "w-[100%]" : "w-[100%]"
                            } flex align-top bg-transparent bg-base-100 shadow-none single-product-item ${
                              type != "purchase"
                                ? "border-2 rounded-[18px] items-center mb-6 gap-2 p-2"
                                : "border-b mb-3 gap-2 pb-2 pt-2 pl-3"
                            }
                                ${
                                  // item?.current_stock === 0
                                  (
                                    item?.imeis?.length && type != "purchase"
                                      ? Number.parseInt(
                                          item?.current_stock
                                            ? item?.current_stock
                                            : 0
                                        ) <= 0
                                      : type != "purchase" &&
                                        Number.parseInt(
                                          item?.current_stock
                                            ? item?.current_stock
                                            : 0
                                        ) <= 0
                                  )
                                    ? //(Number.parseInt(item?.stock_unit_no ? item?.stock_unit_no : 0)) <= 0)
                                      // ( Number.parseInt(item?.stock_unit_no ? item?.stock_unit_no : 0))  === 0
                                      "border-[#ca1830]"
                                    : // : item?.current_stock <= 5
                                    (item?.imeis?.length && type != "purchase"
                                        ? Number.parseInt(
                                            item?.current_stock
                                              ? item?.current_stock
                                              : 0
                                          ) <= 5
                                        : Number.parseInt(
                                            item?.current_stock
                                              ? item?.current_stock
                                              : 0
                                          ) <= 5) && type != "purchase"
                                    ? //(Number.parseInt(item?.stock_unit_no ? item?.stock_unit_no : 0)) <= 5)
                                      // ( Number.parseInt(item?.stock_unit_no ? item?.stock_unit_no : 0))  <= 5
                                      "border-[#FBBC05]"
                                    : type != "purchase" && "border-[#18CA29]"
                                }
                            `}
                            key={index}
                          >
                            {/* <div className="w-[90px] min-w-[90px] max-h[70px]"> */}
                            {type != "purchase" && (
                              <div className="w-14 h-14">
                                <img
                                  // className="w-[90px] min-h-[70px] max-h-[70px] rounded-[16px] object-cover"
                                  className="h-full w-full rounded-lg object-contain"
                                  src={
                                    item?.image_path
                                      ? item.image_path
                                      : shop_logo
                                  }
                                  alt="Movie"
                                />
                              </div>
                            )}
                            <div className="flex-2 mr-3">
                              <div className="flex flex-col items-center">
                                {/* <h2 className="text-[#000] font-nunito text-sm px-1 font-bold mb-[2px]">
                                    No.
                                  </h2> */}

                                {index !== undefined && (
                                  <p className="text-sm mb-[2px] font-semibold">
                                    {index + 1}
                                  </p>
                                )}
                              </div>
                            </div>

                            <div className="flex-1">
                              <div>
                                <h2
                                  className={`text-[#000] font-nunito ${
                                    type == "purchase" ? "text-xs" : "text-sm"
                                  } px-1 font-bold mb-[2px]`}
                                >
                                  {/* {eclipse(item.name, 10)} */}
                                  {item.name}
                                </h2>

                                {type != "purchase" && item?.category?.name && (
                                  <p className="text-sm mb-[2px]">
                                    {item?.category?.name}
                                  </p>
                                )}
                              </div>
                            </div>
                            {item?.have_variant == 0 && (
                              <div className="flex flex-wrap gap-1 text-[#000] font-nunito text-xs font-bold">
                                <div className="whitespace-nowrap">
                                  {`${formatPrice(
                                    type === "purchase"
                                      ? item.purchase_price
                                      : type === "wholesale"
                                      ? item.wholesale_price
                                      : item.retails_price - discount
                                  )} `}
                                  <span className="text-xs">
                                    {invoiceSetting?.currency_info?.code
                                      ? invoiceSetting.currency_info.code
                                      : "BDT"}
                                  </span>
                                </div>
                                {discount != 0 &&
                                  (type === "booking" ||
                                    type === "billing") && (
                                    <div className="flex gap-1 items-end pb-1 text-red-500 line-through text-xs whitespace-nowrap">
                                      {type === "wholesale"
                                        ? formatPrice(item.wholesale_price)
                                        : formatPrice(item.retails_price)}
                                      <span className="text-xs">
                                        {invoiceSetting?.currency_info?.code
                                          ? invoiceSetting.currency_info.code
                                          : "BDT"}
                                      </span>
                                    </div>
                                  )}
                              </div>
                            )}

                            {(item?.have_variant == null ||
                              item?.have_variant == 0) && (
                              <div className="flex-1">
                                <div className="flex flex-col items-center ">
                                  {/* <h2 className="text-[#000] font-nunito text-sm font-bold mb-[2px]">
                                      Stock
                                    </h2> */}

                                  {item?.current_stock && (
                                    <p className="text-sm mb-[2px] font-semibold">
                                      {item?.current_stock}
                                    </p>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        ) : (
                          // <div
                          //   // onClick={() => {
                          //   //   handleSelectedFood(item);
                          //   // }}
                          //   onClick={() => handleSelectedFood(item)}
                          //   className={`${
                          //     selectedFood ? "w-[100%]" : "w-[100%]"
                          //   } flex align-top bg-transparent bg-base-100 mb-3 gap-2 pb-2 pt-2 pl-3 shadow-none single-product-item border-b ${
                          //     user?.type == "2" && index == selectedSearchIndex
                          //       ? "bg-blue-50"
                          //       : ""
                          //   }
                          //   `}
                          //   key={index}
                          // >

                          <div
                            onClick={() => {
                              if(item.have_product_variant == 1){
                                {console.log("Item .......inside purchase item list ", item)}
                                {console.log("productVariantIndex .......inside purchase item list ", productVariantIndex)}
                                {console.log("productVariants .......inside purchase item list ", productVariants)}
                                setProductVariantIndex(orderList.length - 1);
                                setProductVariants(item?.product_variants);
                              }
                              handleSelectedFood(item)
                            }}
                            onMouseEnter={() => {
                              if ((user?.type == "1" || user?.type == "2")) {
                                setSelectedSearchIndex(index);
                              }
                            }}
                            // className={`${
                            //   selectedFood ? "w-[100%]" : "w-[100%]"
                            // } flex align-top bg-transparent bg-base-100 mb-3 gap-2 pb-2 pt-2 pl-3 shadow-none single-product-item border-b ${
                            //   user?.type == "2" && index === selectedSearchIndex
                            //     ? "bg-blue-100 border-blue-700"
                            //     : ""
                            // } ${
                            //   user?.type == "2"
                            //     ? "cursor-pointer hover:bg-gray-50"
                            //     : ""
                            // }`}
                            className={`${
                              selectedFood ? "w-[100%]" : "w-[100%]"
                            } flex align-top bg-transparent bg-base-100 mb-1 gap-2 pb-1 pt-1 pl-3 shadow-none single-product-item border-b  ${
                              (user?.type == "1" || user?.type == "2") && index === selectedSearchIndex
                                ? "!bg-blue-100 border-blue-300 shadow-md"
                                : ""
                            } ${
                              (user?.type == "1" || user?.type == "2")
                                ? "cursor-pointer hover:bg-gray-50 transition-all duration-200"
                                : ""
                            }`}
                            key={index}
                          >
                            {/* <div className="w-[90px] min-w-[90px] max-h[70px]"> */}
                            {(item?.have_variant == null ||
                              item?.have_variant == 0) && (
                              <div className="flex-2 mr-3">
                                <div className="flex flex-col items-center">
                                  {/* <h2 className="text-[#000] font-nunito text-sm px-1 font-bold mb-[2px]">
                                    No.
                                  </h2> */}

                                  {index !== undefined && (
                                    <p className="text-sm mb-[2px] font-thin">
                                      {index + 1}
                                    </p>
                                  )}
                                </div>
                              </div>
                            )}
                            {item?.have_variant != null &&
                              item?.have_variant != 0 && (
                                <div className="w-14 h-14">
                                  <img
                                    // className="w-[90px] min-h-[70px] max-h-[70px] rounded-[16px] object-cover"
                                    className="h-full w-full rounded-lg object-contain"
                                    src={
                                      item?.image_path
                                        ? item.image_path
                                        : shop_logo
                                    }
                                    alt="Movie"
                                  />
                                </div>
                              )}

                            <div className="flex-1">
                              <div className="flex flex-col items-start justify-center">
                                <h2 className="text-[#000] font-nunito text-xs font-semibold mb-[2px]">
                                  {/* {eclipse(item.name, 10)} */}
                                  {item.name}
                                </h2>

                                {/* {item?.category?.name && (
                                    <p className="text-sm mb-[2px]">
                                      {item?.category?.name}
                                    </p>
                                  )} */}
                              </div>

                              {item?.have_variant != null &&
                                item?.have_variant != 0 && (
                                  <div className="flex flex-wrap gap-1 text-[#000] font-nunito text-xs font-bold">
                                    <div className="whitespace-nowrap">
                                      {`${formatPrice(
                                        type === "purchase"
                                          ? item.purchase_price
                                          : type === "wholesale"
                                          ? item.wholesale_price
                                          : item.retails_price - discount
                                      )} `}
                                      <span className="text-xs">
                                        {invoiceSetting?.currency_info?.code
                                          ? invoiceSetting.currency_info.code
                                          : "BDT"}
                                      </span>
                                    </div>
                                    {discount != 0 &&
                                      (type === "booking" ||
                                        type === "billing") && (
                                        <div className="flex gap-1 items-end pb-1 text-red-500 line-through text-xs whitespace-nowrap font-semibold">
                                          {type === "wholesale"
                                            ? formatPrice(item.wholesale_price)
                                            : formatPrice(item.retails_price)}
                                          <span className="text-xs">
                                            {invoiceSetting?.currency_info?.code
                                              ? invoiceSetting.currency_info
                                                  .code
                                              : "BDT"}
                                          </span>
                                        </div>
                                      )}
                                  </div>
                                )}
                            </div>
                            {(item?.have_variant == null ||
                              item?.have_variant == 0) && (
                              <div className="flex-1">
                                <div className="flex flex-col items-center ">
                                  {/* <h2 className="text-[#000] font-nunito text-sm font-bold mb-[2px]">
                                      Stock
                                    </h2> */}

                                  {item?.current_stock && (
                                    <p className="text-sm mb-[2px] font-semibold">
                                      {item?.current_stock}
                                    </p>
                                  )}
                                </div>
                              </div>
                            )}

                            {(item?.have_variant == null ||
                              item?.have_variant == 0) && (
                              <div className="flex-1">
                                <div className="flex flex-col items-center ">
                                  {/* <h2 className="text-[#000] font-nunito text-sm font-bold mb-[2px]">
                                      Purchase Price
                                    </h2> */}

                                  {item?.purchase_price && (
                                    <p className="text-sm mb-[2px] font-semibold">
                                      {/* {item?.purchase_price}{" "} */}
                                      {Number.parseFloat(
                                        item?.purchase_price
                                      ).toFixed(2)}{" "}
                                      {invoiceSetting?.currency_info?.code
                                        ? invoiceSetting.currency_info.code
                                        : "BDT"}
                                    </p>
                                  )}
                                </div>
                              </div>
                            )}
                            {(item?.have_variant == null ||
                              item?.have_variant == 0) && (
                              <div className="flex-1">
                                <div className="flex flex-col items-center ">
                                  {/* <h2 className="text-[#000] font-nunito text-sm font-bold mb-[2px]">
                                      Price
                                    </h2> */}
                                  <div className="flex flex-wrap gap-1 text-[#000] font-nunito text-xs font-semibold">
                                    <div className="whitespace-nowrap font-semibold">
                                      {`${formatPrice(
                                        type === "purchase"
                                          ? item.retails_price - discount
                                          : type === "wholesale"
                                          ? item.wholesale_price
                                          : item.retails_price - discount
                                      )} `}
                                      <span className="text-xs">
                                        {invoiceSetting?.currency_info?.code
                                          ? invoiceSetting.currency_info.code
                                          : "BDT"}
                                      </span>
                                    </div>
                                    {discount != 0 &&
                                      (type === "booking" ||
                                        type === "billing") && (
                                        <div className="flex gap-1 items-end pb-1 font-semibold text-red-500 line-through text-xs whitespace-nowrap">
                                          {type === "wholesale"
                                            ? formatPrice(item.wholesale_price)
                                            : formatPrice(item.retails_price)}
                                          <span className="text-xs">
                                            {invoiceSetting?.currency_info?.code
                                              ? invoiceSetting.currency_info
                                                  .code
                                              : "BDT"}
                                          </span>
                                        </div>
                                      )}
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  {selectedFood?.have_variant == 1 && type != "purchase" && (
                    <div className="w-[100%] mt-[35px] sm:mt-0 sm:w-[100%] md:w-[100%]">
                      {selectedFood
                        ? (() => {
                            let discount = 0;
                            // console.log("============");
                            // console.log(selectedFood);
                            if (
                              (selectedFood?.discount_type == "Percentage" ||
                                selectedFood?.discount_type == "2") &&
                              selectedFood?.discount
                            ) {
                              discount =
                                type === "purchase"
                                  ? formatPrice(0)
                                  : type === "wholesale"
                                  ? formatPrice(0)
                                  : formatPrice(
                                      selectedFood.retails_price *
                                        (selectedFood.discount / 100)
                                    );
                            } else {
                              discount =
                                type === "purchase"
                                  ? 0
                                  : selectedFood?.discount;
                            }
                            return (
                              <div className="shadow-md h-[100%] rounded-[18px] bg-base-100 p-[10px] mb-3 single-product-item">
                                <div className="block border-0">
                                  {/* <div className="">
                                    <img
                                      className="w-full sm:max-w-[390px] 2xl:max-w-[442px] m-auto rounded-[16px] object-cover"
                                      src={
                                        selectedFood?.image_path &&
                                        selectedFoodImg
                                          ? selectedFoodImg
                                          : selectedFood?.image_path
                                          ? selectedFood.image_path
                                          : shop_logo
                                      }
                                      alt="Movie"
                                    />
                                  </div> */}
                                  {(type != "purcahse" &&
                                    selectedFood?.image_path1) ||
                                  selectedFood?.image_path1 ? (
                                    <div
                                      style={{ rowGap: "7px" }}
                                      className="flex gap-[2.5%] flex-wrap mt-[16px]"
                                    >
                                      {selectedFood.image_path && (
                                        <img
                                          className="w-[90px] h-[62px] md:w-[60px] md:h-[50px] lg:w-[90px] lg:h-[62px] object-cover rounded-[8px]"
                                          src={selectedFood.image_path}
                                          onClick={() => {
                                            handleSelectedFoodImage(
                                              selectedFood.image_path
                                            );
                                          }}
                                          alt=""
                                        />
                                      )}

                                      {selectedFood.image_path1 && (
                                        <img
                                          className="w-[90px] h-[62px] md:w-[60px] md:h-[50px] lg:w-[90px] lg:h-[62px] object-cover rounded-[8px]"
                                          src={selectedFood.image_path1}
                                          alt=""
                                          onClick={() => {
                                            handleSelectedFoodImage(
                                              selectedFood.image_path1
                                            );
                                          }}
                                        />
                                      )}

                                      {selectedFood.image_path2 && (
                                        <img
                                          className="w-[90px] h-[62px] md:w-[60px] md:h-[50px] lg:w-[90px] lg:h-[62px] object-cover rounded-[8px]"
                                          src={selectedFood.image_path2}
                                          alt=""
                                          onClick={() => {
                                            handleSelectedFoodImage(
                                              selectedFood.image_path2
                                            );
                                          }}
                                        />
                                      )}
                                    </div>
                                  ) : null}

                                  <div className="w-[100%] mt-2.5">
                                    <div className="flex flex-row items-center gap-2">
                                      <p className="text-[#000] font-nunito text-[24px] font-bold mb-[2px]">
                                        {selectedFood.name}
                                      </p>

                                      {selectedFood?.brands?.name && (
                                        <p className="text-[16px] mb-[2px]">
                                          {selectedFood?.brands?.name}
                                        </p>
                                      )}
                                    </div>

                                    <div>
                                      {selectedFood?.category?.name && (
                                        <p className="text-base mb-[2px]">
                                          {selectedFood?.category?.name}
                                        </p>
                                      )}
                                    </div>

                                    <div className="flex justify-between">
                                      {selectedFood?.current_stock && (
                                        <p className="text-[16px] mb-[2px]">
                                          Quantity:{" "}
                                          <span className="font-bold">
                                            {`${selectedFood?.current_stock?.toFixed(
                                              2
                                            )} ${
                                              selectedFood?.unit?.name || ""
                                            }`}
                                          </span>
                                        </p>
                                      )}
                                      <div>
                                        {/* Exchange checkbox */}

                                        <div className="mb-4">
                                          {/* <input
                                            type="checkbox"
                                            id="isExchange"
                                            checked={isExchange}
                                            onChange={() =>
                                              handleCheckboxChange(selectedFood)
                                            }
                                            className="mr-2"
                                          /> */}

                                          <input
                                            type="checkbox"
                                            checked={
                                              (isExchangeMap[selectedFood.id] &&
                                                orderList.some(
                                                  (item) =>
                                                    item.id === selectedFood.id
                                                )) ??
                                              false
                                            }
                                            onChange={() =>
                                              handleCheckboxChange(selectedFood)
                                            }
                                            className="mr-2"
                                          />

                                          <label
                                            htmlFor="isExchange"
                                            className="cursor-pointer"
                                          >
                                            Is Exchange
                                          </label>
                                        </div>
                                      </div>
                                    </div>

                                    <div className="flex flex-wrap justify-between gap-1 text-[#000] font-nunito text-lg font-bold">
                                      <div className="flex gap-1">
                                        {selectedFood?.have_variant == 1 &&
                                        selectedFood?.checked == 1 ? (
                                          <>
                                            <span>
                                              {type === "purchase"
                                                ? selectedFood?.purchase_price
                                                : type === "wholesale"
                                                ? formatPrice(
                                                    selectedFood.wholesale_price
                                                  )
                                                : selectedFood.retails_price -
                                                  discount}
                                            </span>
                                            <span className="text-xs pt-2">
                                              {selectedFood.currency_code
                                                ? selectedFood.currency_code
                                                : "BDT"}
                                            </span>
                                          </>
                                        ) : null}
                                        {selectedFood?.have_variant == 0 ? (
                                          <>
                                            <span>
                                              {type === "purchase"
                                                ? formatPrice(
                                                    selectedFood?.purchase_price
                                                  )
                                                : type === "wholesale"
                                                ? formatPrice(
                                                    selectedFood.wholesale_price
                                                  )
                                                : formatPrice(
                                                    selectedFood.retails_price -
                                                      discount
                                                  )}
                                            </span>
                                            <span className="text-xs pt-2">
                                              {invoiceSetting?.currency_info
                                                ?.code
                                                ? invoiceSetting?.currency_info
                                                    ?.code
                                                : "BDT"}
                                            </span>
                                          </>
                                        ) : null}
                                        {discount != 0 &&
                                          selectedFood?.have_variant == 0 &&
                                          (type === "booking" ||
                                            type === "billing") && (
                                            <div className="">
                                              <span className=" text-red-500 line-through text-xs pt-2">
                                                {" "}
                                                {type === "wholesale"
                                                  ? formatPrice(
                                                      selectedFood?.wholesale_price
                                                    )
                                                  : formatPrice(
                                                      selectedFood.retails_price
                                                    )}
                                              </span>{" "}
                                              <span className="text-xs pt-2 text-red-500 line-through">
                                                {selectedFood?.currency_code
                                                  ? selectedFood?.currency_code
                                                  : invoiceSetting
                                                      ?.currency_info?.code
                                                  ? invoiceSetting
                                                      ?.currency_info?.code
                                                  : "BDT"}
                                              </span>
                                            </div>
                                          )}
                                        {discount != 0 &&
                                          selectedFood?.have_variant == 1 &&
                                          selectedFood?.checked == 1 &&
                                          (type === "booking" ||
                                            type === "billing") && (
                                            <div className="">
                                              <span className=" text-red-500 line-through text-xs pt-2">
                                                {" "}
                                                {type === "wholesale"
                                                  ? formatPrice(
                                                      selectedFood?.wholesale_price
                                                    )
                                                  : formatPrice(
                                                      selectedFood.retails_price
                                                    )}
                                              </span>{" "}
                                              <span className="text-xs pt-2 text-red-500 line-through">
                                                {selectedFood?.currency_code
                                                  ? selectedFood?.currency_code
                                                  : invoiceSetting
                                                      ?.currency_info?.code
                                                  ? invoiceSetting
                                                      ?.currency_info?.code
                                                  : "BDT"}
                                              </span>
                                            </div>
                                          )}
                                      </div>
                                    </div>

                                    <div className="py-2">
                                      {type === "wholesale" &&
                                      selectedFood?.imeis?.length > 0 ? (
                                        <div>
                                          <div className="rounded-[15px] border-[1px] border-solid border-[#F1F1FA] px-[12px] py-[15px] mb-[20px]">
                                            <div className="flex justify-between items-center mb-2 gap-3">
                                              <div className="font-lato font-[700] text-[12px] text-[#000232]">
                                                List Of Variations
                                              </div>

                                              <input
                                                type="text"
                                                placeholder="Search by IMEI"
                                                className="px-3 py-1 border-[1px] border-[#E7EBF4] rounded-[8px] text-[12px]"
                                                value={searchVarientItem}
                                                onChange={(e) =>
                                                  setSearchVarientItem(
                                                    e.target.value
                                                  )
                                                }
                                              />
                                            </div>

                                            <div className="grid grid-cols-[min-content_1fr_1fr_1fr] gap-2 font-nunito font-bold text-[12px] text-[#000232] border-b-[1px] border-solid border-[#E7EBF4]">
                                              <div className="py-[5px]"></div>
                                              <div className="py-[5px]">
                                                Condition
                                              </div>
                                              <div className="py-[5px] text-center">
                                                Price
                                              </div>
                                              <div className="py-[5px]">
                                                IMEI/SL
                                              </div>
                                            </div>
                                            {filteredImeis.map(
                                              (imei, index) => (
                                                <div
                                                  key={index}
                                                  className={`grid grid-cols-[min-content_1fr_1fr_1fr] gap-2 font-nunito font-[400] text-[14px] text-[#000232] ${
                                                    index ===
                                                    filteredImeis.length - 1
                                                      ? ""
                                                      : "border-b-[1px]"
                                                  } border-solid border-[#E7EBF4]`}
                                                >
                                                  <div className="py-[4px] flex items-center justify-center">
                                                    <input
                                                      type="checkbox"
                                                      checked={
                                                        selectedImeis.includes(
                                                          imei.id
                                                        ) ||
                                                        barcodeImei ===
                                                          imei.imei
                                                      }
                                                      onChange={() =>
                                                        toggleImeiSelection(
                                                          imei
                                                        )
                                                      }
                                                    />
                                                  </div>
                                                  <div className="py-[5px] flex items-center">
                                                    {imei?.item_condition}
                                                  </div>
                                                  <div className="py-[5px] flex items-center justify-center">
                                                    {type === "wholesale"
                                                      ? imei?.currency_rate !==
                                                        null
                                                        ? Number.parseFloat(
                                                            imei?.wholesale_price
                                                          ).toFixed(2)
                                                        : Number.parseFloat(
                                                            imei?.wholesale_price
                                                          ).toFixed(2)
                                                      : // ? Number.parseFloat(imei?.sale_price).toFixed(2)
                                                        // : Number.parseFloat(imei?.sale_price).toFixed(2)
                                                        null}
                                                    {imei?.currency_rate !==
                                                    null
                                                      ? imei?.base_currency_code
                                                      : imei.purchase_currency_code}
                                                  </div>
                                                  <div className="py-[5px] flex items-center">
                                                    {imei?.imei}
                                                  </div>
                                                </div>
                                              )
                                            )}
                                          </div>
                                        </div>
                                      ) : null}
                                    </div>
                                    <div className="py-2">
                                      {type !== "purchase" &&
                                      type === "billing" &&
                                      selectedFood?.imeis?.length > 0 ? (
                                        // <div>
                                        //   <div className="rounded-[15px] border-[1px] border-solid border-[#F1F1FA] px-[12px] py-[15px] mb-[20px]">
                                        //     <div className="flex justify-between items-center mb-2 gap-3">
                                        //       <div className="font-lato font-[700] text-[12px] text-[#000232]">
                                        //         List Of Variations
                                        //       </div>

                                        //       <input
                                        //         type="text"
                                        //         placeholder="Search by IMEI"
                                        //         className="px-3 py-1 border-[1px] border-[#E7EBF4] rounded-[8px] text-[12px]"
                                        //         value={searchVarientItem}
                                        //         onChange={(e) =>
                                        //           setSearchVarientItem(
                                        //             e.target.value
                                        //           )
                                        //         }
                                        //       />
                                        //     </div>

                                        //     <div className="grid grid-cols-[min-content_1fr_1fr_1fr_1fr_1fr_1fr_1fr_1fr] gap-2 font-nunito font-bold text-[12px] text-[#000232] border-b-[1px] border-solid border-[#E7EBF4]">

                                        //       <div className="py-[5px]"></div>
                                        //       <div className="py-[5px]">Sl.</div>
                                        //       <div className="py-[5px]">
                                        //         Condition
                                        //       </div>
                                        //       <div className="py-[5px]">
                                        //         Region
                                        //       </div>
                                        //       <div className="py-[5px]">
                                        //         Color
                                        //       </div>
                                        //       <div className="py-[5px]">
                                        //         Storage
                                        //       </div>
                                        //       <div className="py-[5px] text-center">
                                        //         Price
                                        //       </div>
                                        //       <div className="py-[5px]">
                                        //         IMEI/SL
                                        //       </div>
                                        //     </div>
                                        //     {filteredImeis.map(
                                        //       (imei, index) => (
                                        //         <div
                                        //           key={index}
                                        //           className={`grid grid-cols-[min-content_1fr_1fr_1fr_1fr_1fr_1fr_1fr_1fr] gap-2 font-nunito font-[400] text-[14px] text-[#000232] ${
                                        //             index ===
                                        //             filteredImeis.length - 1
                                        //               ? ""
                                        //               : "border-b-[1px]"
                                        //           } border-solid border-[#E7EBF4]`}
                                        //         >

                                        //           <div className="py-[5px] flex items-center justify-center">
                                        //             <input
                                        //               type="checkbox"
                                        //               checked={
                                        //                 selectedImeis.includes(
                                        //                   imei.id
                                        //                 ) ||
                                        //                 barcodeImei ===
                                        //                   imei.imei
                                        //               }
                                        //               onChange={() =>
                                        //                 toggleImeiSelection(
                                        //                   imei
                                        //                 )
                                        //               }
                                        //             />
                                        //           </div>
                                        //           <div className="py-[5px] flex items-center">
                                        //             {index+1}
                                        //           </div>
                                        //           <div className="py-[5px] flex items-center">
                                        //             {imei?.item_condition}
                                        //           </div>
                                        //           <div className="py-[5px] flex items-center">
                                        //             {imei?.item_condition}
                                        //           </div>
                                        //           <div className="py-[5px] flex items-center">
                                        //             {imei?.region}
                                        //           </div>
                                        //           <div className="py-[5px] flex items-center">
                                        //             {imei?.color}
                                        //           </div>
                                        //           <div className="py-[5px] flex items-center">
                                        //             {imei?.storage}
                                        //           </div>
                                        //           <div className="py-[5px] flex items-center justify-center">
                                        //             {type === "billing"
                                        //               ? imei?.currency_rate !==
                                        //                 null
                                        //                 ? Number.parseFloat(
                                        //                     imei?.sale_price
                                        //                   ).toFixed(2)
                                        //                 : Number.parseFloat(
                                        //                     imei?.sale_price
                                        //                   ).toFixed(2)
                                        //               : imei?.currency_rate !==
                                        //                 null
                                        //               ? Number.parseFloat(
                                        //                   imei?.purchase_price
                                        //                 ).toFixed(2)
                                        //               : Number.parseFloat(
                                        //                   imei?.purchase_price
                                        //                 ).toFixed(2)}
                                        //             {imei?.currency_rate !==
                                        //             null
                                        //               ? imei?.base_currency_code
                                        //               : imei.purchase_currency_code}
                                        //           </div>
                                        //           <div className="py-[5px] flex items-center">
                                        //             {imei?.imei}
                                        //           </div>
                                        //         </div>
                                        //       )
                                        //     )}
                                        //   </div>
                                        // </div>
                                        <div className="rounded-[15px] border-[1px] border-solid border-[#F1F1FA] px-[12px] py-[15px] mb-[20px]">
                                          <div className="flex justify-between items-center mb-2 gap-3">
                                            <div className="font-lato font-[700] text-[12px] text-[#000232]">
                                              List Of Variations
                                            </div>

                                            <input
                                              type="text"
                                              placeholder="Search by IMEI"
                                              className="px-3 py-1 border-[1px] border-[#E7EBF4] rounded-[8px] text-[12px]"
                                              value={searchVarientItem}
                                              onChange={(e) =>
                                                setSearchVarientItem(
                                                  e.target.value
                                                )
                                              }
                                            />
                                          </div>

                                          <div className="overflow-x-auto">
                                            <table className="w-full text-[#000232] font-nunito text-[12px]">
                                              <thead className="border-b-[1px] border-[#E7EBF4] font-bold">
                                                <tr>
                                                  <th className="py-2 text-left"></th>
                                                  <th className="py-2 text-left">
                                                    Sl.
                                                  </th>
                                                  <th className="py-2 text-left">
                                                    Region
                                                  </th>
                                                  <th className="py-2 text-left">
                                                    Color
                                                  </th>
                                                  <th className="py-2 text-left">
                                                    Storage
                                                  </th>
                                                  {type === "billing" && (
                                                    <th className="py-2 text-center">
                                                      Purcahse Price
                                                    </th>
                                                  )}
                                                  <th className="py-2 text-center">
                                                    Price
                                                  </th>
                                                  <th className="py-2 text-left">
                                                    IMEI/SL
                                                  </th>
                                                </tr>
                                              </thead>

                                              <tbody>
                                                {filteredImeis.map(
                                                  (imei, index) => (
                                                    <tr
                                                      key={index}
                                                      className="border-b-[1px] border-[#E7EBF4] font-[400] text-[14px]"
                                                    >
                                                      <td className="py-2">
                                                        <input
                                                          type="checkbox"
                                                          checked={
                                                            selectedImeis.includes(
                                                              imei.id
                                                            ) ||
                                                            barcodeImei ===
                                                              imei.imei
                                                          }
                                                          onChange={() =>
                                                            toggleImeiSelection(
                                                              imei
                                                            )
                                                          }
                                                          className="mx-auto block"
                                                        />
                                                      </td>
                                                      <td className="py-2">
                                                        {index + 1}
                                                      </td>
                                                      <td className="py-2">
                                                        {imei?.region}
                                                      </td>
                                                      <td className="py-2">
                                                        {imei?.color}
                                                      </td>
                                                      <td className="py-2">
                                                        {imei?.storage}
                                                      </td>
                                                      {type === "billing" && (
                                                        <td className="py-2 text-center">
                                                          {/* {imei?.item_condition} */}
                                                          {Number.parseFloat(
                                                            imei?.purchase_price
                                                          ).toFixed(2)}
                                                          {imei?.currency_rate !==
                                                          null
                                                            ? imei?.base_currency_code
                                                            : imei?.purchase_currency_code}
                                                        </td>
                                                      )}
                                                      <td className="py-2 text-center">
                                                        {type === "billing"
                                                          ? imei?.currency_rate !==
                                                            null
                                                            ? Number.parseFloat(
                                                                imei?.sale_price
                                                              ).toFixed(2)
                                                            : Number.parseFloat(
                                                                imei?.sale_price
                                                              ).toFixed(2)
                                                          : imei?.currency_rate !==
                                                            null
                                                          ? Number.parseFloat(
                                                              imei?.purchase_price
                                                            ).toFixed(2)
                                                          : Number.parseFloat(
                                                              imei?.purchase_price
                                                            ).toFixed(2)}
                                                        {imei?.currency_rate !==
                                                        null
                                                          ? imei?.base_currency_code
                                                          : imei?.purchase_currency_code}
                                                      </td>
                                                      <td className="py-2">
                                                        {imei?.imei}
                                                      </td>
                                                    </tr>
                                                  )
                                                )}
                                              </tbody>
                                            </table>
                                          </div>
                                        </div>
                                      ) : null}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          })()
                        : null}
                    </div>
                  )}
                  {selectedFood?.have_product_variant == 1 &&
                    type != "purchase" && (
                      <div className="w-[100%] mt-[35px] sm:mt-0 sm:w-[100%] md:w-[100%]">
                        {console.log(
                          "SelectedFood SAYEM........ ",
                          selectedFood
                        )}
                        <form className="space-y-3 max-h-[300px] overflow-y-auto px-2">
                          {selectedFood.product_variants?.map((variant) => (
                            <label
                              key={variant.id}
                              className="grid grid-cols-3 items-center gap-4 px-4 py-2 border rounded cursor-pointer hover:bg-gray-100"
                            >
                              {/* Variant name and price */}
                              <div>
                                <p className="font-medium">{variant.name}</p>
                                {variant.price && (
                                  <p className="text-sm text-gray-500">
                                    Price: {variant.price}
                                  </p>
                                )}
                              </div>

                              {/* Quantity */}
                              <div className="flex flex-col items-center">
                                <p className="font-medium">Quantity</p>
                                {variant.quantity && (
                                  <p className="text-sm text-gray-500">
                                    {variant.quantity}
                                  </p>
                                )}
                              </div>

                              {/* Checkbox */}
                              <div className="flex justify-end">
                                <input
                                  type="checkbox"
                                  checked={selectedVariantId === variant.id}
                                  onChange={() =>
                                    handleSelectVariant(
                                      variant.id,
                                      variant.name,
                                      variant.price,
                                      variant.quantity
                                    )
                                  }
                                  className="w-5 h-5 text-blue-600 border-gray-300 rounded"
                                />
                              </div>
                            </label>
                          ))}
                        </form>
                      </div>
                    )}
                </div>
              )}
            </div>
          </div>
          {/* ): null} */}
        </div>
        {/* bill - right div */}
        <div className="w-full md:w-[45%] bg-[#fff] shadow-xs rounded-[15px] px-[15px] box-border relative">
          <h4 className="text-[#000232] font-nunito font-bold text-lg pt-[18px] pb-[12px] ">
            Bills
          </h4>
          <NotepadIcon />
          <ChatPopup
            className="h-5"
            // type={activeTab}
            loadingCallback={loadingCallback}
          />
          <div className="mt-[10px] mb-5">
            <div
              className={`p-[5px] ${
                orderList.length > 4
                  ? "h-[400px] overflow-y-scroll overflow-x-hidden"
                  : "overflow-hidden"
              }`}
            >
              {/* Add this BEFORE your orderList.map() */}
              {orderList && orderList.length > 0 && (user?.type == "1" || user?.type == "2") && (
                <div className="flex items-center bg-gray-100 p-1 font-semibold text-sm border-b">
                  <div className="w-8">#</div>
                  <div className="flex-1">Product Name</div>
                  <div
                    className={`w-24  ${
                      type === "billing" ? "text-center flex-1" : "text-center"
                    }`}
                  >
                    Quantity
                  </div>
                  <div className="w-20 text-center">{type == "purchase" ? "Pur. Price": "Price"}</div>
                  <div className="w-20 text-center">Total Price</div>
                  {type === "purchase" && (
                    <div className="w-20 text-center">MRP</div>
                  )}
                  <div className="w-8"></div> {/* For remove button */}
                </div>
              )}

              {orderList &&
                orderList.map((orderFood, inx) => {
                  let discount = 0;
                  if (
                    (orderFood?.discount_type == "Percentage" ||
                      orderFood?.discount_type == "2") &&
                    orderFood?.discount
                  ) {
                    discount =
                      type === "purchase"
                        ? formatPrice(0)
                        : type === "wholesale"
                        ? formatPrice(0)
                        : formatPrice(
                            orderFood.wholesale_price *
                              (orderFood.discount / 100)
                          );
                  } else {
                    discount =
                      type === "purchase" || type === "wholesale"
                        ? 0
                        : orderFood?.discount;
                  }
                  //discount = orderFood.current_stock * orderFood.discount;
                  let subtotalPrice = 0;
                  ///////////////////////////////////////////////////////////////////////////////////////
                  if (type == "purchase") {
                    if (orderFood.variantsSum) {
                      subtotalPrice = orderFood * subtotalPurchasePrice;
                    } else {
                      /* subtotalPrice = formatPrice(
                            orderFood.qty * orderFood?.purchase_price
                          ); */
                      subtotalPrice = orderFood.qty * orderFood?.purchase_price;
                    }
                    subtotal += Number(subtotalPrice);
                  } else if (type == "wholesale") {
                    if (orderFood.variantsSum) {
                      subtotalPrice = orderFood * subtotalPurchasePrice;
                    } else {
                      /* subtotalPrice = formatPrice(
                            orderFood.qty * orderFood?.wholesale_price
                          ); */
                      console.log("orderFood........for test 1", orderFood);
                      subtotalPrice = orderFood.selectedVariantId
                        ? orderFood.qty *
                          (orderFood.selectedVariantPrice - discount)
                        : orderFood.qty * orderFood?.wholesale_price;
                    }
                    subtotal += Number(subtotalPrice);
                  } else {
                    /* subtotalPrice = formatPrice(
                          orderFood.qty * (orderFood?.retails_price - discount)
                        ); */
                    // subtotalPrice = isExchangeMap[orderFood.id]
                    //   ? orderFood.variantsSum
                    //     ? orderFood.variants[0].purchase_price - discount
                    //     : orderFood.qty * (orderFood?.purchase_price - discount)
                    //   : orderFood.qty * (orderFood?.retails_price - discount);
                    console.log("orderFood........for test 2", orderFood);
                    subtotalPrice = orderFood.onExchange
                      ? orderFood.qty * orderFood.purchase_price * -1
                      : orderFood.selectedVariantId
                      ? orderFood.qty *
                        (Number(orderFood.selectedVariantPrice) - discount)
                      : orderFood.qty * (orderFood.retails_price - discount);

                    subtotal += Number(subtotalPrice);
                  }
                  //vats = formatPrice(0.15 * subtotal);
                  //taxes = formatPrice(0.1 * subtotal);

                  const qty = `x${orderFood?.qty}`;
                  const numericQty = Number.parseInt(
                    qty.replace(/\D/g, ""),
                    10
                  ); // Remove all non-numeric characters and convert to integer
                  const unitPrice =
                    numericQty > 0 ? subtotalPrice / numericQty : 0;
                  // const qty129 = `x`
                  return (
                    // ______________________Newly added code__________________________________

                    <div
                      key={inx}
                      className="flex items-center justify-between w-full border-b-2 border-gray-200 py-2 text-sm font-nunito"
                    >
                      {/* No. Column */}
                      <div className="w-[5%] px-1 text-gray-500">{inx + 1}</div>

                      {/* Name Column */}
                      <div className="w-[36%] px-2">
                        <div className="flex flex-col">
                          {/* Product name */}
                          <h4 className="font-medium break-words whitespace-normal">
                            {orderFood.name}
                            {orderList[inx]?.selectedVariantId && (
                              <span className="font-medium">
                                {" "}
                                {orderList[inx]?.selectedVariantName}
                              </span>
                            )}
                          </h4>

                          {/* Discount and unit price in a row */}
                          <div className="hidden items-center gap-2 mt-1 ">
                            {type !== "purchase" && (
                              <>
                                <p className="text-[#00B894] w-fit text-[7px] font-nunito font-bold px-2 pt-[4px] pb-[2px] bg-[#00B8941a] text-center rounded-[5px]">
                                  {orderFood?.discount +
                                    " " +
                                    (orderFood?.discount_type ===
                                      "Percentage" ||
                                    orderFood?.discount_type === "2"
                                      ? "%"
                                      : selectedFood?.currency_code
                                      ? selectedFood?.currency_code
                                      : invoiceSetting?.currency_info?.code ||
                                        "BDT")}{" "}
                                  off
                                </p>
                                <p className="text-blue-500 w-fit text-[8px] font-nunito font-extrabold px-1 pt-[4px] pb-[2px] bg-[#00B8941a] text-center rounded-[5px]">
                                  Unit Price:{" "}
                                  {user.type == 8 ? (
                                    <span className="text-xs">
                                      {orderFood?.product129Price &&
                                      orderFood?.product129Qty
                                        ? (orderFood.product129Price *
                                            orderFood?.product129Qty) /
                                          orderFood?.product129Qty
                                        : orderFood.product129Price}
                                    </span>
                                  ) : (
                                    <span className="text-xs">{unitPrice}</span>
                                  )}{" "}
                                  {orderFood?.currency_code
                                    ? orderFood?.currency_code
                                    : invoiceSetting?.currency_info?.code ||
                                      "BDT"}
                                </p>
                              </>
                            )}
                          </div>

                          {/* Exchange checkbox and other elements */}
                          <div className="flex items-center gap-2 mt-1">
                            {type === "booking" ||
                            type === "billing" ||
                            type === "wholesale" ? (
                              isExchangeMap[orderFood.id] ? (
                                <>
                                  {console.log(
                                    "In Exchange variation................ ",
                                    orderFood
                                  )}
                                  <label
                                    htmlFor="my_modal_productVariation"
                                    className="cursor-pointer"
                                    onClick={() => {
                                      if (orderFood.have_variant == 1) {
                                        setProductVariation(true);
                                        setSelectedItem(orderFood);
                                      }
                                    }}
                                  >
                                    <img
                                      src={
                                        ProductVariationIcon ||
                                        "/placeholder.svg" ||
                                        "/placeholder.svg"
                                      }
                                      alt="productVariation"
                                      className="w-5"
                                    />
                                  </label>
                                </>
                              ) : (
                                <label
                                  htmlFor="my_modal_warranty"
                                  className="cursor-pointer"
                                  onClick={() => {
                                    setWarrantyModal(true);
                                    setSelectedItem(orderFood);
                                  }}
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <img
                                      src={warrantyIcon || "/placeholder.svg"}
                                      alt="warrantyIcon"
                                      className="w-5"
                                    />
                                    {user?.id == 129 && (
                                      <div className="bg-gray-50 rounded-md p-1 hover:bg-gray-100 transition text-[12px]">
                                        <span className="font-medium mr-2">
                                          PP:{" "}
                                          <span className="font-semibold">
                                            {orderFood?.purchase_price}
                                          </span>
                                        </span>
                                        <span className="text-gray-400">|</span>
                                        <span className="ml-2">
                                          CS:
                                          <span span className="font-semibold">
                                            {orderFood?.current_stock}
                                          </span>
                                        </span>
                                      </div>
                                    )}
                                  </div>
                                </label>
                              )
                            ) : (
                              <label
                                htmlFor="my_modal_productVariation"
                                className="cursor-pointer"
                                onClick={() => {
                                  if (orderFood.have_variant == 1) {
                                    setProductVariation(true);
                                    setSelectedItem(orderFood);
                                  }
                                  if (orderFood.have_product_variant == 1) {
                                    console.log('Orderfood ....in ProductVariant', orderFood )
                                    setProductVariantListModal(true);
                                    setProductVariantIndex(inx);
                                    setProductVariants(orderFood.product_variants)
                                    setSelectedItem(orderFood);
                                  }
                                }}
                              >
                                <img
                                  src={
                                    ProductVariationIcon || "/placeholder.svg"
                                  }
                                  alt="productVariation"
                                  className="w-5"
                                />
                              </label>
                            )}

                            {initialValue129 ? (
                              <p className="text-xs font-semibold font-nunito">
                                (
                                {`${Number.parseInt(initialValue129).toFixed(
                                  2
                                )}`}
                                )
                              </p>
                            ) : null}
                          </div>
                        </div>
                      </div>

                      {/* Quantity Column */}
                      <div className="w-[15%] mr-2">
                        <div className="flex items-center justify-center space-x-1">
                          {type !== "purchase" && orderFood?.imeis?.length ? (
                            <button className="p-1 text-gray-500 bg-gray-100 rounded-md">
                              <FontAwesomeIcon icon={faAngleLeft} />
                            </button>
                          ) : (
                            <button
                              className="p-1 text-gray-500 bg-gray-100 rounded-md"
                              onClick={() => {
                                handleSelectedFood(
                                  orderFood,
                                  "decrement",
                                  user.type,
                                  "decrement",
                                  inx
                                );
                              }}
                            >
                              <FontAwesomeIcon icon={faAngleLeft} />
                            </button>
                          )}

                          <div className="bg-gray-100 px-1 rounded-md">
                            {user.type == 8 && type !== "purchase" ? (
                              <input
                                type="text"
                                value={`x${
                                  orderFood.product129Qty
                                    ? orderFood.product129Qty
                                    : ""
                                }`}
                                className="w-[40px] py-1 text-center bg-transparent outline-none "
                                onChange={(e) => {
                                  handleSelectedItemQty129(orderFood, "qty", e);
                                }}
                              />
                            ) : orderFood?.imeis?.length ? (
                              <input
                                type="text"
                                value={`${qty}`}
                                className="w-[40px] py-1 text-center bg-transparent outline-none"
                                // readOnly
                              />
                            ) : (
                              // <input
                              //   type="text"
                              //   value={user.type == 8 && type == "purchase" ? "x" : `${qty}`}
                              //   className="w-[40px] py-1 text-center bg-transparent outline-none "
                              //   onChange={(e) => handleSelectedFoodQty(orderFood, e)}
                              // />
                              <input
                                tabIndex={
                                  (user?.type == "1" || user?.type == "2")
                                    ? inx * (type == "purchase" ? 4 : 3) + 2
                                    : undefined
                                }
                                type="text"
                                value={
                                  user.type == 8 && type == "purchase"
                                    ? `x${type8PurchaseQty[orderFood.id] || ""}`
                                    : `${qty}`
                                }
                                className="w-[40px] py-1 text-center bg-transparent outline-none"
                                onChange={(e) => {
                                  if (user.type == 8 && type == "purchase") {
                                    // Extract the number part (remove 'x' if present)
                                    const inputValue = e.target.value.replace(
                                      /^x/,
                                      ""
                                    );
                                    // Update the state
                                    setType8PurchaseQty((prev) => ({
                                      ...prev,
                                      [orderFood.id]: inputValue,
                                    }));
                                    // Also call your existing handler
                                    handleSelectedFoodQty(orderFood, {
                                      ...e,
                                      target: {
                                        ...e.target,
                                        value: `x${inputValue}`,
                                      },
                                    });
                                  } else {
                                    handleSelectedFoodQty(orderFood, e, inx); //////
                                  }
                                }}
                                onKeyDown={(e) => {
                                  if (
                                    (user?.type == "1" || user?.type == "2") &&
                                    (e.key === "Enter" ||
                                      e.key === "ArrowRight")
                                  ) {
                                    document
                                      .querySelector(
                                        `[tabindex="${
                                          inx * (type === "purchase" ? 4 : 3) +
                                          3
                                        }"]`
                                      )
                                      ?.focus();
                                  }
                                }}
                              />
                            )}
                          </div>

                          {type !== "purchase" && orderFood?.imeis?.length ? (
                            <button className="p-1 text-gray-500 bg-gray-100 rounded-md">
                              <FontAwesomeIcon icon={faAngleRight} />
                            </button>
                          ) : (
                            <button
                              className="p-1 text-gray-500 bg-gray-100 rounded-md"
                              onClick={() => {
                                handleSelectedFood(
                                  orderFood,
                                  "increment",
                                  user.type,
                                  "increment",
                                  inx
                                );
                              }}
                            >
                              <FontAwesomeIcon icon={faAngleRight} />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Price Column */}
                      <div className="w-[19%] px-2">
                        {type == "purchase" ? (
                          <>
                            {(user?.type == "1" || user?.type == "2") ? (
                              // New logic for user type 2
//                               <input
//                                 tabIndex={
//                                   (user?.type == "1" || user?.type == "2") ? inx * 4 + 3 : undefined
//                                 }
//                                 type="text"
//                                 // value={orderFood?.purchase_price}
//                                 value={
//                                   orderFood?.purchase_price
//                                     ? parseFloat(
//                                         orderFood?.purchase_price
//                                       ).toFixed(2)
//                                     : ""
//                                 } // Add .toFixed(2)
//                                 className="w-full text-right bg-gray-100 rounded-md px-2 py-1"
//                                 // onChange={(e) => {
//                                 //   const newPrice =
//                                 //     parseFloat(e.target.value) || 0;
//                                 //   const updatedOrderList = [...orderList];
//                                 //   updatedOrderList[inx].purchase_price =
//                                 //     newPrice;
//                                 //   // Update subtotal based on price * quantity
//                                 //   setEditableSubtotals((prev) => ({
//                                 //     ...prev,
//                                 //     [orderFood.id]: newPrice * orderFood.qty,
//                                 //   }));
//                                 //   setOrderList(updatedOrderList);
//                                 // }}
//                                 onChange={(e) => {
//   const inputValue = e.target.value;
//   if (inputValue === "" || inputValue.match(/^\d*\.?\d*$/)) {
//     const newPrice = Number.parseFloat(inputValue) || 0;
//     const updatedOrderList = [...orderList];
//     updatedOrderList[inx].purchase_price = newPrice;

//     // Update subtotal based on price * quantity
//     const newSubtotal = (newPrice * orderFood.qty).toFixed(2);
//     setEditableSubtotals((prev) => ({
//       ...prev,
//       [orderFood.id]: newSubtotal,
//     }));
//     setOrderList(updatedOrderList);
//   }
// }}
//                                 onKeyDown={(e) => {
//                                   if (
//                                     (user?.type == "1" || user?.type == "2") &&
//                                     (e.key === "Enter" ||
//                                       e.key === "ArrowRight")
//                                   ) {
//                                     document
//                                       .querySelector(
//                                         `[tabindex="${inx * 4 + 4}"]`
//                                       )
//                                       ?.focus();
//                                   }
//                                 }}
//                                 onFocus={handleFocus}
//                               />
<input
    tabIndex={
      (user?.type == "1" || user?.type == "2") ? inx * 4 + 3 : undefined
    }
    type="text"
    value={
      editablePrices[orderFood.id] !== undefined
        ? editablePrices[orderFood.id]
        : orderFood?.purchase_price
        ? parseFloat(orderFood?.purchase_price).toFixed(2)
        : ""
    }
    className="w-full text-right bg-gray-100 rounded-md px-2 py-1"
    onChange={(e) => {
      const inputValue = e.target.value;
      if (inputValue === "" || inputValue.match(/^\d*\.?\d*$/)) {
        // Store the raw input value
        setEditablePrices((prev) => ({
          ...prev,
          [orderFood.id]: inputValue,
        }));

        const newPrice = inputValue === "" ? 0 : Number.parseFloat(inputValue) || 0;
        const updatedOrderList = [...orderList];
        updatedOrderList[inx].purchase_price = newPrice;

        // Update subtotal based on price * quantity
        const newSubtotal = (newPrice * orderFood.qty).toFixed(2);
        setEditableSubtotals((prev) => ({
          ...prev,
          [orderFood.id]: newSubtotal,
        }));
        setOrderList(updatedOrderList);
      }
    }}
    onKeyDown={(e) => {
      if (
        (user?.type == "1" || user?.type == "2") &&
        (e.key === "Enter" || e.key === "ArrowRight")
      ) {
        document
          .querySelector(`[tabindex="${inx * 4 + 4}"]`)
          ?.focus();
      }
    }}
    onFocus={handleFocus}
  />
                            ) : user.type == 8 ? (
                              <input
                                type="text"
                                ref={(el) =>
                                  (inputRefs.current[orderFood.id] = el)
                                }
                                value={
                                  orderFood?.product129Price
                                    ? orderFood?.product129Price
                                    : ""
                                }
                                className="w-full text-right bg-gray-100 rounded-md px-2 py-1"
                                onChange={(e) => {
                                  handleSelectedItemQty129(
                                    orderFood,
                                    "price",
                                    e
                                  );
                                }}
                                onFocus={handleFocus}
                              />
                            ) : orderFood.have_variant == 1 ? (
                              <input
                                type="text"
                                value={
                                  orderFood.have_variant == 1
                                    ? subtotalPurchasePrice
                                    : subtotalPrice
                                }
                                className="w-full text-right bg-gray-100 rounded-md px-2 py-1"
                                onChange={(e) => {
                                  handleSelectedFoodPrice(
                                    orderFood,
                                    Number.parseInt(e.target.value),
                                    inx
                                  );
                                }}
                                onFocus={handleFocus}
                              />
                            ) : (
                              <input
                                type="text"
                                value={orderFood?.purchase_price}
                                className="w-full text-right bg-gray-100 rounded-md px-2 py-1"
                                onChange={(e) => {
                                  handleSelectedFoodPrice(
                                    orderFood,
                                    e.target.value,
                                    inx
                                  );
                                }}
                                onFocus={handleFocus}
                              />
                            )}
                          </>
                        ) : type === "wholesale" ? (
                          <input
                            type="text"
                            value={subtotalPrice}
                            className="w-full text-right bg-gray-100 rounded-md px-2 py-1"
                            onChange={(e) => {
                              setSubtotalPurchasePrice(
                                Number.parseInt(e.target.value) || 0
                              );
                              handleSelectedFoodPriceBilling(
                                orderFood,
                                Number.parseInt(e.target.value),
                                inx,
                                "wholesale"
                              );
                            }}
                            onFocus={handleFocus}
                          />
                        ) : (
                          <>
                            {user.type == 8 ? (
                              <input
                                type="text"
                                ref={(el) =>
                                  (inputRefs.current[orderFood.id] = el)
                                }
                                // value={
                                //   orderFood?.product129Price
                                //     ? orderFood?.product129Price &&
                                //       !orderFood?.product129Qty
                                //       ? orderFood?.product129Price
                                //       : orderFood?.product129Price *
                                //         orderFood?.product129Qty
                                //     : ""
                                // }
                                value={
                                  orderFood?.product129Price
                                    ? orderFood?.product129Price
                                    : ""
                                }
                                className="w-full text-right bg-gray-100 rounded-md px-2 py-1"
                                onChange={(e) =>
                                  handleSelectedItemQty129(
                                    orderFood,
                                    "price",
                                    e
                                  )
                                }
                                onFocus={handleFocus}
                              />
                            ) : (
                              <input
                                tabIndex={
                                  (user?.type == "1" || user?.type == "2") ? inx * 3 + 3 : undefined
                                }
                                type="number"
                                step="0.01"
                                // value={
                                //   subtotalPrice !== null &&
                                //   !isNaN(subtotalPrice)
                                //     ? subtotalPrice < 0
                                //       ? subtotalPrice * -1
                                //       : subtotalPrice
                                //     : ""
                                // }
                                value={
                                  unitPrice !== null && !isNaN(unitPrice)
                                    ? unitPrice < 0
                                      ? unitPrice * -1
                                      : unitPrice
                                    : ""
                                }
                                className="w-full text-right bg-gray-100 rounded-md px-2 py-1"
                                onChange={(e) => {
                                  handleSelectedFoodPriceBilling(
                                    orderFood,
                                    Number.parseFloat(e.target.value),
                                    inx,
                                    "billing"
                                  );
                                }}
                                onKeyDown={(e) => {
                                  if (
                                    (user?.type == "1" || user?.type == "2") &&
                                    (e.key === "Enter" ||
                                      e.key === "ArrowRight")
                                  ) {
                                    document
                                      .querySelector(
                                        `[tabindex="${inx * 3 + 4}"]`
                                      )
                                      ?.focus();
                                  }
                                }}
                                onFocus={handleFocus}
                              />
                            )}
                          </>
                        )}
                      </div>

                      {/* Subtotal Column */}
                      {/* <div className="w-[15%] px-2 text-right font-medium">
                        {type == "purchase" && user.type == 8
                          ? orderFood?.product129Price &&
                            orderFood?.product129Qty
                            ? (
                                orderFood.product129Price *
                                orderFood?.product129Qty
                              ).toFixed(2)
                            : orderFood?.product129Price
                            ? (
                                orderFood.product129Price * (orderFood.qty || 1)
                              ).toFixed(2)
                            : "0.00"
                          : type == "billing" && user.type == 8
                          ? orderFood?.product129Price &&
                            orderFood?.product129Qty
                            ? (
                                orderFood.product129Price *
                                orderFood?.product129Qty
                              ).toFixed(2)
                            : orderFood?.product129Price
                            ? (
                                orderFood.product129Price * (orderFood.qty || 1)
                              ).toFixed(2)
                            : "0.00"
                          : (subtotalPrice || 0).toFixed(2)}
                      </div> */}
                      {/* Subtotal Column */}
                      <div className="w-[15%] px-2 text-right font-medium">
                        {(user?.type == "1" || user?.type == "2") ? (
                          // <input
                          //   tabIndex={
                          //     (user?.type == "1" || user?.type == "2")
                          //       ? inx * (type === "purchase" ? 4 : 3) + 4
                          //       : undefined
                          //   }
                          //   type="text"
                          //   // value={
                          //   //   editableSubtotals[orderFood.id] ||
                          //   //   (
                          //   //     orderFood.purchase_price * orderFood.qty
                          //   //   ).toFixed(2)
                          //   // }
                          //   value={
                          //     type === "purchase"
                          //       ? editableSubtotals[orderFood.id] ||
                          //         (
                          //           orderFood.purchase_price * orderFood.qty
                          //         ).toFixed(2)
                          //       : (subtotalPrice || 0).toFixed(2)
                          //   }
                          //   className="w-full text-right bg-gray-100 rounded-md px-2 py-1"
                          //   onChange={(e) => {
                          //     const newSubtotal =
                          //       parseFloat(e.target.value) || 0;
                          //     const newUnitPrice =
                          //       orderFood.qty > 0
                          //         ? newSubtotal / orderFood.qty
                          //         : 0;

                          //     setEditableSubtotals((prev) => ({
                          //       ...prev,
                          //       [orderFood.id]: newSubtotal,
                          //     }));

                          //     // Update unit price in orderList
                          //     const updatedOrderList = [...orderList];
                          //     updatedOrderList[inx].purchase_price =
                          //       newUnitPrice;
                          //     setOrderList(updatedOrderList);
                          //   }}
                          //   onKeyDown={(e) => {
                          //     if (
                          //       (user?.type == "1" || user?.type == "2") &&
                          //       (e.key === "Enter" || e.key === "ArrowRight")
                          //     ) {
                          //       if (type === "purchase") {
                          //         document
                          //           .querySelector(
                          //             `[tabindex="${inx * 4 + 5}"]`
                          //           )
                          //           ?.focus(); // Go to MRP
                          //       } else {
                          //         document
                          //           .querySelector('[tabindex="1"]')
                          //           ?.focus(); // Go back to search for billing
                          //       }
                          //     }
                          //   }}
                          //   onFocus={handleFocus}
                          // />
                          <input
  tabIndex={
    (user?.type == "1" || user?.type == "2")
      ? inx * (type === "purchase" ? 4 : 3) + 4
      : undefined
  }
  type="text"
  value={
    type === "purchase"
      ? editableSubtotals[orderFood.id] !== undefined
        ? editableSubtotals[orderFood.id]
        : (orderFood.purchase_price * orderFood.qty).toFixed(2)
      : (subtotalPrice || 0).toFixed(2)
  }
  className="w-full text-right bg-gray-100 rounded-md px-2 py-1"
  onChange={(e) => {
    const inputValue = e.target.value;
    // Allow decimal input
    if (inputValue === "" || inputValue.match(/^\d*\.?\d*$/)) {
      if (type === "purchase") {
        const newSubtotal = inputValue === "" ? 0 : Number.parseFloat(inputValue) || 0;
        const newUnitPrice = orderFood.qty > 0 ? newSubtotal / orderFood.qty : 0;

        setEditableSubtotals((prev) => ({
          ...prev,
          [orderFood.id]: inputValue, // Store the actual input value
        }));

        // Update unit price in orderList
        const updatedOrderList = [...orderList];
        updatedOrderList[inx].purchase_price = newUnitPrice;
        setOrderList(updatedOrderList);
      }
    }
  }}
  onKeyDown={(e) => {
    if (
      (user?.type == "1" || user?.type == "2") &&
      (e.key === "Enter" || e.key === "ArrowRight")
    ) {
      if (type === "purchase") {
        document
          .querySelector(`[tabindex="${inx * 4 + 5}"]`)
          ?.focus(); // Go to MRP
      } else {
        document
          .querySelector('[tabindex="1"]')
          ?.focus(); // Go back to search for billing
      }
    }
  }}
  onFocus={handleFocus}
/>
                        ) : type == "purchase" && user.type == 8 ? (
                          orderFood?.product129Price &&
                          orderFood?.product129Qty ? (
                            (
                              orderFood.product129Price *
                              orderFood?.product129Qty
                            ).toFixed(2)
                          ) : orderFood?.product129Price ? (
                            (
                              orderFood.product129Price * (orderFood.qty || 1)
                            ).toFixed(2)
                          ) : (
                            "0.00"
                          )
                        ) : type == "billing" && user.type == 8 ? (
                          orderFood?.product129Price &&
                          orderFood?.product129Qty ? (
                            (
                              orderFood.product129Price *
                              orderFood?.product129Qty
                            ).toFixed(2)
                          ) : orderFood?.product129Price ? (
                            (
                              orderFood.product129Price * (orderFood.qty || 1)
                            ).toFixed(2)
                          ) : (
                            "0.00"
                          )
                        ) : (
                          (subtotalPrice || 0).toFixed(2)
                        )}
                      </div>
                      {/*MRP ----- Add retails_price input field here - exactly where your red circle points */}
                      {(user?.type == "1" || user?.type == "2") && type == "purchase" && (
                        <div className="w-[15%] px-2 text-right font-medium">
                          {/* <span className="text-xs text-gray-600 font-medium">
                                MRP:
                              </span> */}
                          <input
                            tabIndex={
                              (user?.type == "1" || user?.type == "2") ? inx * 4 + 5 : undefined
                            }
                            type="number"
                            step="0.01"
                            value={orderFood?.retails_price || ""}
                            onChange={(e) => {
                              const updatedOrderList = [...orderList];
                              updatedOrderList[inx].retails_price =
                                parseFloat(e.target.value) || 0;
                              setOrderList(updatedOrderList);
                            }}
                            className="w-full text-right bg-gray-100 rounded-md px-2 py-1"
                            placeholder="0.00"
                            onKeyDown={(e) => {
                              if (
                                (user?.type == "1" || user?.type == "2") &&
                                (e.key === "Enter" || e.key === "ArrowRight")
                              ) {
                                document
                                  .querySelector('[tabindex="1"]')
                                  ?.focus(); // Back to search
                              }
                            }}
                            onFocus={handleFocus}
                          />
                        </div>
                      )}

                      {/* Delete Button - positioned correctly on the right */}
                      <div className="w-[10%] px-2 flex justify-end">
                        <p
                          className="w-[23px] bg-[#FF0303] rounded-[5px] p-1 h-6 cursor-pointer"
                          onClick={() => {
                            handleDelete(inx);
                          }}
                        >
                          <MdClose className="text-[#FFFFFF]"></MdClose>
                        </p>
                      </div>
                    </div>
                  );
                })}
            </div>
            {type === "purchase" && warehouseList.length > 1 && (
              <div className="mt-[50px] flex gap-2">
                <div className="w-full relative">
                  <select
                    name="wharehouse"
                    onChange={handleChangeWarehouse}
                    className="select w-full text-[#102048] font-normal placeholder:text-[#91919F] bg-transparent outline-none pl-[15px]  text-sm rounded-[10px] border border-[#C1CFEF] focus:outline-none"
                  >
                    <option disabled=""> Select Warehouse</option>
                    {warehouseList.map((item, index) => (
                      <option key={index} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                  <span className="bg-white absolute left-2 font-semibold px-1 text-xs top-0 text-[#102048] translate-y-[-50%]">
                    Wharehouse
                  </span>
                </div>
              </div>
            )}
            {(type === "booking" ||
              type === "billing" ||
              type === "purchase" ||
              type === "wholesale") && (
              <div className="mt-[50px] flex gap-2">
                <div className="w-full relative">
                  <select
                    name="discount_type"
                    onChange={handleChangeDiscountType}
                    className="select w-full text-[#102048] font-normal placeholder:text-[#91919F] bg-transparent outline-none pl-[15px]  text-sm rounded-[10px] border border-[#C1CFEF] focus:outline-none"
                  >
                    <option disabled=""> Select Discount Type</option>
                    {discountType.map((item, index) => (
                      <option key={index} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  type="text"
                  className={`w-full text-[#102048] font-normal placeholder:text-[#91919F] bg-transparent outline-none pl-[15px]  text-sm rounded-[10px] border border-[#C1CFEF] focus:outline-none`}
                  placeholder="Discount"
                  value={moreDiscount}
                  onChange={(e) => handleChangeDiscount(e.target.value)}
                  name={"discount"}
                />
              </div>
            )}
            <div className="flex justify-between items-start mt-10 ">
              <div className="relative border-[#C1CFEF] py-2.5 border w-full flex-1 rounded-xl">
                <input
                  type="text"
                  name="remarks"
                  placeholder="Enter remarks"
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  className="px-2 w-full text-sm focus:ring-0 focus:outline-none"
                />
                <span className="bg-white absolute left-2 font-semibold px-1 text-xs top-0 text-[#102048] translate-y-[-50%]">
                  Remarks
                </span>
              </div>
            </div>
            <div className="flex justify-between items-start mt-10 ">
              <div className="relative border-[#C1CFEF] py-2.5 border w-full flex-1 rounded-xl">
                <div className="flex space-x-4 pl-5">
                  <label className="flex items-center space-x-1 cursor-pointer">
                    <input
                      type="radio"
                      name="orderType"
                      value="shop"
                      checked={orderType}
                      onChange={() => setOrderType(true)}
                      className="hidden"
                    />
                    <div
                      className={`w-3 h-3 rounded-full border-2 ${
                        orderType
                          ? "bg-blue-500 border-blue-500"
                          : "border-gray-400"
                      }`}
                    />
                    <span>Shop</span>
                  </label>

                  <label className="flex items-center space-x-1 cursor-pointer">
                    <input
                      type="radio"
                      name="orderType"
                      value="online"
                      checked={!orderType}
                      onChange={() => setOrderType(false)}
                      className="hidden"
                    />
                    <div
                      className={`w-3 h-3 rounded-full border-2 ${
                        !orderType
                          ? "bg-blue-500 border-blue-500"
                          : "border-gray-400"
                      }`}
                    />
                    <span>Online</span>
                  </label>
                </div>
                <span className="bg-white absolute left-2 font-semibold px-1 text-xs top-0 text-[#102048] translate-y-[-50%]">
                  Order Type
                </span>
              </div>
            </div>
            <div className="flex justify-between items-start mt-10 ">
              <div className="relative border-[#C1CFEF] py-2.5 border w-full flex-1 rounded-xl">
                <DatePicker
                  selected={transactionDate}
                  onChange={(date) => setTransactionDate(date)}
                  dateFormat="dd/MM/yyyy"
                  className="w-full px-2 focus:outline-none"
                />
                <span className="bg-white absolute left-2 font-semibold px-1 text-xs top-0 text-[#102048] translate-y-[-50%]">
                  Transaction Date
                </span>
                {/* <span className={`${startDate && startDate.toLocaleDateString() === "DD / MM / YYYY" ? "text-[#91919F]" : "text-[#232324]"} absolute left-[6px] px-1  text-sm lg:text-base bg-white`}>
              {startDate && startDate.toLocaleDateString()}
            </span> */}
              </div>
            </div>
            {/* {user.type == 4 && <><div className="flex justify-between items-start mt-10 ">
              {console.log(restaurantTables)}
                <SelectBox2
                  name="table_id"
                  options={restaurantTables}
                  value={selectedTable}
                  onChange={(selected) => setSelectedTable(selected?.value)} // selected is in this format { value: 1, label: "Table 1" }
                  isSearchable={true}
                  placeholder="Select Table"
                  className="px-[0] select w-full rounded-2xl mb-[15px] bg-white"
                  label="Restaurant Table"
                />
            </div></>} */}
            {user?.type == 4 && (
              <div className="flex justify-between items-start mt-10 table">
                <TablePopupSelector
                  tables={restaurantTables?.map((table) => ({
                    value: table.id,
                    label: table.table_name,
                  }))}
                  onSelect={(selectedTable) =>
                    setSelectedTable(selectedTable?.value)
                  }
                />
              </div>
            )}
            <div className="flex justify-between items-start mt-10 border-b border-dashed border-[#7F8098]">
              <div>
                <h4 className="text-[#000232] font-nunito font-bold text-lg mb-[15px]">
                  Subtotal
                </h4>
                <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                  Vat ({(type === "purchase" ? 0 : vat) + "%"})
                </p>
                <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                  Tax ({(type === "purchase" ? 0 : tax) + "%"})
                </p>
                {(type === "booking" ||
                  type === "billing" ||
                  type === "wholesale") && (
                  <h4 className="text-[#000232] font-nunito font-bold text-lg pt-[10px] mb-[15px]">
                    Delivery Fee
                  </h4>
                )}
                {/* <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                  Discount ({moreDiscount + (selectedDiscountType === 'Percentage' ? '%' : (invoiceSetting?.currency_info?.code || 'BDT'))})
                </p> */}
              </div>
              <div className="text-right">
                <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                  {formatPrice(subTotalNew - exchangeSubtotal) < 0
                    ? formatPrice(subTotalNew - exchangeSubtotal) * -1
                    : formatPrice(subTotalNew - exchangeSubtotal)}{" "}
                  <span className="text-[13px]">
                    {" "}
                    {selectedFood?.currency_code
                      ? selectedFood?.currency_code
                      : invoiceSetting?.currency_info?.code
                      ? invoiceSetting?.currency_info?.code
                      : "BDT"}
                  </span>
                </p>
                <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                  {/* {formatPrice(
                    vat && vat > 0 ? (vat / 100) * Number(subTotalNew) : 0
                  )}{" "} */}
                  {type === "purchase"
                    ? 0
                    : formatPrice(
                        vat && vat > 0 ? (vat / 100) * Number(subTotalNew) : 0
                      )}

                  <span className="text-[13px]">
                    {" "}
                    {selectedFood?.currency_code
                      ? selectedFood?.currency_code
                      : invoiceSetting?.currency_info?.code
                      ? invoiceSetting?.currency_info?.code
                      : "BDT"}
                  </span>
                </p>
                <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                  {/* {formatPrice(
                    tax && tax > 0 ? (tax / 100) * Number(subTotalNew) : 0
                  )}{" "} */}
                  {type === "purchase"
                    ? 0
                    : formatPrice(
                        tax && tax > 0 ? (tax / 100) * Number(subTotalNew) : 0
                      )}
                  <span className="text-[13px]">
                    {" "}
                    {selectedFood?.currency_code
                      ? selectedFood?.currency_code
                      : invoiceSetting?.currency_info?.code
                      ? invoiceSetting?.currency_info?.code
                      : "BDT"}
                  </span>
                </p>
                {(type === "booking" ||
                  type === "billing" ||
                  type === "wholesale") && (
                  <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                    {(deliveryFormData?.deliveryName).toLowerCase() !=
                    "hand-to-hand" ? (
                      <input
                        type="text"
                        // disabled={ (deliveryFormData?.deliveryName).toLowerCase()=='hand-to-hand' ? true : false }
                        className={`w-[80px] text-right text-[#102048] font-semibold placeholder:text-[#91919F] bg-transparent outline-none text-sm rounded-[5px] border border-[#C1CFEF] focus:outline-none p-2`}
                        placeholder="0.00"
                        value={deliveryAmount}
                        style={inputStyle}
                        onChange={(e) =>
                          handleChangeDeliveryAmount(e.target.value)
                        }
                        name={"delivery_fee"}
                      />
                    ) : (
                      <span>{deliveryAmount}</span>
                    )}
                    <span className="text-[13px]">
                      {" "}
                      {selectedFood?.currency_code
                        ? selectedFood?.currency_code
                        : invoiceSetting?.currency_info?.code
                        ? invoiceSetting?.currency_info?.code
                        : "BDT"}
                    </span>
                  </p>
                )}
                {/* <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                  {totalMoreDiscount} <span className="text-[13px]"> {invoiceSetting?.currency_info?.code ? invoiceSetting?.currency_info?.code : 'BDT'}</span>
                </p> */}
              </div>
            </div>

            <div className="flex justify-between items-center border-b border-dashed border-[#7F8098]">
              <div>
                <h4 className="text-[#000232] font-nunito font-bold text-lg mb-[15px]">
                  Grand Total
                </h4>
                {(type === "booking" ||
                  type === "billing" ||
                  type == "purchase" ||
                  type == "wholesale") && (
                  <h4 className="text-[#000232] font-nunito font-bold text-lg mb-[15px]">
                    Paid Amount
                  </h4>
                )}
              </div>
              <div>
                <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px] text-right">
                  {grandTotalAfterDiscount - exchangeSubtotal < 0
                    ? (grandTotalAfterDiscount - exchangeSubtotal) * -1
                    : grandTotalAfterDiscount - exchangeSubtotal}{" "}
                  <span className="text-[13px]">
                    {selectedFood?.currency_code
                      ? selectedFood?.currency_code
                      : invoiceSetting?.currency_info?.code
                      ? invoiceSetting?.currency_info?.code
                      : "BDT"}
                  </span>
                </p>

                {(type == "wholesale" ||
                  type === "booking" ||
                  type === "billing" ||
                  type === "purchase") && (
                  <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px] text-right">
                    <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                      {Number.parseFloat(paidAmount).toFixed(2)}{" "}
                      <span className="text-[13px]">
                        {selectedFood?.currency_code
                          ? selectedFood?.currency_code
                          : invoiceSetting?.currency_info?.code
                          ? invoiceSetting?.currency_info?.code
                          : "BDT"}
                      </span>
                    </p>
                    {/* <span className="text-[13px]">
                      {invoiceSetting?.currency_info?.code
                        ? invoiceSetting?.currency_info?.code
                        : "BDT"}
                    </span> */}
                  </p>
                )}

                {type == "wholesale1" && (
                  <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px] text-right">
                    <input
                      type="text"
                      className={`w-[80px] text-right text-[#102048] font-semibold placeholder:text-[#91919F] bg-transparent outline-none text-sm rounded-[5px] border border-[#C1CFEF] focus:outline-none p-2`}
                      placeholder="0.00"
                      value={
                        paidAmount
                          ? paidAmount
                          : Number(grandTotalAfterDiscount) - due
                      }
                      style={inputStyle}
                      onChange={(e) => handleChangePaidAmount(e.target.value)}
                      name={"paid_amount"}
                    />
                    <span className="text-[13px]">
                      {selectedFood?.currency_code
                        ? selectedFood?.currency_code
                        : invoiceSetting?.currency_info?.code
                        ? invoiceSetting?.currency_info?.code
                        : "BDT"}
                    </span>
                  </p>
                )}
              </div>
            </div>

            {(type === "booking" ||
              type === "billing" ||
              type === "wholesale") && (
              <div className="flex justify-between items-center">
                <div>
                  {parseInt(user.type) === 4 ? (
                    <h4 className="text-[#000232] font-nunito font-bold text-lg mb-[15px]">
                      {" "}
                      Change Amount
                    </h4>
                  ) : (
                    <h4 className="text-[#000232] font-nunito font-bold text-lg mb-[15px]">
                      {" "}
                      Due Amount
                    </h4>
                  )}
                </div>
                <div>
                  {parseInt(user.type) === 4 ? (
                    <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                      {Number.parseFloat(cashChange).toFixed(2) < 0
                        ? Number.parseFloat(cashChange).toFixed(2) * -1
                        : Number.parseFloat(cashChange).toFixed(2)}{" "}
                      <span className="text-[13px]">
                        {invoiceSetting?.currency_info?.code
                          ? invoiceSetting?.currency_info?.code
                          : "BDT"}
                      </span>
                    </p>
                  ) : (
                    <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                      {Number.parseFloat(due).toFixed(2) < 0
                        ? Number.parseFloat(due).toFixed(2) * -1
                        : Number.parseFloat(due).toFixed(2)}{" "}
                      <span className="text-[13px]">
                        {invoiceSetting?.currency_info?.code
                          ? invoiceSetting?.currency_info?.code
                          : "BDT"}
                      </span>
                    </p>
                  )}
                </div>
              </div>
            )}
            {type == "purchase" && (
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="text-[#000232] font-nunito font-bold text-lg mb-[15px]">
                    {" "}
                    Due Amount
                  </h4>
                </div>
                <div>
                  <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                    {Number.parseFloat(due).toFixed(2)}{" "}
                    <span className="text-[13px]">
                      {selectedFood?.currency_code
                        ? selectedFood?.currency_code
                        : invoiceSetting?.currency_info?.code
                        ? invoiceSetting?.currency_info?.code
                        : "BDT"}
                    </span>
                  </p>
                </div>
              </div>
            )}

            <div className="">
              {(type === "billing" ||
                type === "booking" ||
                type === "wholesale") && (
                <div
                  className="flex items-center justify-center pt-5 gap-3 px-3"
                  onClick={() => setMethodIndex(0)}
                >
                  <ItemSelectBox2
                    name="delivery_id"
                    options={deliveryList}
                    value={deliveryFormData.deliveryId}
                    onChange={handleChangeSelect.bind(this, "delivery_id")}
                    label={"Delivery Method"}
                    placeholder={deliveryFormData.deliveryName}
                    style={{ maxHeight: "300px", overflowY: "scroll" }}
                  />
                </div>
              )}

              {deliveryFormData?.deliveryName?.toLowerCase() === "pathao" && (
                <div
                  className="flex items-center justify-center py-2 gap-3 px-3 "
                  onClick={() => setMethodIndex(0)}
                >
                  <ItemSelectBox2
                    name="store_id"
                    options={pathaoStores}
                    value={pathaoStore?.store_id}
                    onChange={handlePathaoStoreChangeSelect.bind(
                      this,
                      "store_id"
                    )}
                    label={"Pathao Store"}
                    placeholder={pathaoStore?.store_name}
                    style={{ maxHeight: "300px", overflowY: "scroll" }}
                  />
                </div>
              )}

              {deliveryFormData?.deliveryName?.toLowerCase() === "pathao" && (
                <div
                  className="flex items-center justify-center py-2 gap-3 px-3 "
                  onClick={() => setMethodIndex(0)}
                >
                  <ItemSelectBox2
                    name="city_id"
                    options={pathaoCities}
                    value={pathaoCity?.city_id}
                    onChange={handlePathaoCityChangeSelect.bind(
                      this,
                      "city_id"
                    )}
                    label={"Pathao City"}
                    placeholder={pathaoCity?.city_name}
                    style={{ maxHeight: "300px", overflowY: "scroll" }}
                  />
                </div>
              )}

              {deliveryFormData?.deliveryName?.toLowerCase() === "pathao" &&
                pathaoCity.city_id !== "" && (
                  <div
                    className="flex items-center justify-center py-2 gap-3 px-3 "
                    onClick={() => setMethodIndex(0)}
                  >
                    <ItemSelectBox2
                      name="zone_id"
                      options={pathaoZones}
                      value={pathaoZone?.zone_id}
                      onChange={handlePathaoZoneChangeSelect.bind(
                        this,
                        "zone_id"
                      )}
                      label={"Pathao Zone"}
                      placeholder={pathaoZone?.zone_name}
                      style={{ maxHeight: "300px", overflowY: "scroll" }}
                    />
                  </div>
                )}

              {(type === "booking" ||
                type === "billing" ||
                type == "purchase" ||
                type == "wholesale") && (
                <div className="flex justify-center items-center pt-3">
                  <div className="grid grid-cols-3 gap-y-5 w-full">
                    {paymentList.map((items, index) => (
                      <label
                        htmlFor="my_modal_payment"
                        onClick={() => handleClicks(items)}
                        className={`${
                          items.icon_image
                            ? "bg-white " // Set background to white if icon_image exists
                            : money === items?.type_name && orderList.length > 0
                            ? "bg-gradient-to-r from-green-500 to-green-700 text-white"
                            : "bg-blue-100 text-blue-700"
                        } cursor-pointer w-[80%] h-[120px] flex justify-center mx-auto items-center rounded-lg shadow-md transition-transform transform hover:scale-105 overflow-hidden`}
                      >
                        <div
                          className={`flex flex-col justify-center w-full items-center p-0`}
                        >
                          {items.icon_image ? (
                            // Render the image if `items.icon_image` exists
                            <img
                              src={items.icon_image}
                              alt="Icon"
                              width="100%"
                              height="120px"
                              className={`object-cover rounded-lg`}
                            />
                          ) : (
                            // Render the original structure if `items.icon_image` does not exist
                            <>
                              <h2
                                className={`font-bold text-4xl text-gray-800`}
                              >
                                {items.icon_letter}
                              </h2>
                              <p className="text-sm text-center font-nunito font-bold w-[90%] text-gray-600">
                                {items.type_name === "cash"
                                  ? "Cash"
                                  : items.type_name}
                              </p>
                            </>
                          )}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Code for showing the payment method dropdown for exchange product for purchase */}

              {/* {(Object.keys(isExchangeMap).length > 0 &&
  (type === "booking" || type === "billing" || type === "purchase" || type === "wholesale")) && (
  <div className="flex justify-center items-center w-full mt-5">
    <select
      className="w-[80%] p-3 border rounded-lg shadow-md bg-white text-gray-700"
      value={selectedPaymentAccountListForExchange?.type_name || defaultPayment?.type_name}
      onChange={(e) => {
        const selectedPayment = paymentList.find(item => item.type_name === e.target.value);
        setSelectedPaymentAccountListForExchange(selectedPayment || defaultPayment);
      }}
    >
      {paymentList.map((items, index) => (
        <option key={index} value={items.type_name}>
          {items.type_name === "cash" ? "Cash" : items.type_name}
        </option>
      ))}
    </select>
  </div>
)} */}

              {Object.keys(isExchangeMap).length > 0 &&
                (type === "booking" ||
                  type === "billing" ||
                  type === "purchase" ||
                  type === "wholesale") && (
                  <div className="w-full my-3 flex flex-col items-center">
                    <label className="text-gray-700 font-nunito font-bold text-sm mb-1 w-[80%] text-left">
                      Select Payment Method for Purchase
                    </label>
                    <select
                      className="w-[80%] p-3 border border-gray-300 rounded-lg shadow-md bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={
                        selectedPaymentAccountListForExchange?.type_name ||
                        defaultPayment?.type_name
                      }
                      onChange={(e) => {
                        const selectedPayment = paymentList.find(
                          (item) => item.type_name === e.target.value
                        );
                        setSelectedPaymentAccountListForExchange(
                          selectedPayment || defaultPayment
                        );
                      }}
                    >
                      {paymentList.map((items, index) => (
                        <option key={index} value={items.type_name}>
                          {items.type_name.toLowerCase() == "cash"
                            ? "Cash"
                            : items.type_name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

              {/* {(Object.keys(isExchangeMap).length > 0 &&
  (type === "booking" || type === "billing" || type === "purchase" || type === "wholesale")) && (
  <div className="w-full mt-5 flex flex-col items-center">


    <ItemSelectBox2
      className="w-[80%]"
      label="Payment Method for Purchase"
      placeholder="Select Payment Method"
      name="paymentMethod"
      options={paymentList.map(item => ({
        id: item.type_name,
        type_name: item.type_name === "cash" ? "Cash" : item.type_name
      }))}
      value={selectedPaymentAccountListForExchange?.type_name || defaultPayment?.type_name}
      onChange={(selectedOption) => {
        const selectedPayment = paymentList.find(item => item.type_name === selectedOption.value);
        setSelectedPaymentAccountListForExchange(selectedPayment || defaultPayment);
      }}
    />
  </div>
)} */}

              {warningMessage && (
                <div className="warning-message">something wrong!</div>
              )}
              {flashMessage && (
                <div
                  className={`font-bold text-2xl text-center font-nunito mb-3 ${getFlashMessageStyle(
                    flashMessage.type
                  )}`}
                >
                  {flashMessage.text}
                </div>
              )}

              {warrantyModal ? (
                <Modal
                  state={state}
                  isOpen={warrantyModal}
                  setOpen={setWarrantyModal}
                  filteredProducts={filteredProducts}
                  setWarningMessage={setWarningMessage}
                  selectedProductWarrantyList={selectedProductWarrantyList}
                  setSelectedProductWarrantyList={
                    setSelectedProductWarrantyList
                  }
                  selectedItem={selectedItem}
                  setSelectedItem={setSelectedItem}
                  orderList={orderList}
                  title="Warranty Info"
                  formId="my_modal_warranty"
                  loadingCallback={loadingCallback}
                  navigate={navigate}
                  type="warranty"
                />
              ) : null}

              {productVariation && selectedItem.qty >= 1 ? (
                <Modal
                  state={state}
                  isOpen={productVariation}
                  setOpen={setProductVariation}
                  // variationData={variationData}
                  // seteVariationData={seteVariationData}
                  selectedItem={selectedItem}
                  setSelectedItem={setSelectedItem}
                  orderList={orderList}
                  setOrderList={setOrderList}
                  title={selectedItem.name}
                  formId="my_modal_productVariation"
                  loadingCallback={loadingCallback}
                  navigate={navigate}
                  type="productVariation"
                  billType={type}
                />
              ) : null}

              {productVariantListModal ? (
                <Modal
                  isOpen={productVariantListModal}
                  setOpen={setProductVariantListModal}
                  productVariants={productVariants}
                  orderList={orderList}
                  setOrderList={setOrderList}
                  title={selectedItem.name}
                  formId={"product_variant_modal"}
                  type="product_variant"
                  billType={type}
                  productVariantIndex={productVariantIndex}
                />
              ) : null}

              {showPaymentModal ? (
                <Modal
                  isOpen={showPaymentModal}
                  setOpen={setShowPaymentModal}
                  getData={paymentData}
                  listData={paymentList}
                  formData={formData}
                  setFormData={setFormData}
                  paymentAccountList={paymentAccountList}
                  setData={setPaymentData}
                  filteredAccountList={filteredAccountList}
                  setPaidAmount={setPaidAmount}
                  setFilteredAccountList={setFilteredAccountList}
                  setSelectedAccountList={setSelectedPaymentAccountList}
                  setWarningMessage={setWarningMessage}
                  grandTotalAfterDiscount={grandTotalAfterDiscount}
                  title="Payment Info"
                  formId="my_modal_payment"
                  loadingCallback={loadingCallback}
                  navigate={navigate}
                  is129TotalPrice={is129TotalPrice}
                  type="payment"
                  cashChange={cashChange}
                  setCashChange={setCashChange}
                />
              ) : null}

              {/* Modal Wholesaler  */}
              {showModalWholeSaler ? (
                <Modal
                  isOpen={showModalWholeSaler}
                  setOpen={setShowModalWholeSaler}
                  setData={setWholeSaler}
                  setWarningMessage={setWarningMessage}
                  title="Wholesaler Info"
                  formId="my_modal_wholesaler"
                  loadingCallback={loadingCallback}
                  navigate={navigate}
                  type="wholesaler"
                  filteredWholeSaler={filteredWholeSaler}
                  setFilteredWholeSaler={updateFilteredWholeSaler}
                />
              ) : null}
              {/* Modal One  */}
              {showModal ? (
                <Modal
                  notify={notify}
                  isOpen={showModal}
                  setOpen={setShowModal}
                  setData={setCustomer}
                  setWarningMessage={setWarningMessage}
                  title="Customer Info"
                  formId="my_modal_2"
                  loadingCallback={loadingCallback}
                  navigate={navigate}
                  type="customer"
                  filteredCustomers={filteredCustomers}
                  setFilteredCustomers={updateFilteredCustomer}
                />
              ) : null}
              {/* Modal Two  */}
              {showModalSeller ? (
                <Modal
                  isOpen={showModalSeller}
                  setOpen={setShowModalSeller}
                  setData={setSeller}
                  setWarningMessage={setWarningMessage}
                  title="Seller Info"
                  formId="my_modal_seller"
                  loadingCallback={loadingCallback}
                  navigate={navigate}
                  type="seller"
                  filteredSeller={filteredSeller}
                  setFilteredSeller={setFilteredSeller}
                />
              ) : null}
              {showModalVendor ? (
                <Modal
                  isOpen={showModalVendor}
                  setOpen={setShowModalVendor}
                  setData={setVendor}
                  setWarningMessage={setWarningMessage}
                  title="Vendor Info"
                  formId="my_modal_vendor"
                  loadingCallback={loadingCallback}
                  navigate={navigate}
                  type="vendor"
                />
              ) : null}
              {showQuickProductAddForm ? (
                <Modal
                  isOpen={showQuickProductAddForm}
                  setOpen={setShowQuickProductAddForm}
                  setData={setVendor}
                  setWarningMessage={setWarningMessage}
                  title="Quick Entry"
                  formId="my_modal_product"
                  loadingCallback={loadingCallback}
                  navigate={navigate}
                  type="product"
                  saleType={type}
                  updateBrandList={updateBrandList}
                  getTopSaleProductlist={getTopSaleProductlist}
                />
              ) : null}

              {type === "wholesale" &&
              orderList &&
              orderList.length > 0 &&
              money != "" ? (
                <label
                  htmlFor="my_modal_wholesaler"
                  onClick={handleOpenWholesaler}
                  className={`mt-[22px] border-[#034AFF] border-[1px]  ${
                    wholeSaler
                      ? "bg-[#034AFF] text-white"
                      : "bg-white text-[#034AFF]"
                  } p-[6px] w-full font-nunito font-semibold text-lg text-center cursor-pointer rounded-[5px] capitalize`}
                >
                  Add Wholesaler
                </label>
              ) : null}
              {console.log("money....... ", money)}
              {(type === "booking" || type === "billing") &&
              orderList &&
              orderList.length > 0 &&
              money != "" ? (
                <label
                  htmlFor="my_modal_2"
                  onClick={handleOpen}
                  className={`mt-[22px] border-[#034AFF] border-[1px]  ${
                    customer
                      ? "bg-[#034AFF] text-white"
                      : "bg-white text-[#034AFF]"
                  } p-[6px] w-full font-nunito font-semibold text-lg text-center cursor-pointer rounded-[5px] capitalize`}
                >
                  {customer
                    ? `Added Customer is: ${customer?.name}`
                    : "Add Customer"}
                </label>
              ) : null}
              {showSeller &&
              (type === "booking" || type === "billing") &&
              orderList &&
              orderList.length > 0 &&
              money != "" ? (
                <label
                  htmlFor="my_modal_seller"
                  onClick={handleOpenSeller}
                  className={`mt-[22px] border-[#034AFF] border-[1px]  ${
                    seller
                      ? "bg-[#034AFF] text-white"
                      : "bg-white text-[#034AFF]"
                  } p-[6px] w-full font-nunito font-semibold text-lg text-center cursor-pointer rounded-[5px] capitalize`}
                >
                  Add Seller
                </label>
              ) : null}
              {type === "purchase" &&
              orderList &&
              orderList.length > 0 &&
              money != "" ? (
                <label
                  htmlFor="my_modal_vendor"
                  onClick={handleOpenVendor}
                  className={`mt-[22px] border-[#034AFF] border-[1px] ${
                    vendor
                      ? "bg-[#034AFF] text-white"
                      : "bg-white text-[#034AFF]"
                  } p-[6px] w-full font-nunito font-semibold text-lg text-center cursor-pointer rounded-[5px] capitalize`}
                >
                  {`${
                    vendor ? "Added vendor is: " + vendor.name : "Add Vendor"
                  }`}
                </label>
              ) : null}
              {Object.keys(isExchangeMap).length > 0 &&
              orderList &&
              orderList.length > 0 &&
              money != "" ? (
                <label
                  htmlFor="my_modal_vendor"
                  onClick={handleOpenVendor}
                  className={`mt-[22px] border-[#034AFF] border-[1px] ${
                    vendor
                      ? "bg-[#034AFF] text-white"
                      : "bg-white text-[#034AFF]"
                  } p-[6px] w-full font-nunito font-semibold text-lg text-center cursor-pointer rounded-[5px] capitalize`}
                >
                  Add Vendor
                </label>
              ) : null}
              {(type === "billing" ||
                vendor ||
                customer ||
                (type === "booking" && (vendor || customer)) ||
                (type === "wholesale" && wholeSaler)) &&
              orderList &&
              orderList.length > 0 &&
              money !== "" ? (
                <FormPayment
                  formId="PaymentForm"
                  status={status}
                  deliveryAccountList={deliveryAccountList}
                  setStatus={setStatus}
                  subtotal={subTotalNew}
                  deliveryFormData={deliveryFormData}
                  setDeliveryFormData={setDeliveryFormData}
                  invoice={invoice}
                  vats={formatPrice(
                    vat && vat > 0 ? (vat / 100) * Number(subTotalNew) : 0
                  )}
                  type={type}
                  taxes={formatPrice(
                    tax && tax > 0 ? (tax / 100) * Number(subTotalNew) : 0
                  )}
                  due={due}
                  customer={customer}
                  seller={seller}
                  wholeSaler={wholeSaler}
                  vendor={vendor}
                  grandTotal={grandTotalAfterDiscount}
                  currentUser={currentUser ? currentUser : null}
                  product={orderList ? orderList : null}
                  discount={totalMoreDiscount}
                  onOrderSubmit={handleSubmitOrder}
                  setInvoice={setInvoice}
                  setWarningMessage={setWarningMessage}
                  selectedValue={selectedValue}
                  handleSelectChange={handleSelectChange}
                  setIsSave={setSaveNoRedirect}
                  loader={loader}
                  setLoader={setLoader}
                />
              ) : null}
            </div>
          </div>

          <div className="absolute top-0 right-0 pr-[18px] pt-[18px] pb-[12px]">
            <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
              {grandTotalAfterDiscount < 0
                ? grandTotalAfterDiscount * -1
                : grandTotalAfterDiscount}{" "}
              <span className="text-[13px]">
                {invoiceSetting?.currency_info?.code
                  ? invoiceSetting?.currency_info?.code
                  : "BDT"}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderProduct;
