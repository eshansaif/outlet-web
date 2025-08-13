import React from "react";
import { Link } from "react-router-dom";

const InvoiceHistory = (props) => {
  const { activeTab, loadingCallback } = props;
  return (
    <>
      <div className="bg-white rounded-[16px] px-4 py-4">
        <div className="flex justify-between mb-3">
          <h2 className="font-nunito font-[600] text-[22px] text-[#000232]">
            Invoice History
          </h2>
          <Link
            to={`/wholesaler-invoice-history/20`}
            className="font-lato font-[600] text-[12px] underline text-[#034AFF]"
          >
            View All
          </Link>
        </div>

        <div class="grid grid-cols-4 sm:grid-cols-6 gap-1 font-nunito font-[700] text-[14px] text-[#000232]">
          <div class=" py-[8px]">Invoice ID</div>
          <div class="py-[8px] text-center hidden sm:block">Date/Time</div>
          <div class="py-[8px] text-center">Amount</div>
          <div class="py-[8px] text-center">Due</div>
          <div class="py-[8px] text-center">Status</div>
          <div class="py-[8px] text-right hidden sm:block">Action</div>
        </div>

        <div class="border-t-[1px] border-solid border-[#E3EDF6] py-[8px] font-nunito font-[500] text-[#000232] grid grid-cols-4 sm:grid-cols-6  items-center">
          <div class="text-[#000232] text-[14px]">#07896</div>
          <div class="text-center hidden sm:block">
            <div className="text-[14px] text-[#000000]">10 dec 2023</div>
            <div className="font-[600] text-[14px] text-[#87889E]">
              15 min ago
            </div>
          </div>
          <div class="text-[16px] text-[#000000] text-center">100</div>
          <div class="text-[16px] text-[#000000] text-center">10</div>
          <div className="text-[16px] text-[#0B8B00] text-center hidden sm:block">
            Completed
          </div>
          <div class="text-[12px] font-nunito font-[700] flex flex-col lg:flex-row gap-2 justify-end items-center">
            <a
              class="block border-[1px] border-solid border-[#407BFF] text-[#407BFF] hover:text-[#407BFF] rounded-[5px] px-[5px] pt-[2px] pb-[0px]"
              href={`/invoice/1`}
            >
              VIEW
            </a>
          </div>
        </div>

        <div class="border-t-[1px] border-solid border-[#E3EDF6] py-[8px] font-nunito font-[500] text-[#000232] grid grid-cols-4 sm:grid-cols-6  items-center">
          <div class="text-[#000232] text-[14px]">#07896</div>
          <div class="text-center hidden sm:block">
            <div className="text-[14px] text-[#000000]">10 dec 2023</div>
            <div className="font-[600] text-[14px] text-[#87889E]">
              15 min ago
            </div>
          </div>
          <div class="text-[16px] text-[#000000] text-center">100</div>
          <div class="text-[16px] text-[#000000] text-center">10</div>
          <div className="text-[16px] text-[#0B8B00] text-center hidden sm:block">
            Completed
          </div>
          <div class="text-[12px] font-nunito font-[700] flex flex-col lg:flex-row gap-2 justify-end items-center">
            <a
              class="block border-[1px] border-solid border-[#407BFF] text-[#407BFF] hover:text-[#407BFF] rounded-[5px] px-[5px] pt-[2px] pb-[0px]"
              href={`/invoice/1`}
            >
              VIEW
            </a>
          </div>
        </div>

        <div class="border-t-[1px] border-solid border-[#E3EDF6] py-[8px] font-nunito font-[500] text-[#000232] grid grid-cols-4 sm:grid-cols-6  items-center">
          <div class="text-[#000232] text-[14px]">#07896</div>
          <div class="text-center hidden sm:block">
            <div className="text-[14px] text-[#000000]">10 dec 2023</div>
            <div className="font-[600] text-[14px] text-[#87889E]">
              15 min ago
            </div>
          </div>
          <div class="text-[16px] text-[#000000] text-center">100</div>
          <div class="text-[16px] text-[#000000] text-center">10</div>
          <div className="text-[16px] text-[#0B8B00] text-center hidden sm:block">
            Completed
          </div>
          <div class="text-[12px] font-nunito font-[700] flex flex-col lg:flex-row gap-2 justify-end items-center">
            <a
              class="block border-[1px] border-solid border-[#407BFF] text-[#407BFF] hover:text-[#407BFF] rounded-[5px] px-[5px] pt-[2px] pb-[0px]"
              href={`/invoice/1`}
            >
              VIEW
            </a>
          </div>
        </div>


      </div>
    </>
  );
};

export default InvoiceHistory;
