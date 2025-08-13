import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../context/context";

const PurchasesReturnItem = (props) => {
  const { invoice, className } = props;
  const { config, state } = useContext(AppContext);
  const { BASE_URL } = config;
  const navigate = useNavigate();

  const handleClick = (e) => {
    navigate(`/purchase-return/${invoice.name}`);
  };

  return (
    <div className="border-t-[1px] border-solid border-[#E7EBF4] py-[13px] font-nunito grid grid-cols-5 sm:grid-cols-6 items-center">
      <div className="text-[14px]">
        <h1 className="text-[#000232] font-[500]">{invoice.name}</h1>
        <p className="text-[#87889E] font-[700]">{invoice.sname}</p>
      </div>

      <div className="text-[14px] text-[#000] font-[500] text-center">10 dec 2023</div>
      <div className="text-[14px] text-[#000] font-[500] text-center">10 dec 2023</div>
      <div className="text-[14px] text-[#000] font-[500] text-center hidden sm:block">1000</div>

      <div className="flex flex-row justify-center">
        <label class="relative inline-flex items-center cursor-pointer">
          <input type="checkbox" value="" class="sr-only peer" />
          <div class="w-11 h-6 bg-white border-1 border-solid border-[#FF0303] rounded-full peer-checked:bg-[#407BFF] peer-checked:border-[#407BFF] peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-[#FF0303] after:border-[#FF0303] after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:after:bg-[#407BFF] peer:after:bg-[#FF0303]"></div>
        </label>
      </div>

      <div className="text-[12px] font-nunito font-[700] flex flex-col lg:flex-row gap-2 justify-end items-center">
        <a className="block border-[1px] border-solid border-[#407BFF] text-[#407BFF] hover:text-[#407BFF] rounded-[5px] px-[5px] pt-[2px] pb-[0px]" onClick={()=>handleClick()}>VIEW</a>
        <a className="block rounded-[5px] text-[#FFF] hover:text-[#FFF] bg-[#FF0303] px-[5px] pt-[2px] pb-[2px]" href="#">Delete</a>
      </div>
    </div>
  );
};

PurchasesReturnItem.defaultProps = { className: null };

export default PurchasesReturnItem;
