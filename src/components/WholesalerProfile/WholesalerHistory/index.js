import React from "react";

const WholesalerHistory = (props) => {
  const { activeTab, loadingCallback } = props;
  return (
    <>
      <div className="bg-[#F8F9FA] rounded-[16px] px-[2%] py-[2%] mb-[25px]">
        <h2 className="font-nunito font-[600] text-[22px] mb-[20px] text-[#000232]">
          Wholesaler History
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white border-1 border-solid border-[#29B170] rounded-[16px] p-[5%]">
            <div className="font-nunito font-bold text-[12px] text-[#29B170]">
              Total Purchase Amount
            </div>
            <div className="font-nunito font-[500] text-[24px] text-[#29B170]">
              5,959.68
            </div>
          </div>

          <div className="bg-white border-1 border-solid border-[#347AE2] rounded-[16px] p-[5%]">
            <div className="font-nunito font-bold text-[12px] text-[#347AE2]">
              Total Due
            </div>
            <div className="font-nunito font-[500] text-[24px] text-[#347AE2]">
              5,369.25
            </div>
          </div>

          <div className="bg-white border-1 border-solid border-[#FF7A00] rounded-[16px] p-[5%]">
            <div className="font-nunito font-bold text-[12px] text-[#FF7A00]">
              Last Purchase Date
            </div>
            <div className="font-nunito font-[500] text-[24px] text-[#FF7A00]">
              10 Jan 2024
            </div>
          </div>

          <div className="bg-white border-1 border-solid border-[#9B54E1] rounded-[16px] p-[5%]">
            <div className="font-nunito font-bold text-[12px] text-[#9B54E1]">
              Total Purchase Product
            </div>
            <div className="font-nunito font-[500] text-[24px] text-[#9B54E1]">
              24
            </div>
          </div>

          <div className="bg-white border-1 border-solid border-[#FF4E4E] rounded-[16px] p-[5%]">
            <div className="font-nunito font-bold text-[12px] text-[#FF4E4E]">
              Number of Return Product
            </div>
            <div className="font-nunito font-[500] text-[24px] text-[#FF4E4E]">
              5
            </div>
          </div>

          <div className="bg-white border-1 border-solid border-[#249FE4] rounded-[16px] p-[5%]">
            <div className="font-nunito font-bold text-[12px] text-[#249FE4]">
              Total Invoice
            </div>
            <div className="font-nunito font-[500] text-[24px] text-[#249FE4]">
              20
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WholesalerHistory;
