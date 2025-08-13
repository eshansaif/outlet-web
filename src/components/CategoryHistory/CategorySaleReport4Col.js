// import  { useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import { AppContext } from "../../context/context";
import { formatPrice, formatDate } from "../../utils/Common";

const CategorySaleReport4Col = (props) => {
  const { CategoryHistory } = props;
  const created_at = CategoryHistory.created_at;
  const categoryName = CategoryHistory.sales_details.product_info.category.name
  // const { config, state } = useContext(AppContext);
  // const { BASE_URL } = config;
  // const navigate = useNavigate();

  return (
    <div className="border-b-[1px] text-sm border-solid border-[#E7EBF4] py-[13px] font-nunito grid grid-cols-4 items-start">
      {/* Most Selling Category*/}
      <div className="">
        <h1 className="text-[#000] font-[500]">{formatDate(invoice.date)}</h1>
        <p className="text-[#87889E] font-[600] text-xs">{invoice.time}</p>
      </div>
      {/* Total sell unit */}
      <div className=" text-[#000] font-[500] text-center">{invoice.price}</div>
      {/* due */}
      <div className=" text-[#000] font-[500] text-center">{invoice.due}</div>
      {/* Total Sale Amount*/}
      <div className=" text-[#000] font-[500] text-right">{invoice.due}</div>
    </div>
  );
};

CategorySaleReport4Col.defaultProps = { className: null };

export default CategorySaleReport4Col;
