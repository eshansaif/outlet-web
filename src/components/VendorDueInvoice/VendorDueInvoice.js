import React from "react";
import qrCode from "../../assets/images/qr_code.png";

const VendorDueInvoice = () => {
  return (
    <div className="rounded-[25px] px-[50px] py-[50px] bg-white mt-[30px]">
      <h2 className="text-center font-nunito font-bold text-[50px] text-[#000] mb-[25px]">
        Company Logo
      </h2>
      <p className="text-center font-nunito font-[600] text-[24px] text-[#000] mb-5">
        National Enterprise
        <br /> 10/12 Kamal Ataturk Avenue,
        <br /> Banani Dhaka-1213 +01276 455 063
      </p>

      <div className="flex flex-row justify-between mb-5">
        <div className="w-[45%]">
          <div className="flex flex-row gap-2">
            <div className="w-[50%] font-nunito">
              <h2 className="text-[24px] font-bold mb-2">Customer info</h2>

              <div className="flex flex-row gap-2 text-[24px] mb-2">
                <div className="font-bold">NAME : </div>
                <div className="font-[400]">Customer Name</div>
              </div>

              <div className="flex flex-row gap-2 text-[24px] mb-2">
                <div className="font-bold">EMAIL : </div>
                <div className="font-[400]">jgfyg@gmail.com</div>
              </div>

              <div className="flex flex-row gap-2 text-[24px]">
                <div className="font-bold">PHONE : </div>
                <div className="font-[400]">01234 567824</div>
              </div>
            </div>
            <div className="w-[50%] font-nunito">
              <h2 className="text-[24px] font-bold mb-2">Receiver Info</h2>

              <div className="flex flex-row gap-2 text-[24px] mb-2">
                <div className="font-bold">NAME : </div>
                <div className="font-[400]">Receiver Info</div>
              </div>

              <div className="flex flex-row gap-2 text-[24px] mb-2">
                <div className="font-bold">EMAIL : </div>
                <div className="font-[400]">jgfyg@gmail.com</div>
              </div>

              <div className="flex flex-row gap-2 text-[24px]">
                <div className="font-bold">ID : </div>
                <div className="font-[400]">#646854</div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-[25%] flex justify-end">
          <img src={qrCode} width={172} />
        </div>
      </div>

      <div className="flex justify-between font-nunito font-bold text-[36px] px-[15px] py-[10px] text-[#FFF] bg-[#3056FA] mb-3">
        <div>Bill INV #365498</div>
        <div>11/02/2024</div>
      </div>

      <div className="w-full mb-[130px]">
        <div className="p-2 font-nunito font-bold text-[24px] text-[#000] flex flex-row justify-between border-b-[1px] border-solid border-[#E7EBF4]">
          <div>Status</div>
          <div>Amount</div>
        </div>

        <div className="p-2 font-nunito font-[400] text-[24px] text-[#000] flex flex-row justify-between border-b-[1px] border-solid border-[#E7EBF4]">
          <div>Previous Due</div>
          <div>0,000.00</div>
        </div>

        <div className="p-2 font-nunito font-[400] text-[24px] text-[#000] flex flex-row justify-between border-b-[1px] border-solid border-[#E7EBF4]">
          <div>Current Pay</div>
          <div>0,000.00</div>
        </div>

        <div className="p-2 font-nunito font-[400] text-[24px] text-[#000] flex flex-row justify-between border-b-[1px] border-solid border-[#E7EBF4]">
          <div>Current Due</div>
          <div>0,000.00</div>
        </div>

        <div className="p-2 font-nunito font-[700] text-[24px] text-[#000] flex flex-row justify-between">
          <div className="w-[70%] text-right">Current Due</div>
          <div className="w-[20%] text-right">0,000.00</div>
        </div>
      </div>

      <p className="font-nunito font-[500] text-[34px] text-[#102048] mb-5 text-center">
        In word: Two thousand eight hundred taka only
      </p>

      <div className="font-nunito font-[400] text-[36px] px-[5px] py-[10px] text-[#FFF] bg-[#034AFF] text-center mb-[130px]">
        You saved 2000Tk in this purchase
      </div>

      <div className="p-2 font-nunito font-[600] text-[24px] text-[#000] underline flex flex-row justify-between mb-[90px]">
        <div>Customer Signature</div>
        <div>Seller Signature</div>
      </div>

      <div className="text-center text-[#FF6C02] font-nunito font-bold text-[40px] mb-[0px]">
        Thanks for Purchase
      </div>

      <div className="text-center text-[#000000] font-nunito font-[400] text-[16px] mb-[50px]">
        A Product of SQUAD INNOVATORS
      </div>
    </div>
  );
};

export default VendorDueInvoice;
