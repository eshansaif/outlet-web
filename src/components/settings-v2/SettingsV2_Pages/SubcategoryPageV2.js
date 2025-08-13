import React, { useContext, useState, useRef, useEffect } from "react";
// import Breadcrumb from '../Settings_components/Breadcrumb.js';
// import Table from '../Settings_components/Table.js';
//import { subcategory } from '../../../data/data';
import { AppContext } from "../../../context/context.js";
import axios from "axios";
import Pagination from "../../../utils/pagination.js";
import Breadcrumb from "../SettingsV2Components.jsx/Breadcrumb.js";
import Table from "../SettingsV2Components.jsx/Table.js";
import { Helmet } from "react-helmet-async";

const SubcategoryPageV2 = () => {
  const { state, isLoading, updateSubCategoryList } = useContext(AppContext);
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 20;

  useEffect(() => {
    getSubCategory(currentPage);
  }, [currentPage]);

  const onPageChange = (page) => {
    setCurrentPage(page);
  };

  const [subCategory, setSubCategory] = useState([state.subCategoryList]);
  const token = localStorage.getItem("token");

  const [loader, setLoader] = useState(true);

  const getSubCategory = (page) => {
    axios
      .get(
        `${process.env.REACT_APP_API_URL}sub-category?page=${page}&limit=${perPage}`,
        {
          headers: {
            authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        console.log(response);

        if (response.data.success) {
          setLoader(false);
          setSubCategory(response.data.data);
          updateSubCategoryList(response.data.data.data);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const shouldRenderPagination = subCategory?.total > perPage;
  return (
    <div className="rounded-[27px]" style={{ backgroundColor: "#FAFAFA" }}>
      <Helmet>
        <title>Outlet Expense | Settings | Sub Category Settings</title>
      </Helmet>
      <Breadcrumb title="Sub Category"></Breadcrumb>
      <Table
        data={subCategory}
        type="subCategory"
        getSubCategory={getSubCategory}
      ></Table>
      {shouldRenderPagination && (
        <Pagination
          currentPage={currentPage}
          lastPage={subCategory.last_page}
          onPageChange={onPageChange}
        />
      )}
      <div className="w-full relative px-10 md:px-[27px] overflow-x-auto sm:rounded-lg">
        {loader && <div className="custom-loader"></div>}
      </div>
    </div>
  );
};

export default SubcategoryPageV2;
