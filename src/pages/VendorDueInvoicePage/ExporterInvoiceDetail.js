
import qrCode from "../../assets/images/qr_code.png";
import React, { useState } from 'react';
import QRCode from "react-qr-code";
import { formatPhoneNumber, numberToWords, formatPrice,invoiceCalculate } from '../../utils/Common';
import { useNavigate } from 'react-router-dom';
const BASE_URL = process.env.REACT_APP_ROOT_URL;


const ExporterInvoiceDetail = props => {
  const navigate = useNavigate();
  const {
    invoice,
    invoiceSetting,
    invoiceCondition,
    paperSize,
    deliveryMode,
  } = props;
  const invoiceDate = new Date(invoice?.exporter?.invoice_date);
  const year = invoiceDate.getFullYear();
  const month = String(invoiceDate.getMonth() + 1).padStart(2, '0');
  const monthName = invoiceDate.toLocaleString("en-US", { month: "long" });
  const day = String(invoiceDate.getDate()).padStart(2, '0');
  const hours = String(invoiceDate.getHours() % 12).padStart(2, '0');
  const minutes = String(invoiceDate.getMinutes()).padStart(2, '0');
  const ampm = invoiceDate.getHours() >= 12 ? 'PM' : 'AM';
  const [id, setId] = useState('')
  const formattedDate = `${year}-${month}-${day}`;
  const formattedDateTime = `${day} ${monthName} ${year} ( ${hours}:${minutes}${ampm} )`;
  const shop_logo = invoice?.store?.shop_logo ? invoice?.store?.shop_logo : `${BASE_URL}/layoutlogo.svg`;
  let totalQty = 0;
  let totalItems = 0;
  let totalPrice = 0;
  const userInfo = invoice?.store;
  const invoiceCreator = invoice?.exporter;

  return (
    <div className="rounded-[25px] px-[50px] py-[50px] bg-white mt-[30px]">
      <h2 className="text-center font-nunito font-bold text-[50px] text-[#000] mb-[25px]">
        <img src={shop_logo} alt={invoice?.store?.shop_name} className={' excludeFromPdf mx-auto w-1/2 md:w-2/3 max-w-[320px]'} />
      </h2>
      <p className="text-center font-nunito font-[600] text-[24px] text-[#000] mb-5">
        {userInfo?.shop_name &&
          <p className='capitalize text-[22px] font-semibold'>{userInfo?.shop_name} </p>
        }
        {userInfo?.shop_address &&
          <p>{userInfo?.shop_address}</p>
        }
        {userInfo?.mobile_number &&
          <p>{formatPhoneNumber(userInfo?.mobile_number, '')}</p>
        }
      </p>

      <div className="flex flex-row justify-between mb-5">
        <div className="w-[65%]">
          <div className="flex flex-row gap-2">
            <div className="w-[50%] font-nunito">
              <h2 className="text-[24px] font-bold mb-2">Exporter info</h2>

              <div className="flex flex-row gap-2 text-[24px] mb-2">
                <div className="font-bold">NAME:</div>
                <div className="font-[400]">{invoiceCreator?.exporter_name}</div>
              </div>

              <div className="flex flex-row gap-2 text-[24px] mb-2">
                <div className="font-bold">NID:</div>
                <div className="font-[400]">{invoiceCreator?.exporter_nid}</div>
              </div>

              <div className="flex flex-row gap-2 text-[24px]">
                <div className="font-bold">PHONE:</div>
                <div className="font-[400]">{invoiceCreator?.exporter_phone}</div>
              </div>
            </div>
            {/* <div className="w-[50%] font-nunito">
              <h2 className="text-[24px] font-bold mb-2">Receiver Info</h2>

              <div className="flex flex-row gap-2 text-[24px] mb-2">
                <div className="font-bold">NAME:</div>
                <div className="font-[400]">{invoice?.user_info?.user_name}</div>
              </div>

              <div className="flex flex-row gap-2 text-[24px] mb-2">
                <div className="font-bold">EMAIL:</div>
                <div className="font-[400]">{invoice?.user_info?.email}</div>
              </div>

              <div className="flex flex-row gap-2 text-[24px]">
                <div className="font-bold">ID:</div>
                <div className="font-[400]">#{invoice?.user_info?.id}</div>
              </div>
            </div> */}
          </div>
        </div>

        <div className="w-[25%] flex justify-end">
          <QRCode className="w-full object-contain" value={BASE_URL + '/exporter-due-invoice/' + invoice?.exporter?.invoice_id} size={100} />
        </div>
      </div>

      <div className="flex justify-between font-nunito font-bold text-[36px] px-[15px] py-[10px] text-[#FFF] bg-[#3056FA] mb-3">
        <div>Bill INV #{invoice?.exporter?.invoice_id}</div>
        <div>{formattedDateTime}</div>
      </div>

      <div className="w-full mb-[130px]">
        <div className="p-2 font-nunito font-bold text-[24px] text-[#000] flex flex-row justify-between border-b-[1px] border-solid border-[#E7EBF4]">
          <div>Status</div>
          <div>Amount</div>
        </div>

        <div className="p-2 font-nunito font-[400] text-[24px] text-[#000] flex flex-row justify-between border-b-[1px] border-solid border-[#E7EBF4]">
          <div>Previous Due</div>
          <div>{formatPrice(invoice?.due_status?.previous_due)} {invoice?.store?.base_currency ? invoice?.store?.base_currency : ' BDT'}</div>
        </div>

        <div className="p-2 font-nunito font-[400] text-[24px] text-[#000] flex flex-row justify-between border-b-[1px] border-solid border-[#E7EBF4]">
          <div>Current Pay</div>
          <div>{formatPrice(invoice?.due_status?.current_pay)} {invoice?.store?.base_currency ? invoice?.store?.base_currency : ' BDT'}</div>
        </div>

        {/* <div className="p-2 font-nunito font-[400] text-[24px] text-[#000] flex flex-row justify-between border-b-[1px] border-solid border-[#E7EBF4]">
          <div>Current Due</div>
          <div>{invoice.previous_due - invoice.paid_amount}</div>
        </div> */}

        <div className="p-2 font-nunito font-[700] text-[24px] text-[#000] flex flex-row justify-between">
          <div className="w-[70%] text-right">Current Due</div>
          <div className="w-[20%] text-right">{formatPrice(invoice?.due_status?.current_due)} {invoice?.store?.base_currency ? invoice?.store?.base_currency : ' BDT'}</div>
        </div>
      </div>

      <p className="font-nunito font-[500] text-[34px] text-[#102048] mb-5 text-center">
        In word: {numberToWords(formatPrice(invoice?.due_status?.current_pay))} taka only
      </p>

      <div className="font-nunito font-[400] text-[36px] px-[5px] py-[10px] text-[#FFF] bg-[#034AFF] text-center mb-[130px]">
        You saved 0Tk in this purchase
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

export default ExporterInvoiceDetail;
