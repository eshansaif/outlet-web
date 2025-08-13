import QRCode from 'react-qr-code';
import { formatPhoneNumber, numberToWords, formatPrice,invoiceCalculate } from '../../../utils/Common';
// import Watermark from '../Watermark/Watermark';
// import './DeliveryInvoice.css';
import './../../InvoiceDetailPage/PdfHtmlContent/PdfHtmlContent.css';

// const {value, label} = name;
// const selectedMethodObject = newWarrantyList.find((method) => method.id === value );
// const newArray = [...newSelectedWarrantyList];
// newArray[index] = selectedMethodObject;
// setNewSelectedWarrantyList(newArray)

// import QRCode from 'react-qr-code';

const DeliveryAdcanceInvoice = (props) => {
  const { invoice, invoiceSetting, deliveryData, shop_logo } = props;
  const userInfo = invoice.user_info;

  // // uncomment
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
  let totalItems = 0;
  let totalPrice = 0;

  return (

    <div id="pdfConentAreas" className="pdfConentAreas">
      <div id="invoice-detail-page" className="invoice-detail-page font-nunito">
        {/* invoice header */}
        <div className="text-center text-xs md:text-sm grid grid-cols-3 lg:text-base">

          {/* blank */}
          <div></div>
           {/* outlet info */}
          <div>
            <img
              src={shop_logo}
              alt={invoice.invoice_id}
              className="mx-auto w-1/2 md:w-2/3 max-w-[260px]"
            />
            {/* <div className=" leading-4 sm:leading-5 md:leading-6 mt-[16px] font-normal"> */}
            <div className=" leading-4 sm:leading-5 md:leading-6 mt-[16px] font-semibold space-y-1">
              {userInfo?.outlet_name ? (
                <p className='text-[22px] font-semibold'>{userInfo?.outlet_name} </p>
              ) : (
                ""
                // <p>Outlet Name</p>
              )}
              {userInfo?.address ? (
                <p>{userInfo?.address}</p>
              ) : (
                ""
                // <p>Outlet Address</p>
              )}
              {invoice?.user_info?.phone ? (
                <p>{formatPhoneNumber(invoice?.user_info?.phone, invoice?.user_info?.country_code)}</p>
              ) : (
                ""
                // <p>Outlet phone </p>
              )}
            </div>
          </div>
          {/* QR */}
          <div className="w-[45px] sm:w-[65px] md:w-[85px] ml-auto">
            <QRCode className="w-full object-contain" value={BASE_URL + '/invoice/' + invoice.invoice_id} size={100} />
          </div>
        </div>
        {/* customer info and receiver + delivery info*/}
        <div className="flex items-start gap-6 lg:gap-10 mt-[20px] md:mt-[30px] justify-between">
          {/* customer info */}
          <div className="text-black  w-1/2 space-y-[2px] md:space-y-[6px] font-nunito text-xs md:text-base lg:text-lg">
            <p>
              {" "}
              <span className="font-semibold">Customer Name</span> :{" "}
              {invoice.customer_name}{" "}
            </p>
            <p>
              <span className="font-semibold">Customer Phone</span> :{" "}
              {invoice.country_code}
              {invoice.customer_phone}
            </p>
            <p>
              <span className="font-semibold"> Customer ID </span> : #
              {invoice.customer_id}
            </p>
            {console.log("Courier ................... ", invoice?.stead_fast_courier)}
                  {
                    invoice?.stead_fast_courier ?
                    <>
                      <p>
                        <span className="font-semibold"> Consignment ID </span> :{" "}
                        {invoice?.stead_fast_courier?.consignment_id}
                      </p>
                      <p>
                        <span className="font-semibold"> Tracking Code </span> :{" "}
                        {invoice?.stead_fast_courier?.tracking_code}
                      </p>

                    </> : null
                  }
            <p className="flex gap-1">
              <span className="font-semibold whitespace-nowrap"> Invoice Date </span>:{" "}
              {/* {formattedDateTime}{" "} */}
             <span> {formattedDateTime}{" "}</span>
            </p>
          </div>
          {/* receiver + delivery info */}
          <div className="text-black  w-1/2 font-nunito text-xs md:text-base lg:text-lg">
            <div className="w-5/6 ml-auto space-y-[2px] capitalize md:space-y-[6px]">
              <p>
                {" "}
                <span className="font-semibold">Delivery Method</span> :{" "}
                {deliveryData.type_name}{" "}
              </p>
              <p className="flex gap-1">
                <span className="font-semibold whitespace-nowrap">Delivery Company</span> :{" "}
                <span>{deliveryData.company_name}{" "}</span>
              </p>
              <p className="flex gap-1">
                <span className="font-semibold whitespace-nowrap">
                  Receiver Name
                </span>
                :{" "}
                <span className="whitespace-wrap">
                  {invoice.delivery_customer_name}
                </span>
              </p>
              <p className="flex gap-1">
                <span className="font-semibold whitespace-nowrap">
                  Receiver Phone{" "}
                </span>{" "}
                : <span className="">{invoice.delivery_customer_phone}</span>
              </p>
              <p className="flex gap-1">
                <span className="font-semibold whitespace-nowrap">
                  Receiver Address
                </span>{" "}
                : <span className="">{invoice.delivery_customer_address} </span>
              </p>
            </div>
          </div>
        </div>
        {/* invoice serial */}
        <div
          className="text-xs md:text-base lg:text-lg"
          style={{
            width: "100%",
            backgroundColor: "#3056FA",
            padding: "10px",
            textAlign: "center",
            margin: "15px auto",
          }}
        >
          <p className="text-white font-nunito py-1 text-14 font-bold uppercase">
            Invoice No: {invoice.invoice_id}
          </p>
        </div>
        {/* table */}
        {/* <div className="max-w-[calc(100vw-28vw)] w-[calc(100vw-28vw)] mx-auto md:w-full md:max-w-full overflow-x-auto"> */}
        <div className="overflow-x-auto">
          <table className="table">
            <thead id="pdfContentTHead">
              <tr className="leading-normal text-sm md:text-base lg:text-lg font-nunito tracking-wide">
                <th className="font-nunito">Item Name</th>
                <th className="font-nunito text-center ">Warranty</th>
                <th className="font-nunito text-center">Quantity</th>
                <th className="font-nunito text-center">Price</th>
                <th className="font-nunito text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {/* <Watermark watermark_text={invoiceSetting?.watermark_text} watermark_type={invoiceSetting?.watermark_type}></Watermark> */}
              {invoice?.sales_details?.map((item) => {
                totalQty += Number(item.qty);
                totalItems += 1;
                {
                  /* const subtotalPrice = formatPrice(item.qty * item.price); */
                }
                const subtotalPrice = item.qty * item.price;
                totalPrice += Number(subtotalPrice);
                return (
                  <tr
                    key={item.id}
                    className=" font-nunito border-[#E7EBF4] font-normal text-sm md:text-base lg:text-lg relative"
                  >
                    <td className="">{item?.product_info?.name}<br /><span className='text-[13px]'>{item?.product_info?.serial}</span></td>
                    <td className="text-center">
                      {/* {item?.product_info?.warrenty
                        ? item?.product_info?.warrenty
                        : "        "} */}
                        {/* {(item?.product_info?.defaultwarranties[0]?.invoice_id===invoice.invoice_id && <h1 className='text-sm my-1'>
                          {item?.product_info?.defaultwarranties[0]?.default_warranties_count}
                         </h1> )} */}
                        {
                          invoice.defaultwarranties &&
                          invoice.defaultwarranties.map((warrantyItem) =>{
                            return (
                             warrantyItem.product_id===item.product_id &&
                            (
                              warrantyItem.warranty_id==null ? (
                                <h1 className='text-sm'>{warrantyItem?.default_warranties_count==null?"":warrantyItem?.default_warranties_count} {" "}
                                {item?.product_info?.warrenty==null?"":item?.product_info?.warrenty}
                                </h1>
                              ) : (
                                <h1 className='text-sm'>{warrantyItem?.warranty?.warranties_count==null?"":warrantyItem?.warranty?.warranties_count}
                                {" "}{warrantyItem?.warranty?.name==null?"":warrantyItem?.warranty?.name}</h1>
                              )
                            )
                          )}
                          )
                        }
                    </td>
                    <td className="text-center">{item.qty}</td>
                    <td className="text-center">{item.price}</td>
                    <td className=" text-right font-semibold md:font-semibold">
                      {subtotalPrice}
                      {invoice?.user_info?.invoiceSetting?.currency_info?.code
                        ? invoice?.user_info?.invoiceSetting?.currency_info
                            ?.code
                        : " BDT"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <br />
        {/* disclaimer & summary */}
        <div className="flex justify-between">
          {/* disclaimer */}
          <div className="w-1/2 text-xs md:text-base pr-1 md:pr-0">
            {invoiceSetting?.condition ? (
            invoiceSetting?.condition
          ) : (
            ""
            // <p>
            //   Damage caused by misuse, abuse, or neglect.
            //   <br />
            //   Unauthorized modifications or repairs.
            //   <br />
            //   Acts of nature, such as floods, earthquakes, or other disasters.
            //   <br />
            //   This may include proper use.
            // </p>
          )}
            {/* <p>
              Damage caused by misuse, abuse, or neglect.
              <br />
              Unauthorized modifications or repairs.
              <br />
              Acts of nature, such as floods, earthquakes, or other disasters.
              <br />
              This may include proper use.
            </p> */}
          </div>
          {/* invoice sumary */}
          <div className="w-1/2 text-xs md:text-sm lg:text-base font-semibold pl-2  md:pl-8">
            <div className="space-y-[2px] mb-2">
              <p className="flex justify-between">
                <span>TOTAL ITEMS</span>
                <span>{totalItems}</span>
              </p>
              <p className="flex justify-between">
                <span>SUB TOTAL</span>
                <span>
                  {formatPrice(totalPrice)}
                  {/* {totalPrice} */}
                  {invoice?.user_info?.invoiceSetting?.currency_info?.code
                    ? invoice?.user_info?.invoiceSetting?.currency_info?.code
                    : " BDT"}
                </span>
              </p>
              <p className="flex justify-between">
                <span>DISCOUNT</span>
                <span>
                  {formatPrice(invoice.discount ? invoice.discount : 0)}
                  {/* {invoice.discount ? invoice.discount : 0} */}
                  {invoice?.user_info?.invoiceSetting?.currency_info?.code
                    ? invoice?.user_info?.invoiceSetting?.currency_info?.code
                    : " BDT"}
                </span>
              </p>
              <p className="flex justify-between">
                <span>Vat</span>
                <span>
                  {invoice.vat ? formatPrice(invoice.vat): 0.0000}
                  {/* {invoice.vat} */}
                  {invoice?.user_info?.invoiceSetting?.currency_info?.code
                    ? invoice?.user_info?.invoiceSetting?.currency_info?.code
                    : " BDT"}
                </span>
              </p>
              <p className="flex justify-between">
                <span>Service Charge </span>
                <span>
                  {invoice.tax ? formatPrice(invoice.tax) : 0.0}
                  {/* {invoice.tax} */}
                  {invoice?.user_info?.invoiceSetting?.currency_info?.code
                    ? invoice?.user_info?.invoiceSetting?.currency_info?.code
                    : " BDT"}
                </span>
              </p>
              <p className="flex justify-between">
                <span>Delivery fees </span>
                <span>
                  {invoice.delivery_fee ? formatPrice(invoice.delivery_fee) : 0.0}
                  {/* {invoice.delivery_fee} */}
                  {invoice?.user_info?.invoiceSetting?.currency_info?.code
                    ? invoice?.user_info?.invoiceSetting?.currency_info?.code
                    : " BDT"}
                </span>
              </p>
            </div>
            <hr></hr>
            <div className="my-2">
              <p className="flex justify-between">
                <span>Grand Total</span>
                <span>
                  {formatPrice(invoiceCalculate(invoice).grandTotal)}
                  {/* {invoice.sub_total} */}
                  {invoice?.user_info?.invoiceSetting?.currency_info?.code
                    ? invoice?.user_info?.invoiceSetting?.currency_info?.code
                    : " BDT"}
                </span>
              </p>
              <p className="flex justify-between">
                <span>Paid Amount</span>
                <span>
                  {/* {formatPrice(invoice.paid_amount)} */}
                  {formatPrice(invoice.paid_amount)}
                  {invoice?.user_info?.invoiceSetting?.currency_info?.code
                    ? invoice?.user_info?.invoiceSetting?.currency_info?.code
                    : " BDT"}
                </span>
              </p>
            </div>
            <hr></hr>
            <p className="flex justify-between mt-2">
              <span>Due Amount</span>
              <span>
                {Number.parseFloat(invoiceCalculate(invoice).dueAmount).toFixed(2)}
                {/* {invoice.sub_total - invoice.paid_amount} */}
                {invoice?.user_info?.invoiceSetting?.currency_info?.code
                  ? invoice?.user_info?.invoiceSetting?.currency_info?.code
                  : " BDT"}
              </span>
            </p>
          </div>
        </div>
        {/* amount in words */}
        <p className="text-gray-900 mt-4 font-nunito text-sm md:text-base lg:text-lg font-semibold leading-normal text-center">
          <span className="text-[#7282A0]">In Word:</span>{" "}
          {numberToWords(formatPrice(invoiceCalculate(invoice).grandTotal))} taka only
          {/* numberToWords(invoice.sub_total) taka only */}
        </p>
        <div
          style={{
            width: "100%",
            backgroundColor: "#034AFF",
            padding: "10px",
            textAlign: "center",
            margin: "25px auto",
          }}
        >
          <p className="text-white font-nunito text-14 font-bold">
            You saved {formatPrice(invoice.discount ? invoice.discount : 0)}
            {/* You saved {invoice.discount ? invoice.discount : 0} */}
            {invoice?.user_info?.invoiceSetting?.currency_info?.code
              ? invoice?.user_info?.invoiceSetting?.currency_info?.code
              : " BDT"}{" "}
            in this purchase{" "}
          </p>
        </div>
        {/* signature */}
        <div className="text-xs md:text-sm lg:text-base">
          <div className="flex justify-between">
            {/* <p className="invisible">
              I dont know what or where this section is :(
            </p> */}
            {invoiceSetting?.sign_authority && (
            <div className="w-[120px] h-[120px] rounded-lg">
              {/* <img
                src={invoiceSetting.sign_authority}
                className="object-cover"
              /> */}
            </div>
          )}

            <div className="w-[120px] h-[120px] rounded-lg">
              {/* <img
                className="object-cover"
                alt="invoice-setting-sign-authority"
              /> */}
            </div>
          </div>
          <div className="flex justify-between m-2">
            <p>
              <hr></hr> Customer Signature
            </p>
            <p>
              <hr></hr> Seller Signature{" "}
            </p>
          </div>
        </div>
        {/* footer */}
        <div className="text-center font-nunito mt-8 text-xs md:text-sm lg:text-base">
          <h2 className="text-orange-500  text-xl font-semibold ">
            Thanks for purchase
          </h2>
          <p className="text-black mt-3 text-xs">
            A Product of SQUAD INNOVATORS{" "}
          </p>
        </div>
      </div>
    </div>
  );
};
export default DeliveryAdcanceInvoice;