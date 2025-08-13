import axios from "axios";
import React, { useContext, useEffect, useRef, useState } from "react";
import { BiSave } from "react-icons/bi";
import { useNavigate } from "react-router-dom";
import TextArea from "../components/products/productsadd/TextArea";
import ImageUploader from "./ImageUploader";
import ImageUploader2 from "./ImageUploader2";
import Input from "./Input";
import SelectBox from "./Select";
import DatePicker from "react-datepicker";
import { CgColorPicker } from "react-icons/cg";
import { AppContext } from "../context/context";
import QRCode from "react-qr-code";
import { SketchPicker } from "react-color";
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
// import { DatePicker } from 'antd';

const ProductEditForm = (props) => {
  const {
    handleVariableWeightChange,
    handleForEcommerce,
    handleSubmitProducts,
    handleChange,
    handleChangeSelect,
    handleImageChange,
    setSearchTerm,
    fetchCategories,
    formData,
    category,
    filteredSubCategory,
    brands,
    Units,
    discountType,
    isEditMode,
    setErrorFlashMessage,
    setIsValid,
    isValid,
    uploadDetails,
    isQuick,
    loadingCallback,
    setBrands,
    setCategory,
    openCategoryModal,
    openBrandModal,
    openSubCategoryModal,
    setShowNestedModal,
    setNestedModalData,
    saleType,
    colorField,
    setFormData,
    handleDate,
    handleManufactoryDateChange,
    handleExpiryDateChange,
    handleSpecificationChange,
    handleProductVariantChange,
    handleCheckboxChange,
    addSpecification,
    addProductVariant,
    removeSpecification,
    removeProductVariant,
    specifications,
    kitchens,
    user,
  } = props;

  console.log(formData.specifications);
  const {
    state,
    isLoading,
    updateCategoryList,
    updateSubCategoryList,
    updateBrandList,
    updateUnitList,
    updateInvoiceSetting,
  } = useContext(AppContext);
  const token = localStorage.getItem("token");
  const [colorCode, setColorCode] = useState("");
  const navigate = useNavigate();
  const [productForm, setProductForm] = useState(true);
  const [formErrors, setFormErrors] = useState({});
  const [showPicker, setShowPicker] = useState(false);
  const colorRef = useRef(null);

  console.log(colorRef);
  const handleValidation = () => {
    const errors = {};
    if (
      !isQuick &&
      (!formData.category_id ||
        formData.category_id === "" ||
        formData.category_id === 0)
    ) {
      errors.category_id = "Category is required.";
      setIsValid(false);
    }
    if (formData.name === "") {
      errors.name = "Product name is required.";
      setIsValid(false);
    }

    if (
      formData.purchase_price != "" &&
      formData.purchase_price !== 0 &&
      (!/^\d*\.?\d+$/.test(formData.purchase_price) ||
        parseFloat(formData.purchase_price) < 0)
    ) {
      errors.purchase_price = "Invalid purchase price.";
      setIsValid(false);
    }

    if (
      formData.wholesale_price != "" &&
      formData.wholesale_price !== 0 &&
      (!/^\d*\.?\d+$/.test(formData.wholesale_price) ||
        parseFloat(formData.wholesale_price) < 0)
    ) {
      errors.wholesale_price = "Invalid wholesale price.";
      setIsValid(false);
    }

    if (
      formData.retails_price != "" &&
      formData.retails_price !== 0 &&
      (!/^\d*\.?\d+$/.test(formData.retails_price) ||
        parseFloat(formData.retails_price) < 0)
    ) {
      errors.retails_price = "Invalid retails price.";
      setIsValid(false);
    }

    if (
      formData.intl_retails_price != "" &&
      formData.intl_retails_price !== 0 &&
      (!/^\d*\.?\d+$/.test(formData.intl_retails_price) ||
        parseFloat(formData.intl_retails_price) < 0)
    ) {
      errors.intl_retails_price = "Invalid retails price.";
      setIsValid(false);
    }

    // if (
    //   (formData.quantity != '' && formData.quantity !== 0) &&
    //   (!/^\d*\.?\d+$/.test(formData.quantity) || parseFloat(formData.quantity) < 0)
    // ) {
    //   errors.quantity = 'Invalid quantity.';
    //   setIsValid(false);
    // }
    // if (formData.warrenty &&
    //   (formData.warrenty != '' && formData.warrenty !== 0) &&
    //   (!/^\d*\.?\d+$/.test(formData.warrenty) || parseFloat(formData.warrenty) < 0)
    // )
    // // if( formData.warrenty=='')
    // {
    //   errors.warrenty = 'Invalid warrenty.';
    //   setIsValid(false);
    // }

    if (
      formData.discount != "" &&
      formData.discount !== 0 &&
      (!/^\d*\.?\d+$/.test(formData.discount) ||
        parseFloat(formData.discount) < 0)
    ) {
      errors.discount = "Invalid discount.";
      setIsValid(false);
    }
    if (
      formData.intl_discount != "" &&
      formData.intl_discount !== 0 &&
      (!/^\d*\.?\d+$/.test(formData.intl_discount) ||
        parseFloat(formData.intl_discount) < 0)
    ) {
      errors.intl_discount = "Invalid International discount.";
      setIsValid(false);
    }
    if (
      (formData.discount_type === "Percentage" ||
        formData.discount_type === "2") &&
      parseFloat(formData.discount) > 100
    ) {
      errors.discount = "discount should be less than 100.";
      setIsValid(false);
    }
    // if((formData.discount_type !== 'Percentage' || formData.discount_type !== '2') && parseFloat(formData.discount) > parseFloat(formData.purchase_price)){
    //   errors.discount = 'discount should be less than purchase price.';
    //   setIsValid(false);
    // }
    if (
      (formData.discount_type !== "Percentage" ||
        formData.discount_type !== "2") &&
      parseFloat(formData.discount) > parseFloat(formData.retails_price)
    ) {
      errors.discount = "discount should be less than Retails price.";
      setIsValid(false);
    }

    if (!/^\d+$/.test(formData.minimum_stock)) {
      errors.minimum_stock = "Invalid stock.";
      setIsValid(false);
    }

    // if (!formData.category_id || formData.category_id === 'Select Category*') {
    //   errors.category_id = 'Category is required.';
    //   setIsValid(false);
    // }

    // if (!isQuick && (!formData.sub_category_id || formData.sub_category_id === 'Select Sub Category*')) {
    //   errors.sub_category_id = 'Subcategory is required.';
    //   setIsValid(false);
    // }

    // if (!isQuick && (!formData.brand_id || formData.brand_id === 'Select Brand*')) {
    //   errors.brand_id = 'Brand is required.';
    //   setIsValid(false);
    // }
    // Check if the "image_path" field has at least one image for new uploads in non-edit mode
    // if (!isQuick && !isEditMode && !uploadDetails.some((detail) => detail.input_name === 'image_path')) {
    //   errors.image_path = 'Image is required.';
    //   setIsValid(false);
    // }
    // if (!formData.images || formData.images.length === 0) {
    //   errors.images = 'At least one product image is required.';
    //   isValid = false;
    // }

    setFormErrors(errors);

    //if (errors.name || errors.category_id || errors.sub_category_id || errors.brand_id || errors.purchase_price || errors.retails_price ) {
    if (
      errors.name ||
      errors.discount ||
      errors.purchase_price ||
      errors.wholesale_price ||
      errors.quantity ||
      // errors.warrenty ||
      // errors.warranties_count ||
      errors.retails_price ||
      errors.category_id
    ) {
      setErrorFlashMessage("Please fill all the required fields.");
      setIsValid(false);
      return false;
    } else {
      setIsValid(true);
      return true;
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (handleValidation()) {
      setIsValid(true);
      handleSubmitProducts();
    } else {
      console.error("Form validation failed.");
    }
  };

  const handleChangeComplete = (color) => {
    setFormData({ ...formData, [colorField]: color.hex });
    setColorCode(color.hex);
  };

  const [showAddBrandModal, setShowAddBrandModal] = useState(false);
  const [showAddCategoryModal, setShowAddCategoryModal] = useState(false);

  const handleShowAddBrandModal = () => {
    setNestedModalData({
      title: "Add New Brand",
      type: "brand",
    });
    setShowNestedModal(true);
  };
  const handleShowAddCategoryModal = () => {
    // setShowAddCategoryModal(true);
    // setProductForm(false);
    setNestedModalData({
      title: "Add New Category",
      type: "category",
    });
    setShowNestedModal(true);
  };
  function handleSubmitCategory(e) {
    e.preventDefault();
    if (!e.target.name.value) {
      return;
    }
    loadingCallback(true);
    //setProductForm(true);
    axios
      .post(
        `${process.env.REACT_APP_API_URL}save-category`,
        { name: e.target.name.value, description: "" },
        {
          headers: {
            authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        loadingCallback(false);
        //console.log(response.data.success);
        if (response.data.success) {
          setShowAddCategoryModal(true);
          setProductForm(true);
          getCategory();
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

  function handleSubmitBrand(e) {
    e.preventDefault();
    if (!e.target.name.value) {
      return;
    }
    loadingCallback(true);
    //setProductForm(true);
    axios
      .post(
        `${process.env.REACT_APP_API_URL}save-brand`,
        { name: e.target.name.value, description: "" },
        {
          headers: {
            authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        loadingCallback(false);
        if (response.data.success) {
          setShowAddBrandModal(false);
          setProductForm(true);
          getBrand();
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
  const [categoryPage, setCategoryPage] = useState(1);
  const getCategory = () => {
    loadingCallback(true);
    axios
      .get(
        `${process.env.REACT_APP_API_URL}get-all-category?page=${categoryPage}&limit=20`,
        {
          headers: {
            authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        loadingCallback(false);
        console.log("Response category........ Edit",response.data.data)
        if (response.data?.data?.data) {
          setCategory(response.data.data.data); // Categories list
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

  const handleOutSideClick = (event) => {
    if (colorRef.current && !colorRef.current.contains(event.target)) {
      setShowPicker(false);
    }
  };

  const handleDescriptionChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      description: value,
    }));
  };

  useEffect(() => {
    if (showPicker) {
      document.addEventListener("click", handleOutSideClick);
    } else {
      document.removeEventListener("click", handleOutSideClick);
    }
    return () => {
      document.removeEventListener("click", handleOutSideClick);
    };
  }, [showPicker]);

  const getBrand = () => {
    axios
      .get(`${process.env.REACT_APP_API_URL}brands?page=1&limit=200`, {
        headers: {
          authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        //console.log(response.data.data.data)
        if (response.data?.data?.data) {
          let cartProducts = [...response.data.data.data];
          //setBrands(cartProducts);
          // const newCartProducts = [...cartProducts];

          // // Find the index of the item with the specified ID
          // const itemIndex = newCartProducts.findIndex((item) => item.id === id);

          // // Remove the item at the index
          // if (itemIndex !== -1) {
          //   newCartProducts.splice(itemIndex, 1);
          // }

          // Update the state with the new array
          setBrands(cartProducts);
        }
        loadingCallback(false);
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
  };

  const searchTimeoutRef = useRef(null); // ✅ Stores timeout reference

  const handleInputChange = (input) => {
    // Clear previous timeout
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    // Set new timeout
    searchTimeoutRef.current = setTimeout(() => {
      if (input.length > 0) {
        fetchCategories(input); // ✅ Fetch all matching categories
      } else {
        fetchCategories("", 1); // ✅ Reset to paginated list
      }
    }, 700); // ✅ Debounce time (500ms)
  };
  return (
    <>
      {showAddCategoryModal && (
        <form
          method="get"
          className="col-sm-12"
          data-autosubmit="false"
          autoComplete="off"
          onSubmit={handleSubmitCategory}
        >
          <input
            type="text"
            name="name"
            onChange={(e) => {
              const val = e.target.value;
            }}
            placeholder="Category Name"
            className="input input-bordered w-full mb-[15px] rounded-2xl bg-white"
          />
          <div className="button-disabled">
            <button
              htmlFor="my_modal_2"
              type="submit"
              className="cursor-pointer w-full bg-[#034AFF] py-[17px] text-center rounded-2xl text-[#fff] font-nunito font-semibold text-lg"
            >
              {""}
              Save{""}
            </button>
          </div>
        </form>
      )}
      {productForm && (
        <form
          method="post"
          className={`${isQuick ? "" : "col-sm-12"}`}
          data-autosubmit="false"
          autoComplete="off"
          onSubmit={handleSubmit}
        >
          <div
            className={` drop-shadow-[0_0_4px_0px_rgba(16, 32, 72, 0.20)] pb-[22px] pt-7 px-5 rounded-xl`}
          >
            {isQuick ? (
              <div
                className={`${
                  !isQuick ? "lg:grid-cols-2 xl:grid-cols-4" : ""
                } grid grid-cols-1 gap-4`}
              >
                <div className="relative">
                  <Input
                    label={`${!isQuick ? "Name*" : ""}`}
                    placeholder={"Product Name"}
                    name="name"
                    value={formData.name} // Set the value from formData
                    onChange={handleChange}
                    error={formErrors.name} // Pass the error message for the 'name' field
                    setFormErrors={setFormErrors}
                  ></Input>
                </div>
                <div className="flex items-center justify-center gap-3">
                  <SelectBox
                    name="brand_id"
                    options={brands}
                    value={formData.brand_id}
                    onChange={handleChangeSelect.bind(this, "brand_id")}
                    // error={formErrors.brand_id}
                    // setFormErrors={setFormErrors}
                    placeholder="Select Brand"
                  />

                  {/* Add nested modal trigger */}
                  <label
                    htmlFor="nested_modal"
                    onClick={handleShowAddBrandModal}
                    className="cursor-pointer"
                  >
                    <i
                      className="fa-solid fa-plus font-semibold border border-red-50 text-2xl p-2 rounded-[10px] cursor-pointer"
                      // onClick={handleShowAddBrandModal}
                    ></i>
                  </label>
                </div>
                {user && user.type && parseInt(user?.type) == 4 && (
                <div className="flex items-center justify-center gap-3">
                  <SelectBox
                    name="kitchen_id"
                    options={kitchens}
                    value={formData.kitchen_id}
                    onChange={handleChangeSelect.bind(this, "kitchen_id")}
                    label={"Kitchen"}
                    // error={formErrors.brand_id}
                    // setFormErrors={setFormErrors}
                    placeholder="Select Kitchen"
                  />

                  {/* Add nested modal trigger */}
                  {/* <label
                    htmlFor="nested_modal"
                    onClick={handleShowAddBrandModal}
                    className="cursor-pointer"
                  >
                    <i
                      className="fa-solid fa-plus font-semibold border border-red-50 text-2xl p-2 rounded-[10px] cursor-pointer"
                      // onClick={handleShowAddBrandModal}
                    ></i>
                  </label> */}
                </div>)}
                <div className="flex items-center justify-center gap-3">
                  <SelectBox
                    name="category_id"
                    options={category}
                    value={formData.category_id}
                    onChange={handleChangeSelect.bind(this, "category_id")}
                    style={{ maxHeight: "300px", overflowY: "scroll" }}
                    // error={formErrors.category_id}
                    // setFormErrors={setFormErrors}
                    placeholder="Select Category"
                  />
                  {/* Add nested modal trigger */}
                  <label
                    htmlFor="nested_modal"
                    onClick={handleShowAddCategoryModal}
                    className="cursor-pointer"
                  >
                    <i
                      className="fa-solid fa-plus font-semibold border border-red-50 text-2xl p-2 rounded-[10px] cursor-pointer"
                      // onClick={handleShowAddBrandModal}
                    ></i>
                  </label>
                </div>
                <div className="flex gap-2">
                  <Input
                    name="purchase_price"
                    placeholder={"Purchase Price"}
                    value={formData.purchase_price}
                    onChange={handleChange}
                    error={formErrors.purchase_price} // Pass the error message for the 'name' field
                    setFormErrors={setFormErrors}
                  ></Input>
                  {saleType === "wholesale" ? (
                    <Input
                      name="wholesale_price"
                      placeholder={"Wholesale Price"}
                      value={formData.wholesale_price}
                      onChange={handleChange}
                      error={formErrors.wholesale_price} // Pass the error message for the 'name' field
                      setFormErrors={setFormErrors}
                    ></Input>
                  ) : (
                    <Input
                      name="retails_price"
                      placeholder={"Retail Price"}
                      value={formData.retails_price}
                      onChange={handleChange}
                      error={formErrors.retails_price} // Pass the error message for the 'name' field
                      setFormErrors={setFormErrors}
                    ></Input>
                  )}
                </div>
                {/* {!isEditMode && (
                  <Input
                    name={"quantity"}
                    value={formData.quantity}
                    placeholder={"Quantity"}
                    onChange={handleChange}
                    error={formErrors.quantity} // Pass the error message for the 'name' field
                    setFormErrors={setFormErrors}
                  ></Input>
                )} */}
                <div className="w-full relative">
                  <select
                    name="discount_type"
                    value={formData.discount_type}
                    onChange={handleChange}
                    className="select w-full text-[#102048] font-normal placeholder:text-[#91919F] bg-transparent outline-none pl-[15px]  text-sm rounded-[10px] border border-[#C1CFEF] focus:outline-none"
                    style={{ maxHeight: "300px", overflowY: "scroll" }}
                  >
                    <option disabled=""> Select Discount Type</option>
                    {discountType.map((item, index) => (
                      <option key={index} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
                <Input
                  name={"discount"}
                  placeholder={"Discount"}
                  onChange={handleChange}
                  value={formData.discount}
                  error={formErrors.discount} // Pass the error message for the 'name' field
                  setFormErrors={setFormErrors}
                ></Input>
                <Input
                  name={"minimum_stock"}
                  placeholder={"Minimum Stock"}
                  onChange={handleChange}
                  value={formData.minimum_stock}
                  // setFormErrors={setFormErrors}
                ></Input>
              </div>
            ) : (
              <div>
                <div className="flex flex-col xl:flex-row gap-3  mb-10">
                  <div className="w-full xl:w-[55%] flex flex-col justify-between space-y-7 xl:space-y-0">
                    <div className="relative  mb-4">
                      <Input
                        label="Name*"
                        placeholder={"Product Name"}
                        name="name"
                        value={formData.name} // Set the value from formData
                        onChange={handleChange}
                        error={formErrors.name} // Pass the error message for the 'name' field
                        setFormErrors={setFormErrors}
                      ></Input>
                    </div>

                    <div className="flex items-center justify-center py-3 gap-3 ">
                      <SelectBox
                        name="category_id"
                        options={category}
                        value={formData.category_id}
                        //onChange={handleChangeSelect}
                        onChange={handleChangeSelect.bind(this, "category_id")}
                        error={formErrors.category_id}
                        setFormErrors={setFormErrors}
                        label={"Category*"}
                        className=""
                        placeholder="Select Category"
                        style={{ maxHeight: "300px", overflowY: "scroll" }}
                        onInputChangeData={handleInputChange}
                      />
                      <label
                        htmlFor="my_modal_category"
                        onClick={openCategoryModal}
                      >
                        <i className="fa-solid fa-plus font-semibold border border-red-50 text-2xl px-2 py-1 rounded-[10px] cursor-pointer"></i>
                      </label>
                    </div>

                    <div className="flex items-center justify-center gap-3 py-3 ">
                      <SelectBox
                        name="sub_category_id"
                        options={filteredSubCategory}
                        value={formData.sub_category_id}
                        //onChange={handleChangeSelect}
                        onChange={handleChangeSelect.bind(
                          this,
                          "sub_category_id"
                        )}
                        // error={formErrors.sub_category_id}
                        // setFormErrors={setFormErrors}
                        label={"Sub Category"}
                        className=""
                        placeholder="Select Sub Category"
                        style={{ maxHeight: "300px", overflowY: "scroll" }}
                      />
                      <label
                        htmlFor="my_modal_sub_category"
                        onClick={openSubCategoryModal}
                      >
                        <i className="fa-solid fa-plus font-semibold border border-red-50 text-2xl px-2 py-1 rounded-[10px] cursor-pointer"></i>
                      </label>
                    </div>

                    <div className="flex items-center justify-center gap-3 py-3 ">
                      <SelectBox
                        name="brand_id"
                        options={brands}
                        value={formData.brand_id}
                        //onChange={handleChangeSelect}
                        onChange={handleChangeSelect.bind(this, "brand_id")}
                        // error={formErrors.brand_id}
                        // setFormErrors={setFormErrors}
                        label={"Brand"}
                        className=""
                        placeholder="Select Brand"
                        style={{ maxHeight: "300px", overflowY: "scroll" }}
                      />
                      <label htmlFor="my_modal_brand" onClick={openBrandModal}>
                        <i className="fa-solid fa-plus font-semibold border border-red-50 text-2xl px-2 py-1 rounded-[10px] cursor-pointer"></i>
                      </label>
                    </div>
                  {user && user.type && parseInt(user?.type) == 4 && (
                  <div className="flex items-center justify-center gap-3">
                    <SelectBox
                      name="kitchen_id"
                      options={kitchens}
                      value={formData.kitchen_id}
                      onChange={handleChangeSelect.bind(this, "kitchen_id")}
                      label={"Kitchen"}
                      // error={formErrors.brand_id}
                      // setFormErrors={setFormErrors}
                      placeholder="Select Kitchen"
                    />

                    {/* Add nested modal trigger */}
                    {/* <label
                      htmlFor="nested_modal"
                      onClick={handleShowAddBrandModal}
                      className="cursor-pointer"
                    >
                      <i
                        className="fa-solid fa-plus font-semibold border border-red-50 text-2xl p-2 rounded-[10px] cursor-pointer"
                        // onClick={handleShowAddBrandModal}
                      ></i>
                    </label> */}
                  </div>)}
                    <div className="flex items-center gap-3">
                      <div className="flex-1">
                        <Input
                          label={"Serial /IMEI"}
                          placeholder={"Serial /IMEI"}
                          name="serial"
                          value={formData?.serial} // Set the value from formData
                          onChange={handleChange}
                          className={`${isQuick ? "hidden" : ""}`}
                        ></Input>
                      </div>
                      <div className="w-[50px]">
                        <QRCode
                          className="w-full object-contain"
                          value=""
                          size={100}
                        />
                      </div>
                    </div>
                  </div>{" "}
                  {/* End right w-[50%] */}
                  <div className="w-full xl:w-[45%] flex flex-col sm:flex-row gap-2">
                    <div className="w-full sm:w-[65%]">
                      {/* {formErrors && formErrors?.image_path ? <p className="error-message text-red-500">{formErrors?.image_path}</p> : null} */}
                      <ImageUploader
                        name={"image_path"}
                        isBig={true}
                        //onChange={(files) => handleImageChange("image_path", files)}
                        onChange={handleImageChange}
                        image={isEditMode ? formData.image_path : null}
                      ></ImageUploader>
                    </div>
                    <div className="w-full sm:w-[35%] felx flex-col">
                      <div className="mb-2 h-[49%]">
                        <ImageUploader2
                          name={"image_path1"}
                          isBig={true}
                          onChange={handleImageChange}
                          //onChange={(files) => handleImageChange("image_path1", files)}
                          image={isEditMode ? formData.image_path1 : null}
                        ></ImageUploader2>
                      </div>
                      <div className="h-[49%]">
                        <ImageUploader2
                          name={"image_path2"}
                          isBig={true}
                          onChange={handleImageChange}
                          image={isEditMode ? formData.image_path2 : null}
                        ></ImageUploader2>
                      </div>
                    </div>
                  </div>
                </div>
                {/* <div className='flex gap-2'>
                  <input type="checkbox" name="product" id="product" value="" className="rounded-[6px]" />
                  <p className='text-[#91919F]'>Product Variations</p>
                </div> */}
                {/* <div className="flex gap-2">
                  <input
                    checked={formData.have_variant ? true : false} // Check the checkbox if formData.have_variant has a value
                    type="checkbox"
                    id="product"
                    value="1"
                    className="rounded-[6px]"
                    name="have_variant"
                    onChange={handleChange}
                  />
                  <p className="text-[#91919F]">Has Product Variations</p>
                </div> */}

                <div className="flex justify-start items-center gap-4">
                  <div className="flex gap-2">
                    <input
                      type="checkbox"
                      id="product"
                      name="have_variant"
                      checked={formData.have_variant} // Bind to the boolean value in `formData`
                      className="rounded-[6px]"
                      onChange={handleChange} // Use the updated `handleChange` function
                    />
                    <p className="text-[#91919F]">Has Product Variations</p>
                  </div>

                  {/* Product specifications */}
                  <div>
                    <div className="flex gap-2">
                      <input
                        type="checkbox"
                        id="product"
                        name="is_specification"
                        checked={formData.is_specification}
                        className="rounded-[6px]"
                        onChange={(e) => handleCheckboxChange(e,"is_specification")}
                      />
                      <p className="text-[#91919F]">
                        Has Product Specifications?
                      </p>
                    </div>

                    {/* {formData.is_specification && (
                      <div className="mt-4">
                        {specifications.map((spec, index) => (
                          <div key={index} className="flex gap-2 mb-2">
                            <input
                              type="text"
                              placeholder={`Title ${index + 1}`}
                              value={spec.name}
                              onChange={(e) =>
                                handleSpecificationChange(index, "name", e.target.value)
                              }
                              className="border rounded px-2 py-1 w-full"
                            />
                            <input
                              type="text"
                              placeholder={`Description ${index + 1} `}
                              value={spec.description}
                              onChange={(e) =>
                                handleSpecificationChange(index, "description", e.target.value)
                              }
                              className="border rounded px-2 py-1 w-full"
                            />
                            <button
                              type="button"
                              onClick={() => removeSpecification(index)}
                              className="bg-red-500 text-white px-2 rounded"
                              disabled={specifications.length === 1} // Disable if only one field exists
                            >
                              -
                            </button>
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={addSpecification}
                          className="bg-blue-500 text-white px-4 py-2 rounded"
                        >
                          +
                        </button>
                      </div>
                    )} */}

                    {formData.is_specification && (
                      <div className="mt-4">
                        {formData.specifications.map((spec, index) => (
                          <div key={index} className="flex gap-2 mb-2">
                            <input
                              type="text"
                              placeholder={`Title ${index + 1}`}
                              value={spec.name}
                              onChange={(e) =>
                                handleSpecificationChange(index, "name", e.target.value)
                              }
                              className="border rounded px-2 py-1 w-full"
                            />
                            <input
                              type="text"
                              placeholder={`Description ${index + 1}`}
                              value={spec.description}
                              onChange={(e) =>
                                handleSpecificationChange(index, "description", e.target.value)
                              }
                              className="border rounded px-2 py-1 w-full"
                            />
                            <button
                              type="button"
                              onClick={() => removeSpecification(index)}
                              className="bg-red-500 text-white px-2 rounded"
                              disabled={formData.specifications.length === 1} // Disable if only one field exists
                            >
                              -
                            </button>
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={addSpecification}
                          className="bg-blue-500 text-white px-4 py-2 rounded"
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>
                  {/* Product Variant */}
                  <div>
                    <div className="flex gap-2">
                      <input
                        type="checkbox"
                        id="product"
                        name="have_product_variant"
                        checked={formData.have_product_variant}
                        className="rounded-[6px]"
                        onChange={(e) => handleCheckboxChange(e,"have_product_variant")}
                      />
                      <p className="text-[#91919F]">
                        Has Product Variant?
                      </p>
                    </div>
                  </div>
                  <div>
                    <div className="flex gap-2">
                      <input
                        checked={formData.is_variable_weight} // Check the checkbox if formData.have_variant has a value
                        type="checkbox"
                        value="1"
                        className="rounded-[6px]"
                        name="is_variable_weight"
                        onChange={handleVariableWeightChange}
                      />
                      <p className="text-[#91919F]">Variable Weight</p>

                      <input
                        checked={formData.is_ecommerce} // Check the checkbox if formData.have_variant has a value
                        type="checkbox"
                        value="1"
                        className="rounded-[6px]"
                        name="is_ecommerce"
                        onChange={handleForEcommerce}
                      />
                      <p className="text-[#91919F]">Ecommerce</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-7">
                {formData.have_product_variant && (
                      <div className="mt-4 col-span-3">
                        {formData?.product_variants?.map((variant, index) => (
                          <div key={index} className="flex gap-2 mb-2 w-full">
                            <input
                              type="text"
                              placeholder={`Name ${index + 1}`}
                              value={variant.name}
                              onChange={(e) =>
                                handleProductVariantChange(index, "name", e.target.value)
                              }
                              className="border rounded px-2 py-1 w-full"
                            />
                            <input
                              type="number"
                              placeholder={`Price ${index + 1}`}
                              value={variant.price}
                              onChange={(e) =>
                                handleProductVariantChange(index, "price", e.target.value)
                              }
                              className="border rounded px-2 py-1 w-full"
                            />
                            <input
                              type="text"
                              placeholder={`Barcode ${index + 1}`}
                              value={variant.barcode}
                              onChange={(e) =>
                                handleProductVariantChange(index, "barcode", e.target.value)
                              }
                              className="border rounded px-2 py-1 w-full"
                            />
                                                        <input
                              type="text"
                              placeholder={`SKU ${index + 1}`}
                              value={variant.sku}
                              onChange={(e) =>
                                handleProductVariantChange(index, "sku", e.target.value)
                              }
                              className="border rounded px-2 py-1 w-full"
                            />
                            <button
                              type="button"
                              onClick={() => removeProductVariant (index)}
                              className="bg-red-500 text-white px-2 rounded"
                              disabled={formData.product_variants.length === 1} // Disable if only one field exists
                            >
                              -
                            </button>
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={addProductVariant}
                          className="bg-blue-500 text-white px-4 py-2 rounded"
                        >
                          +
                        </button>
                      </div>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-7">
                  <Input
                    label={"Purchase Price"}
                    name="purchase_price"
                    placeholder={"0.00"}
                    value={formData.purchase_price}
                    onChange={handleChange}
                    error={formErrors.purchase_price}
                    setFormErrors={setFormErrors}
                  ></Input>
                  <Input
                    label={"WholeSale Price"}
                    name="wholesale_price"
                    placeholder={"0.00"}
                    value={formData.wholesale_price}
                    onChange={handleChange}
                    error={formErrors.wholesale_price}
                    setFormErrors={setFormErrors}
                  ></Input>
                  <Input
                    label={"Retail Price"}
                    name="retails_price"
                    placeholder={"0.00"}
                    value={formData.retails_price}
                    onChange={handleChange}
                    error={formErrors.retails_price}
                    setFormErrors={setFormErrors}
                    // error={formErrors.retails_price}
                    // setFormErrors={setFormErrors}
                    className={`${isQuick ? "hidden" : ""}`}
                  ></Input>
                  <Input
                    label={"International Retail Price"}
                    name="intl_retails_price"
                    placeholder={"0.00"}
                    value={formData.intl_retails_price}
                    onChange={handleChange}
                    error={formErrors.intlretails_price}
                    setFormErrors={setFormErrors}
                    // error={formErrors.retails_price}
                    // setFormErrors={setFormErrors}
                    className={`${isQuick ? "hidden" : ""}`}
                  ></Input>
                </div>

                <div
                  className={`grid grid-cols-1  ${
                    isEditMode ? "md:grid-cols-2" : "md:grid-cols-3"
                  } gap-4 mt-7`}
                >
                  <div className={`${isQuick ? "hidden" : "w-full relative"}`}>
                    <select
                      name="unit_id"
                      onChange={handleChange}
                      value={formData.unit_id}
                      className="select w-full text-[#102048] font-normal placeholder:text-[#91919F] bg-transparent outline-none pl-[15px]  text-sm rounded-[10px] border border-[#C1CFEF] focus:outline-none"
                      style={{ maxHeight: "300px", overflowY: "scroll" }}
                    >
                      <option disabled=""> Select Unit</option>
                      {Units.map((item, index) => (
                        <option key={index} value={item.id}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                    <label className="absolute font-nunito text-xs text-[#102048] -top-[8px] left-[12px] bg-white px-1 font-semibold">
                      Unit
                    </label>
                  </div>
                  {/* {!isEditMode && (
                    <Input
                      name={"quantity"}
                      value={formData.quantity}
                      label="Quantity"
                      placeholder={"10000"}
                      onChange={handleChange}
                      error={formErrors.quantity} // Pass the error message for the 'name' field
                      setFormErrors={setFormErrors}
                    ></Input>
                  )} */}

                  <Input
                    label={"Warranty Day"}
                    placeholder={"Warranty Day"}
                    name="warranties_count"
                    value={formData.warranties_count} // Set the value from formData
                    onChange={handleChange}
                    error={formErrors.quantity}
                    className={`${isQuick ? "hidden" : ""}`}
                  ></Input>

                  <Input
                    name={"warrenty"}
                    value={formData.warrenty}
                    label="Warranty Condition"
                    placeholder={"Warranty Condition"}
                    onChange={handleChange}
                    // error={formErrors.warrenty} // Pass the error message for the 'name' field
                    setFormErrors={setFormErrors}
                  ></Input>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-7">
                  <div className="w-full relative">
                    <select
                      name="discount_type"
                      value={formData.discount_type}
                      onChange={handleChange}
                      className="select w-full text-[#102048] font-normal placeholder:text-[#91919F] bg-transparent outline-none pl-[15px]  text-sm rounded-[10px] border border-[#C1CFEF] focus:outline-none"
                      style={{ maxHeight: "300px", overflowY: "scroll" }}
                    >
                      <option disabled=""> Select Discount Type</option>
                      {discountType.map((item, index) => (
                        <option key={index} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    <label className="absolute font-nunito text-xs text-[#102048] -top-[8px] left-[12px] bg-white px-1 font-semibold">
                      Discount Type
                    </label>
                  </div>
                  <Input
                    name={"discount"}
                    label="Discount"
                    placeholder={"0.00"}
                    onChange={handleChange}
                    value={formData.discount}
                    error={formErrors.discount} // Pass the error message for the 'name' field
                    setFormErrors={setFormErrors}
                  ></Input>

                  <Input
                    name={"intl_discount"}
                    label="International Discount"
                    placeholder={"0.00"}
                    onChange={handleChange}
                    value={formData.intl_discount}
                    error={formErrors.intl_discount} // Pass the error message for the 'name' field
                    setFormErrors={setFormErrors}
                  ></Input>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-7">
                  {/* <Input
                    name={"manufactory_date"}
                    label="Manufactory Date"
                    placeholder={"dd/mm/yyyy"}
                    onChange={handleChange}
                    value={formData.manufactory_date}
                  ></Input>
                   */}
                  <div className="col-span-3 md:col-span-1 w-full relative border-[#C1CFEF] border py-2.5 rounded-xl">
                    <DatePicker
                      selected={formData.manufactory_date}
                      onChange={handleManufactoryDateChange}
                      dateFormat="dd/MM/yyyy"
                      placeholderText="dd/mm/yyyy"
                      className="w-full px-3 focus:outline-none text-sm"
                    />
                    <span className="bg-white font-nunito absolute left-2 font-semibold px-1 text-xs top-0 text-[#102048] translate-y-[-50%]">
                      Manufactory Date
                    </span>
                  </div>

                  {/* <div className="relative border-[#C1CFEF] py-2  border w-full flex-1 rounded-xl">
                      <DatePicker
                      bordered={false}
                        selected={formData?.manufactory_date}
                        onChange={(date)=>handleDate(date)}
                        dateFormat="dd/MM/yyyy"
                        name={"manufactory_date"}
                        className="w-full px-2 focus:outline-none"
                      />
                      <span className="bg-white absolute font-nunito left-2 px-1 font-semibold text-xs top-0 text-[#102048] translate-y-[-50%]">
                        Manufactory Date
                      </span>
                    </div> */}

                  {/* <Input
                    name={"expiry_date"}
                    label="Expiry Date"
                    placeholder={"dd/mm/yyyy"}
                    onChange={handleChange}
                    value={formData.expiry_date}
                  ></Input> */}

                  <div className="col-span-3 md:col-span-1 w-full relative border-[#C1CFEF] border py-2.5 rounded-xl">
                    <DatePicker
                      selected={formData.expiry_date}
                      onChange={handleExpiryDateChange}
                      dateFormat="dd/MM/yyyy"
                      placeholderText="dd/mm/yyyy"
                      className="w-full px-3 focus:outline-none text-sm"
                    />
                    <span className="bg-white font-nunito absolute left-2 font-semibold px-1 text-xs top-0 text-[#102048] translate-y-[-50%]">
                      Expiry Date
                    </span>
                  </div>

                  {/* <div className="relative border-[#C1CFEF] py-2  border w-full flex-1 rounded-xl">
                        <DatePicker
                        bordered={false}
                        name={"expiry_date"}
                          selected={formData.expiry_date}
                          onChange={(date)=>handleDate(date)}
                          dateFormat="dd/MM/yyyy"
                          className="w-full px-2 focus:outline-none"
                        />
                        <span className="bg-white absolute font-nunito left-2 px-1 font-semibold text-xs top-0 text-[#102048] translate-y-[-50%]">
                          Expiry Date
                        </span>
                    </div> */}

                  <Input
                    name={"code"}
                    label="Product Code"
                    placeholder={"#00000"}
                    onChange={handleChange}
                    value={formData.code}
                  ></Input>
                </div>
                <div className=" grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                  <div className="col-span-3 md:col-span-1">
                    <Input
                      name={"minimum_stock"}
                      value={formData.minimum_stock}
                      label="Minimum Stock"
                      placeholder={"1"}
                      onChange={handleChange}
                      error={formErrors.minimum_stock} // Pass the error message for the 'name' field
                      setFormErrors={setFormErrors}
                    ></Input>
                  </div>

                  <div className="col-span-3 md:col-span-1">
                    {/* {console.log("is Edit " + isEditMode)}
                    {console.log(
                      "service  " + formData.product_type === "service"
                    )} */}
                    <select
                      name="product_type"
                      value={formData.product_type}
                      onChange={handleChange}
                      className="select w-full text-[#102048] font-normal placeholder:text-[#91919F] bg-transparent outline-none pl-[15px]  text-sm rounded-[10px] border border-[#C1CFEF] focus:outline-none"
                      style={{ maxHeight: "300px", overflowY: "scroll" }}
                    >
                      {/* <option disabled=""> Select Product Type</option> */}
                      <option
                        value="standard"
                        selected={
                          isEditMode && formData.product_type === "standard"
                        }
                      >
                        Standard
                      </option>
                      <option
                        value="service"
                        selected={
                          isEditMode && formData.product_type === "service"
                        }
                      >
                        Service
                      </option>
                    </select>
                  </div>
                </div>
                <div className=" grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                  <Input
                    name={"color"}
                    label="Product Color Name"
                    placeholder={"black"}
                    onChange={handleChange}
                    value={formData.color}
                  ></Input>
                  <div>
                    <div
                      ref={colorRef}
                      onClick={() => setShowPicker(!showPicker)}
                      className="flex flex-col relative cursor-pointer"
                    >
                      <CgColorPicker className="absolute right-3 top-4" />
                      <label className="absolute font-nunito text-xs text-[#102048] -top-[10px] left-[12px] bg-white px-1 font-semibold">
                        Product Color
                      </label>
                      <div className="input p-2 input-bordered border-[#e5e7eb] border-[1px] w-full mb-[10px] focus:outline-none rounded-lg bg-white text-xs">
                        {colorCode ? (
                          <p className="mt-[6px] font-nunito text-black">
                            {colorCode}
                          </p>
                        ) : (
                          <p className="mt-[6px] font-nunito text-gray-400">
                            Pick Color
                          </p>
                        )}
                      </div>
                      {/* <input
                      type="text"
                      name="color_picker"
                      placeholder="Pick Color"
                      className="input p-2 input-bordered border-[#e5e7eb] border-[1px] w-full mb-[10px] focus:outline-none rounded-lg bg-white text-xs"
                    /> */}
                      {showPicker && (
                        <SketchPicker
                          color={formData.color_code}
                          className="absolute top-0 -right-60 z-50"
                          onChangeComplete={handleChangeComplete}
                        />
                      )}
                    </div>
                  </div>
                </div>
                <div
                  className={`${
                    isQuick ? "md:flex-row hidden" : ""
                  } flex flex-col items-center  gap-4 mt-6 relative`}
                >
                  <label className="absolute font-nunito text-xs text-[#102048] -top-[10px] left-[12px] bg-white px-1 font-semibold">Description & Features</label>
                  <ReactQuill
                    name={"description"}
                    value={formData.description}
                    onChange={handleDescriptionChange}
                    placeholder="Product Description & Features..."
                    theme="snow"
                    className="custom-quill p-2 border-[#e5e7eb] border-[1px] w-full mb-[10px] rounded-lg bg-white text-xs "
                  />
                  {/* <TextArea
                    label={"Description & Features"}
                    name={"description"}
                    placeholder={"Product Description & Features..."}
                    onChange={handleChange}
                    value={formData.description}
                  ></TextArea> */}
                  {/* <TextArea
                    label={"Warranty Details"}
                    name={"warrenty"}
                    placeholder={"Product Warranty Details..."}
                    onChange={handleChange}
                    value={formData.warrenty}
                  ></TextArea> */}
                </div>

                {/* <input
                      checked={formData.minimum_stock} // Check the checkbox if formData.have_variant has a value
                      type="text"
                      value={formData.minimum_stock}
                      className="rounded-[6px]"
                      name="minimum_stock"
                      onChange={handleChange}
                    />
                    <p className="text-[#91919F]">Minimum Stock</p> */}
              </div>
            )}
            <div className="flex items-center justify-center mt-3">
              <button
                type="submit"
                className="bg-[#407BFF] rounded-[5px] text-[#FFF] text-sm font-nunito font-bold py-2.5 px-[67px] flex items-center gap-2"
              >
                <BiSave className="text-xl"></BiSave>{" "}
                <span>{isEditMode ? "Update Product" : "Add Product"}</span>
              </button>
            </div>
          </div>
        </form>
      )}
    </>
  );
};

ProductEditForm.defaultProps = {
  isQuick: false,
  productForm: true,
};

export default ProductEditForm;
