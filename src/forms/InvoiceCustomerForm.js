import classNames from "classnames";
import React, { useContext, useState, useRef, useEffect } from "react";
import axios from "axios";
import { useFlashMessage } from "../context/FlashMessageContext";
//import Select2 from "react-chosen";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { post } from "../services/apiService";
import { useNavigate } from "react-router-dom";
import FlagIcon from "./FlagIcon";
import DialCodes from "../data/dialCodes.json";
import SelectBox from "./Select";
import { FlashMessage } from "../utils/FlashMessage";
import { LiaUserPlusSolid } from "react-icons/lia";

import { ToastContainer, toast } from "react-toastify";
import { Modal } from "../utils/Modal";
import { AppContext } from "../context/context.js";
// import 'react-toastify/dist/ReactToastify.css';

const InvoiceCustomerForm = (props) => {
  const {
    inputRef,
    loadingCallback,
    filteredCustomers,
    setDeliveryFormData,
    setCustomer,
    setWarningMessage,
    setData,
    setShowModal,
    setShowNestedModal,
    notify,
    setNestedModalData,
    pageDesign,
    isOpen,
  } = props;



    const {
      state,
      updateFilteredCustomer,

    } = useContext(AppContext);
  const { customerList } = state;
  const [country, setCountry] = useState("");
  const [districtList, setDistrictList] = useState([]);
  const [district, setDistrict] = useState("");
  const [cityList, setCityList] = useState([]);
   const [isModalOpen, setIsModalOpen] = useState(false);
  const {
    getFlashMessageStyle,
    setSuccessFlashMessage,
    flashMessage,
    setErrorFlashMessage,
  } = useFlashMessage(); // Retrieve the dispatch function from your state management library
  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [customerOptions, setCustomerOptions] = useState([]);
  const [showNewCustomerForm, setShowNewCustomerForm] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [isValid, setIsValid] = useState(true);
  const navigate = useNavigate();
  const page = 1;
  const perPage = 20;
  const token = localStorage.getItem("token");

  // const notify = (type, msg) =>{
  //   if(type=='success'){
  //     toast.success(msg, {
  //       position: "top-right",
  //       autoClose: 3000,
  //       hideProgressBar: false,
  //       closeOnClick: true,
  //       pauseOnHover: true,
  //       draggable: true,
  //       progress: undefined,
  //       theme: "light",
  //       // transition: Bounce,
  //     });
  //   }
  //   if(type=='error'){
  //     toast.error(msg, {
  //       position: "top-right",
  //       autoClose: 1500,
  //       hideProgressBar: false,
  //       closeOnClick: true,
  //       pauseOnHover: true,
  //       draggable: true,
  //       progress: undefined,
  //       theme: "light",
  //       // transition: Bounce,
  //     });
  //   }
  // }

  const getCustomerListData = async (searchKeyword = "") => {
    loadingCallback(true);
    const page1 = 1;
    if (customerList?.length === 0 && searchKeyword === "") {
      const options = [];
      axios
        .get(`${process.env.REACT_APP_API_URL}customer`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        })
        .then((response) => {
          loadingCallback(false);
          if (response.status === 200) {
            const customers = response?.data?.data?.data
              ? response.data.data.data
              : response.data.data;
            // Append other options if there are customers
            if (customers.length > 0) {
              const customerOptions = customers.map((customer) => ({
                id: customer.id,
                name: customer.name,
                email: customer.email,
                country_code: customer.country_code,
                mobile_number: customer.mobile_number,
                address: customer.address,
                country: customer.country,
                district: customer.district,
                city: customer.city,
                zipcode: customer.zipcode,
                is_member: customer.is_member,
                nid: customer.nid,
              }));
              options.push(...customerOptions);
            }
          } else {
            console.log("Data Not Found!");
          }
          updateFilteredCustomer(options);
        })
        .catch((error) => {
          loadingCallback(false);
          console.log(error);
          if (error?.response?.status === 401) {
            localStorage.clear();
            localStorage.setItem("token", false);
            // Clear session and local storage
            localStorage.setItem("isPinVerify", false);

            navigate("/login");
          }
        });
    } else {
      //setFilteredCustomers([]);
      axios
        .post(
          `${process.env.REACT_APP_API_URL}search-customer?page=${page1}&limit=${perPage}`,
          { keyword: searchKeyword },
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        )
        .then((response) => {
          loadingCallback(false);
          const options = [];
          if (response.status === 200) {
            //setFilteredCustomers(response.data.data.data);
            const customers = response?.data?.data?.data
              ? response.data.data.data
              : response.data.data;

            // Append other options if there are customers
            if (customers.length > 0) {
              const customerOptions = customers.map((customer) => ({
                id: customer.id,
                name: customer.name,
                email: customer.email,
                country_code: customer.country_code,
                mobile_number: customer.mobile_number,
                address: customer.address,
                country: customer.country,
                district: customer.district,
                city: customer.city,
                zipcode: customer.zipcode,
                is_member: customer.is_member,
                nid: customer.nid,
              }));
              options.push(...customerOptions);
              updateFilteredCustomer(customerOptions);
            }
          } else {
            console.log("Data Not Found!");
            const customerOptions = [];
            options.push(customerOptions);
          }
        })
        .catch((error) => {
          loadingCallback(false);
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
    getCustomerListData(searchKeyword);
  }, [searchKeyword]);
  useEffect(() => {
    if (selectedCustomer && selectedCustomer.country) {
      setCountry(selectedCustomer.country);
      getDistrictList(selectedCustomer.country);
      if (selectedCustomer && selectedCustomer.district) {
        setDistrict(selectedCustomer.district);
        getCityList(selectedCustomer.district);
      }
    } else {
      getDistrictList(country);
    }
  }, [country, selectedCustomer]);

  const getDistrictList = (country) => {
    post("get-district-by-country", { country_id: country }, token)
      .then((response) => {
        if (response.success) {
          setDistrictList(response.data);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const getCityList = (district) => {
    setDistrict(district);
    post("get-cities-by-district", { district_id: district }, token)
      .then((response) => {
        if (response.success) {
          setCityList(response.data);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const getDialCodeByCountryCode = (code) => {
    const country = DialCodes.find((item) => item.code === code);
    return country ? country.dial_code : "";
  };

  const handleValidation = (formData) => {
    const errors = {};
    let validate = true;
    // if (formData.customer_email==='') {
    //   errors.customer_email = 'Email is required.';
    //   setIsValid(false);
    //   validate=false;
    // }
    if (formData.customer_email && formData.customer_email !== "") {
      if (formData.customer_email.indexOf("@") === -1) {
        errors.customer_email = "Email is not valid.";
        setIsValid(false);
        validate = false;
      } else {
        //Email address cannot have only numbers before @
        const emailParts = formData.customer_email.split("@");
        if (emailParts[0].match(/^[0-9]+$/) !== null) {
          errors.customer_email = "Email is not valid.";
          setIsValid(false);
          validate = false;
        }
      }
    }
    if (formData.customer_name === "") {
      errors.customer_name = "Customer name is required.";
      setIsValid(false);
      validate = false;
    }

    if (formData.customer_phone === "") {
      errors.customer_phone = "Phone Number is required.";
      setIsValid(false);
      validate = false;
    }
    setFormErrors(errors);
    if (!validate) {
      // setErrorFlashMessage('Please fill all the required fields.');
      FlashMessage("Please fill all the required fields.", "error");
    }

    return validate;
  };

  const handleSubmit = async (event) => {
    console.log("Button is CLicked");
    if (event) {
      event.preventDefault(); // Prevent form submission if event is provided
    }

    const formElement = event ? event.target : document.querySelector("form");
    const formData = new FormData(formElement); // Use formElement here

    const formObject = {};

    // console.log(formObject)

    formData.forEach((value, key) => {
      formObject[key] = value;
    });
    console.log("formData........ ",formData)
    console.log("formObject........ ",formObject)
    if (!selectedCustomer) {
      formObject.customer_id = 0;
    }
    if (handleValidation(formObject)) {
      // console.log("============");
      // console.log(isValid);
      // console.log(formObject);
      // console.log(formErrors);
      //if (isValid) {
      const customerData = {
        name: formObject.customer_name ? formObject.customer_name : null,
        email: formObject.customer_email ? formObject.customer_email : null,
        country_code: formObject.country_code ? formObject.country_code : null,
        mobile_number: formObject.customer_phone
          ? formObject.customer_phone
          : null,
        address: formObject.customer_address
          ? formObject.customer_address
          : null,
        country: formObject.country_id ? Number(formObject.country_id) : null,
        district: formObject.district_id
          ? Number(formObject.district_id)
          : null,
        city: formObject.city_id ? Number(formObject.city_id) : null,
        zipcode: formObject.customer_zip
          ? Number(formObject.customer_zip)
          : null,
        is_member: formObject.is_member ? formObject.is_member : 0,
        nid: formObject.nid ? Number(formObject.nid) : null,
      };
      // console.log("============");
      // console.log(customerData);

      if (selectedCustomer) {
        customerData.id = Number(formObject?.customer_id);
        updateCustomer(customerData);
        setShowModal(false);
      } else {
        //createCustomer(customerData);
        //setCustomer(response.data);
        // setShowModal(false);
        //setSuccessFlashMessage('customer saved successfully');
        setShowNewCustomerForm(false);
      }
      // } else {
      //   console.error('Form validation failed.');
      // }
    } else {
      console.error("Form validation failed.");
    }
  };

  const createCustomer = (formData) => {
    loadingCallback(true);
    // setFlashMessage('Product saved successfully');
    // navigate('/products');
    // Use your API service functions to make API requests here
    //if(isValid){
    post("save-customer", formData, token)
      .then((response) => {
        loadingCallback(false);
        if (response.status === 200) {
          setCustomer(response.data);
          setShowModal(false);
          // setSuccessFlashMessage('customer saved successfully');
          FlashMessage("customer saved successfully", "success");
          setShowNewCustomerForm(false);
        } else {
          console.log("customer insertion failed");

          setWarningMessage(true);
          const timer = setTimeout(() => {
            setWarningMessage(false);
          }, 3000);
          return () => clearTimeout(timer);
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
    //}
  };
  const updateCustomer = (formData) => {
    loadingCallback(true);
    console.log("FORMDAATA........... ",formData)
    // Use your API service functions to make API requests here
    //if(isValid){
    post("save-customer", formData, token)
      .then((response) => {
        loadingCallback(false);
        if (response.status === 200) {
          // console.log(response.data)
          //setData(response?.data);
          setCustomer(response?.data);
          notify("success", "customer added successfully");
          setShowModal(false);
          // setSuccessFlashMessage('customer added successfully');
        } else {
          console.log("customer update failed");
          // setErrorFlashMessage('customer update failed');
          notify("error", "customer update failed");

          setWarningMessage(true);
          const timer = setTimeout(() => {
            setWarningMessage(false);
          }, 3000);
          return () => clearTimeout(timer);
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
    //}
  };

  // const handleNewCustomerFormClick = () => {
  //   // setShowNewCustomerForm(true);
  //   // setSelectedCustomer(false);
  //   setNestedModalData({
  //     title: "Add New Customer",
  //     type: "new-customer",
  //     setData: setSelectedCustomer,
  //   });
  //   setShowNestedModal(true);
  // };


  // Function to handle the modal open event
  const handleNewCustomerFormClick = () => {
    setIsModalOpen(true); // Open modal
  };

  const setOpen = (openState) => {
    setIsModalOpen(openState); // Use your local modal state control
  };

  // Function to handle modal close event
  const handleCloseModal = () => {
    setIsModalOpen(false); // Close the modal
  };


  const handleErrorInputChange = (fieldName, value) => {
    if (value !== "") {
      //formErrors[fieldName] = null;
      // unset formErrors by fieldName
      const updatedFormErrors = { ...formErrors };
      delete updatedFormErrors[fieldName];
      setFormErrors(updatedFormErrors);
    }
  };
  const handleallInputChange = (fieldName, value) => {
    if (fieldName === "country") {
      // Update the country state
      setCountry(value);
      setCityList([]);

      // Nullify the city and district values
      setSelectedCustomer((prevCustomer) => ({
        ...prevCustomer,
        country: value,
        city: null,
        district: null,
      }));
    } else if (fieldName === "district") {
      // Update the district state
      getCityList(value);

      // Update the selectedCustomer state with the modified field
      setSelectedCustomer((prevCustomer) => ({
        ...prevCustomer,
        city: null,
        [fieldName]: value,
      }));
    } else {
      // Update the selectedCustomer state with the modified field
      setSelectedCustomer((prevCustomer) => ({
        ...prevCustomer,
        [fieldName]: value,
      }));
    }
  };
  const handleInputChange = (inputValue) => {
    //if (action && action === 'input-change') {
    // Perform an API call using the inputValue to fetch the filtered options
    // Update the options state with the fetched data
    clearTimeout(window.debounceTimeout); // Clear the previous timeout if the user types again before the debounce period ends
    window.debounceTimeout = setTimeout(() => {
      setSearchKeyword(inputValue); // Update the search keyword after the debounce period
    }, 700);
    //}
  };

  // const handleSelectChange = (name, option) => {
  //   const { value, label } = option;
  //   if (value === "") {
  //     setSelectedCustomer(null);
  //     return;
  //   }
  //   // console.log("============");
  //   // console.log(value);
  //   // setSearchKeyword(value);
  //   const customerId = parseInt(value);
  //   const selectedCustomer = filteredCustomers.find(
  //     (customer) => customer.id === customerId
  //   );
  //   setSelectedCustomer(selectedCustomer);
  //   setData(selectedCustomer);
  //   setShowNewCustomerForm(false);
  //   // Update the value of the input field
  //   if (selectedCustomer.district) {
  //     getCityList(selectedCustomer.district);
  //   } else {
  //     getCityList([]);
  //   }
  // };

  const handleSelectChange = (name, option) => {
    const { value } = option;

    if (value === "") {
      setSelectedCustomer(null);
      return;
    }

    const customerId = parseInt(value);
    const selectedCustomer = customerList.find(
      (customer) => customer.id === customerId
    );

    if (selectedCustomer) {
      setSelectedCustomer(selectedCustomer);
      setData ? setData(selectedCustomer) : '';
      setCustomer ? setCustomer(selectedCustomer) :'';
      setShowNewCustomerForm(false);
      console.log("Selected Customer.......... ", selectedCustomer)
      // Automatically update the customer in the database when selected
      const customerData = {
        id: selectedCustomer.id,
        name: selectedCustomer.name ? selectedCustomer.name : null,
        email: selectedCustomer.email ? selectedCustomer.email : null,
        country_code: selectedCustomer.country_code
          ? selectedCustomer.country_code
          : null,
        mobile_number: selectedCustomer.mobile_number
          ? selectedCustomer.mobile_number
          : null,
        address: selectedCustomer.address ? selectedCustomer.address : null,
        country: selectedCustomer.country
          ? Number(selectedCustomer.country)
          : null,
        district: selectedCustomer.district
          ? Number(selectedCustomer.district)
          : null,
        city: selectedCustomer.city ? Number(selectedCustomer.city) : null,
        zipcode: selectedCustomer.zipcode
          ? Number(selectedCustomer.zipcode)
          : null,
        is_member: selectedCustomer.is_member ? selectedCustomer.is_member : 0,
        nid: selectedCustomer.nid ? Number(selectedCustomer.nid) : null,
      };

      if (typeof setDeliveryFormData === "function") {
        setDeliveryFormData(prev => ({
          ...prev,
          customerName: selectedCustomer?.name ?? "",
          customerAddress: selectedCustomer?.address ?? "",
          customerPhone: selectedCustomer?.mobile_number ?? "",
        }));
      }
      updateCustomer(customerData); // Call updateCustomer to update in the database
    }
  };

  useEffect(()=>{

  },[customerList]);

  return (
    <>
      <form
        method="get"
        className={`${ pageDesign === "newSalesBilling" ? '' : isModalOpen ? 'h-[500px]' : 'h-[400px]'}`}/* `col-sm-12 ${
          pageDesign !== "newSalesBilling" && "min-h-[35vh]"
        }` */
        // className="col-sm-12"
        data-autosubmit="false"
        autoComplete="off"
        onSubmit={handleSubmit}
      >
        <ToastContainer />
        <div className="">
          {pageDesign !== "newSalesBilling" && (
            <label htmlFor="customerSelect" className="form-label">
              Select Customer
            </label>
          )}

          <div className="d-flex align-items-center">
            <SelectBox
              name="customer_id"
              options={customerList}
              value={selectedCustomer ? selectedCustomer.id : ""}
              onChange={(selectedCustomerId) => {
                // Update the selected customer
                handleSelectChange("customer_id", selectedCustomerId);

                // Submit the form automatically after customer selection
                handleSubmit(); // Call without passing event
              }}
              //onChange={handleSelectChange.bind(this, "customer_id")}
              transparentBorder={false}
              onInputChangeData={handleInputChange}
              searchQuery = {searchKeyword}
              placeholder="Cash Customer"
              className={classNames("w-full", "rounded-[15px]", "bg-white")}
            />
            {/* <select
              id="customer_id"
              name="customer_id"
              className={classNames(
                'w-full',
                'rounded-[15px]',
                'p-3',
                'bg-white'
              )}
              style={{  border: "1px solid #ccc" }}
              onChange={handleCustomerSelect}
              value={selectedCustomer ? selectedCustomer.id : ""}
            >
              {filteredCustomers && filteredCustomers.map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.name}
                </option>
              ))}
            </select> */}
            {/* Add nested modal trigger */}
            <label
        htmlFor="nested_modal"
        onClick={handleNewCustomerFormClick}
        className="w-[70px] h-[56px] rounded-[10px] bg-[#407BFF] text-center ml-3 cursor-pointer flex items-center justify-center"
      >
        <LiaUserPlusSolid className="text-white text-normal" />
      </label>
          </div>
        </div>

        {/* {selectedCustomer && (
          <>
            <div className="mb-3">
              <input
                type="text"
                id="customer_name"
                name="customer_name"
                className={classNames(
                  "form-control",
                  "rounded-[15px]",
                  "p-3",
                  "bg-white"
                )}
                placeholder="Customer Name"
                value={selectedCustomer.name ? selectedCustomer.name : ""}
                onChange={(e) => {
                  handleallInputChange("name", e.target.value);
                  handleErrorInputChange("customer_name", e.target.value);
                }}
              />
              {formErrors && formErrors.customer_name ? (
                <p className="error-message text-red-500">
                  {formErrors.customer_name}
                </p>
              ) : null}
            </div>
            <div className="mb-3">
              <input
                type="text"
                id="customer_email"
                name="customer_email"
                className={classNames(
                  "form-control",
                  "rounded-[15px]",
                  "p-3",
                  "bg-white"
                )}
                placeholder="Customer Email"
                value={selectedCustomer.email ? selectedCustomer.email : ""}
                onChange={(e) => {
                  handleallInputChange("email", e.target.value);
                  handleErrorInputChange("customer_email", e.target.value);
                }}
                readOnly
              />
              {formErrors && formErrors.customer_email ? (
                <p className="error-message text-red-500">
                  {formErrors.customer_email}
                </p>
              ) : null}
            </div>
            <div className="mb-3">
              <div className="flex"> */}
        {/*  <select
                  id="country_code"
                  name="country_code"
                  className={classNames(
                    'w-2/4',
                    'rounded-[15px]',
                    'p-3',
                    'bg-white',
                    'mr-2'
                  )}
                  style={{  border: "1px solid #ccc" }}
                  value={selectedCustomer.country_code ? selectedCustomer.country_code : ''}
                  onChange={(e) => handleallInputChange("country_code", e.target.value)}
                >

                  <option value="">Select</option>
                  {countryList.map((country) => (
                    <option key={country.id} className="text-[14px]" value={getDialCodeByCountryCode(country.code)}>
                      <FlagIcon countryCode={country.code} />{getDialCodeByCountryCode(country.code)}
                    </option>
                  ))}
                </select> */}
        {/* <input
                  type="text"
                  id="customer_phone"
                  name="customer_phone"
                  className={classNames(
                    "form-control",
                    "rounded-[15px]",
                    "p-3",
                    "bg-white",
                    "w-full"
                  )}
                  placeholder="Customer Phone No."
                  value={
                    selectedCustomer.mobile_number
                      ? selectedCustomer.mobile_number
                      : ""
                  }
                  onChange={(e) => {
                    handleallInputChange("mobile_number", e.target.value);
                    handleErrorInputChange("customer_phone", e.target.value);
                  }}
                  readOnly
                />
              </div>
              {formErrors && formErrors.customer_phone ? (
                <p className="error-message text-red-500">
                  {formErrors.customer_phone}
                </p>
              ) : null}
            </div>
            <div className="mb-3">
              <input
                type="text"
                id="customer_address"
                name="customer_address"
                className={classNames(
                  "form-control",
                  "rounded-[15px]",
                  "p-3",
                  "bg-white"
                )}
                placeholder="Customer Address"
                value={selectedCustomer.address ? selectedCustomer.address : ""}
                onChange={(e) =>
                  handleallInputChange("address", e.target.value)
                }
              />
            </div>

            <div className="button-disabled">
              <button
                htmlFor="my_modal_2"
                type="submit"
                className="cursor-pointer w-full bg-[#034AFF] py-[17px] text-center rounded-2xl text-[#fff] font-lato font-semibold text-lg"
              >
                {" "}
                Add Customer
              </button>
            </div>
          </>
        )} */}
      </form>

    {/* The Modal Component */}
      {isModalOpen && (
        <Modal
        isOpen={isModalOpen} // Pass modal state to control its visibility
        handleClose={() => setIsModalOpen(false) } // Close modal using local state
          type="new-customer" // Set the type to dynamically load NewCustomerForm
          formId="newCustomerModal"
          setDeliveryFormData={setDeliveryFormData}
          loadingCallback={loadingCallback}
          navigate={navigate}
          setCustomerFromInv={setCustomer} // If you want to set customer data after submission
          setWarningMessage={setWarningMessage}
          state={state}
          setShowModalFromInv={setShowModal}
          setCustomerData={setData}
          setOpen={setOpen} // Pass `setOpen` which maps to `setIsModalOpen`
          title="Add New Customer"
          // need to update Add New Customer Form, form is not saving
        />
      )}
    </>
  );
};

export default InvoiceCustomerForm;
