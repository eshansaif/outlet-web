import React from 'react';
import { formatPhoneNumber,numberToWords, formatPrice, invoiceCalculate } from '../../../utils/Common';
import Watermark from '../Watermark/Watermark';
import './PdfHtmlContent.css';



import QRCode from 'react-qr-code';

const PdfHtmlContent = props => {
  const { invoice, invoiceSetting } = props;
  const BASE_URL = process.env.REACT_APP_ROOT_URL;
  const invoiceDate = new Date(invoice.created_at);
  const year = invoiceDate.getFullYear();
  const month = String(invoiceDate.getMonth() + 1).padStart(2, '0');
  const day = String(invoiceDate.getDate()).padStart(2, '0');
  const hours = String(invoiceDate.getHours() % 12).padStart(2, '0');
  const minutes = String(invoiceDate.getMinutes()).padStart(2, '0');
  const ampm = invoiceDate.getHours() >= 12 ? 'PM' : 'AM';

  //const shop_logo = `${BASE_URL}/layoutlogo.svg`;
  const formattedDate = `${year}-${month}-${day}`;
  const formattedDateTime = `${day}/${month}/${year} ${hours}:${minutes}${ampm}`;
  let totalQty = 0;
  let totalPrice = 0;
  const shop_logo = invoiceSetting?.shop_logo ? invoiceSetting?.shop_logo : `${BASE_URL}/layoutlogo.svg`;


  const fetchImage = async () => {
    try {
      const imageResponse = await fetch("https://api-outlet-expense.squadinnovators.com/uploads/61-test/1700124528.jpg");

      if (!imageResponse.ok) {
        throw new Error(`Failed to fetch image: ${imageResponse.status}`);
      }

      const imageBlob = await imageResponse.blob();
      const reader = new FileReader();
      reader.onload = () => {
        const base64DataURL = `data:image/jpeg;base64,${reader.result}`;
        const imageElement = document.createElement('img');
        //imageElement.crossOrigin = 'anonymous';
        imageElement.className = 'h-[100px]';
        imageElement.src = base64DataURL;
        imageElement.alt = 'Invoice Logo';

        const invoiceLogoElement = document.querySelector('.invoice-logo-pdf');
        invoiceLogoElement.appendChild(imageElement);
      };
      reader.onerror = error => console.error('Failed to read image data:', error);
      reader.readAsDataURL(imageBlob);
    } catch (error) {
      console.error('Error fetching image:', error);
    }
  };

  //fetchImage();


  return (
    <div id="pdfConentAreas" className="pdfConentAreas">
      <div id="invoice-detail-page" className="invoice-detail-page font-nunito">
        {/* <div className="invoice-info">
          <h1>Invoice</h1>
          <p>{invoice.invoice_id}</p>
          <p>{formattedDate}</p>
        </div> */}
        <div className="invoice-header">
          <div className="invoice-logo font-nunito font-semibold mx-auto w-[100px] h-[90px] md:w-[551px] md:h-[175px] text-center text-18">
            <img
            // src={shop_logo}
            //  alt={invoice.invoice_id}
             className="mx-auto p-3" />
            <div className='my-2'>
              <p>{invoice?.user_info?.invoice_settings?.shop_name} <br />
                {invoice?.user_info?.invoiceSetting?.shop_address}<br />
                {formatPhoneNumber(invoice?.user_info?.phone, invoice?.user_info?.country_code)}</p>
            </div>
          </div>

          {/* <div>
            <h1 className='font-bold text-[20px] font-nunito '>{invoiceSetting.shop_name}</h1>
            <p className="mt-1 mb-1 text-13 font-semibold text-gray-700 font-nunito">{invoiceSetting.shop_address}</p>
            <p className="text-blue-500 font-nunito text-12 font-bold">Mobile: +880 1726594320</p>
          </div> */}
        </div>
        {/* <DashedLine /> */}

        <div className="invoice-customer flex justify-between m-3 items-center">
          <div className="text-black font-nunito text-24 leading-140">
            <p className='mb-2'> <span className='font-semibold'>Customer Name</span>  :  {invoice.customer_name} </p>
            <p className='mb-2'><span className='font-semibold'>Customer Phone</span> :  {invoice.country_code}{invoice.customer_phone}</p>
            <p className='mb-2'><span className='font-semibold'> Customer ID </span> : {invoice.customer_id}</p>
            <p className='mb-2'><span className='font-semibold'> Invoice Date </span>: {formattedDateTime} </p>
          </div>
          <div className="w-[100px]">
            <QRCode className="w-full object-contain" value={BASE_URL + '/invoice/' + invoice.invoice_id} size={100} />
          </div>
        </div>

        <div style={{ width: '100%', backgroundColor: '#3056FA', padding: '10px', textAlign: 'center', margin: '15px auto' }}>
          <p className="text-white font-nunito text-14 font-bold uppercase">Invoice No: {invoice.invoice_id}</p>
        </div>

        <div className={`invoice-items`}>
          <table className={`table ${'h-[600px]' ? 'overflow-x-scroll' : 'overflow-x-hidden'}`}>
            <thead>
              <tr className="text-gray-900 font-nunito text-base font-semibold leading-normal tracking-wide relative">
                <th><span className="hidden md:inline-block">Item</span> Name</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Warranties</th>
                <th className='absolute right-0'>Total</th>
              </tr>
            </thead>
            <tbody>
              <Watermark watermark_text={invoiceSetting?.watermark_text} watermark_type={invoiceSetting?.watermark_type}></Watermark>
              {invoice?.sales_details && invoice?.sales_details?.map((item) => {
                totalQty += Number(item.qty);
                totalPrice += Number(item.qty * item.price);
                const subtotalPrice = formatPrice(item.qty * item.price);
                return (
                  <tr key={item.id} className="text-blue-gray-500 font-nunito text-[16px] relative">
                    <td>{item?.product_info?.name}</td>
                    <td>{item.qty}</td>
                    <td>{item.price}</td>
                    <td>{item?.product_info?.warrenty ? item?.product_info?.warrenty : '        '}</td>
                    <td className='text-gray-900 font-nunito  font-bold absolute right-0'>{subtotalPrice}{invoice?.user_info?.invoiceSetting?.currency_info?.code ? invoice?.user_info?.invoiceSetting?.currency_info?.code : ' BDT'}</td>
                  </tr>
                );
              }
              )}
            </tbody>
          </table>
        </div>
        {/* <DashedLine2 /> */}
        <br />
        <div className='flex justify-between'>
          <div className="terms-condition font-semibold text-[18px]">
            <p>{invoice?.user_info?.invoice_settings?.condition}</p>
          </div>
          <div className="invoice-summary ">

            <p className='flex mt-2 justify-between text-navy-800 font-nunito font-semibold gap-3'>
              <span>TOTAL ITEMS</span>
              <span>{totalQty}</span>
            </p>

            <p className='flex mt-2 justify-between text-navy-800 font-nunito font-semibold gap-3'>
              <span>SUB TOTAL</span>
              <span>{totalPrice}{invoice?.user_info?.invoiceSetting?.currency_info?.code ? invoice?.user_info?.invoiceSetting?.currency_info?.code : ' BDT'}</span>
            </p>

            <p className='flex mt-2 justify-between text-blue-gray-500 font-nunito font-semibold gap-5'>
              <span>DISCOUNT</span>
              <span>{formatPrice(invoice.discount ? invoice.discount : 0)}{invoice?.user_info?.invoiceSetting?.currency_info?.code ? invoice?.user_info?.invoiceSetting?.currency_info?.code : ' BDT'}</span>
            </p>
            <p className='flex mt-2 justify-between text-blue-gray-500 font-nunito font-semibold gap-5'>
              <span>Vat {''}</span>
              <span>{invoice.vat ? formatPrice(invoice.vat) : 0.00}{invoice?.user_info?.invoiceSetting?.currency_info?.code ? invoice?.user_info?.invoiceSetting?.currency_info?.code : ' BDT'}</span>
            </p>
            <p className='flex mt-2 justify-between text-blue-gray-500 font-nunito font-semibold gap-5'>
              <span>Service Charge {''}</span>
              <span>{invoice.tax ? formatPrice(invoice.tax) : 0.00}{invoice?.user_info?.invoiceSetting?.currency_info?.code ? invoice?.user_info?.invoiceSetting?.currency_info?.code : ' BDT'}</span>
            </p>
            <hr></hr>
            <p className='flex mt-2 justify-between text-navy-800 font-nunito font-semibold gap-3'>
              <span>Grand Total</span>
              <span>{formatPrice(invoiceCalculate(invoice).grandTotal)}{invoice?.user_info?.invoiceSetting?.currency_info?.code ? invoice?.user_info?.invoiceSetting?.currency_info?.code : ' BDT'}</span>
            </p>
            <p className='flex mt-2 justify-between text-navy-800 font-nunito font-semibold gap-3'>
              <span>Paid Amount</span>
              <span>{invoice.paid_amount && invoice.paid_amount!='' ? formatPrice(invoice.paid_amount): formatPrice(0)}{invoice?.user_info?.invoiceSetting?.currency_info?.code ? invoice?.user_info?.invoiceSetting?.currency_info?.code : ' BDT'}</span>
            </p>
            <hr></hr>
            <p className='flex mt-2 justify-between text-navy-800 font-nunito font-semibold gap-3'>
              <span>Due Amount</span>
              <span>{formatPrice(invoiceCalculate(invoice).dueAmount) }{invoice?.user_info?.invoiceSetting?.currency_info?.code ? invoice?.user_info?.invoiceSetting?.currency_info?.code : ' BDT'}</span>
            </p>
          </div>
        </div>
        <p className='text-gray-900 mt-3 font-nunito text-[18px] font-semibold leading-normal text-center'>In Word: {numberToWords(formatPrice(invoiceCalculate(invoice).grandTotal))} taka only</p>
        <div style={{ width: '100%', backgroundColor: '#034AFF', padding: '10px', textAlign: 'center', margin: '25px auto' }}>
          <p className="text-white font-nunito text-14 font-bold">You saved {formatPrice(invoice.discount ? invoice.discount : 0)}{invoice?.user_info?.invoiceSetting?.currency_info?.code ? invoice?.user_info?.invoiceSetting?.currency_info?.code : ' BDT'} in this purchase </p>
        </div>
        <div>
          {/* <div className='flex justify-between'>
            <p className="invisible">.</p>
            {invoiceSetting?.sign_authority && <div className='w-[120px] h-[120px] rounded-lg'>
              <img src={invoiceSetting.sign_authority} className='object-cover' />
            </div>}
          </div> */}
          <div className="flex justify-between m-2">
            <p ><hr></hr> Vendor Signature</p>
            <p ><hr></hr> Customer Signature </p>
          </div>
        </div>
        <div className='text-center font-nunito'>

          <h2 className='text-orange-500  text-xl font-semibold '>Thanks for purchase</h2>
          <p className='text-black mt-3 text-xs mb-2'>A Product of SQUAD INNOVATORS </p>
        </div>

      </div>
    </div>
  );
};

export default PdfHtmlContent;
