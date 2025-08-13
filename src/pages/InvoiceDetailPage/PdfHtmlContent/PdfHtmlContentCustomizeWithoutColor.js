// import React from "react";
// import {
//   formatPhoneNumber,
//   numberToWords,
//   formatPrice,
//   invoiceCalculate,
// } from "../../../utils/Common";
// import QRCode from "react-qr-code";

// const PdfHtmlContentCustomizeWithoutColor = ({
//   invoice,
//   invoiceSetting,
//   invoiceImeis,
//   inputs,
//   formattedDateTime,
//   totalPricePrintCustomize,
//   totalItemsPrintCustomize,
//   styles,
//   totalPrice,
//   totalQty,
//   BASE_URL,
//   exChangeImeis,
// }) => {
//   console.log("PdfHtmlContentCustomize props:", {
//     totalPricePrintCustomize,
//     invoice,
//     invoiceSetting,
//   });

//   const grandTotal = parseFloat(
//     (
//       Number(totalPrice) +
//       Number(invoice?.vat || 0) +
//       Number(invoice?.tax || 0) +
//       Number(invoice?.delivery_fee || 0)
//     ).toFixed(2)
//   );
//   const paidAmount = Number(
//     invoice.paid_amount && invoice.paid_amount !== 0 ? invoice.paid_amount : 0
//   );
//   const dueAmount = grandTotal - paidAmount;

//   const isFullyPaid = dueAmount === 0;
//   const isFullyDue = paidAmount === 0;
//   const isPartiallyPaid = paidAmount > 0;

//   return (
//     <div className="hidden">
//       <div
//         id="pdfConentAreasCustomizeWithoutColor"
//         className="max-w-3xl mx-auto py-0 bg-white pdfConentAreasCustomizeWithoutColor"
//       >
//         {/* Header */}
//         <div className="relative">
//           <div className="w-full bg-gray-800 relative h-28 overflow-hidden">
//             <div className="relative z-10 flex justify-between items-start">
//               {/* Logo Section */}
//               <div
//                 // className="relative h-[28rem] border-orange-600 w-[26rem] bg-black transform p-4"
//                 className="relative h-[35rem] w-[35rem] transform"
//                 style={{
//                   backgroundColor: invoiceSetting?.second_code || "black",
//                   borderColor: invoiceSetting?.first_code || "orange",
//                   clipPath: "polygon(100% 0px, 90% -2%, 0% 125%, 0px 0px)",
//                   borderWidth: "1px", // Adjust if needed
//                 }}
//               >
//                 <div className="text-white text-2xl font-bold tracking-wider p-2 flex items-center gap-2">
//                   {/* {invoiceSetting?.shop_name || "YOUR LOGO"} */}
//                   <img
//                     src={invoiceSetting?.shop_logo}
//                     alt="Shop Logo"
//                     className="w-[100px] sm:w-[100px] md:w-[150px] object-contain mt-1 print:block"
//                   />
//                   <p className="text-white text-sm tracking-widest mt-1 p-2 ">
//                     {invoiceSetting?.slogan || ""}
//                   </p>
//                 </div>
//               </div>

//               <div
//                 className=" absolute left-52 h-3 -rotate-[58deg] w-80 z-10"
//                 style={{
//                   backgroundColor: invoiceSetting?.first_code || "orange",
//                 }}
//               ></div>
//               <div
//                 className="absolute top-[6.3rem] h-3 w-[19rem]"
//                 style={{
//                   backgroundColor: invoiceSetting?.first_code || "orange",
//                 }}
//               ></div>

//               {/* Invoice Section */}
//               <div className="text-right pt-4 pr-4 pb-2">
//                 <h2
//                   className="text-xl"
//                   style={{
//                     color: invoiceSetting?.first_code || "orange",
//                   }}
//                 >
//                   INVOICE
//                 </h2>
//                 <p className="text-white text-sm mt-1">
//                   ID NO : {invoice.invoice_id}
//                 </p>
//                 {/* <p className="text-white text-sm">Date : {formattedDateTime}</p> */}
//               </div>
//             </div>

//             {/* Bottom Border */}
//             <div className="absolute bottom-0 left-0 w-full h-4 bg-white" />
//           </div>
//           <div className="absolute bottom-0 right-0 w-1/3 h-full bg-orange-300 -z-10 transform skew-x-12 origin-bottom-right" />
//         </div>

//         {/* Invoice Details */}
//         <div className="grid grid-cols-3 gap-4 mt-4">
//           {/* Invoice To Section */}
//           <div className="flex flex-col justify-start space-y-2">
//             <h3
//               className={`text-lg font-bold inline-block underline`}
//               // style={{
//               //   backgroundColor: invoiceSetting?.second_code || undefined,
//               //   borderColor: invoiceSetting?.first_code
//               //     ? invoiceSetting.first_code
//               //     : "orange",
//               // }}
//             >
//               Invoice To:
//             </h3>
//             <div className="mt-2">
//               <p className="font-semibold">{invoice.customer_name}</p>
//               <p className="text-gray-600">
//                 Phone: {invoice.country_code}
//                 {invoice.customer_phone}
//               </p>
//               <p>
//                 <span className="font-semibold">Customer Address </span> :{" "}
//                 {invoice.customer_address}
//               </p>
//               <p className="text-gray-600">
//                 Customer ID: {invoice.customer_id}
//               </p>
//               <p className="text-gray-600">
//                 {invoice.user_id === 163 || invoice.user_id === 190
//                   ? invoice?.purchases_vendor_names?.map((item, index) => {
//                       return index === 0 ? item : item + ", ";
//                     })
//                   : ""}
//               </p>
//               {invoice.delivery_method?.type_name.toLowerCase() !== 'hand-to-hand' ? (
//                 <>
//                   {" "}
//                   <p>
//                     <span>Delivery Company</span> :{" "}
//                     <span>
//                       {invoice.delivery_method?.delivery_infos[0]?.company_name}{" "}
//                     </span>
//                   </p>{" "}
//                 </>
//               ) : (
//                 ""
//               )}
//               {console.log(
//                 "Courier ................... ",
//                 invoice?.stead_fast_courier
//               )}
//               {invoice?.stead_fast_courier ? (
//                 <>
//                   <p>
//                     <span className="font-semibold"> Consignment ID </span> :{" "}
//                     {invoice?.stead_fast_courier?.consignment_id}
//                   </p>
//                   <p>
//                     <span className="font-semibold"> Tracking Code </span> :{" "}
//                     {invoice?.stead_fast_courier?.tracking_code}
//                   </p>
//                 </>
//               ) : null}
//             </div>
//           </div>
//           {/* QR Code Section */}
//           <div className="flex justify-center items-center">
//             <div className="w-[45px] sm:w-[65px] md:w-[100px]">
//               <QRCode
//                 className="w-full object-contain"
//                 value={BASE_URL + "/invoice-view/" + invoice?.invoice_id}
//                 size={100}
//               />
//             </div>
//           </div>

//           {/* Invoice From Section */}
//           <div className="flex flex-col justify-start items-end">
//             <h3
//               className={`text-lg font-bold inline-block underline`}
//               // style={{
//               //   backgroundColor: invoiceSetting?.second_code || undefined,
//               //   borderColor: invoiceSetting?.first_code
//               //     ? invoiceSetting.first_code
//               //     : "orange",
//               // }}
//             >
//               Invoice From:
//             </h3>
//             <div className="mt-2 text-right">
//               <p className="font-semibold">{invoiceSetting?.shop_name}</p>
//               <p className="text-gray-600">
//                 Phone:{" "}
//                 {invoiceSetting?.mobile_number
//                   ? invoiceSetting?.mobile_number
//                   : invoice?.user_info?.phone}
//               </p>
//               <p className="text-gray-600">
//                 Address: {invoice?.user_info?.address}
//               </p>
//               {invoice.delivery_method?.type_name.toLowerCase() !== 'hand-to-hand' ? (
//                 <>
//                   <p>
//                     <span>Receiver Name </span>:{" "}
//                     <span>{invoice.delivery_customer_name}</span>
//                   </p>
//                   <p>
//                     <span>Receiver Phone </span>:{" "}
//                     <span className="">{invoice.delivery_customer_phone}</span>
//                   </p>
//                   <p>
//                     <span>Receiver Address</span> :{" "}
//                     <span className="">
//                       {invoice.delivery_customer_address}
//                     </span>
//                   </p>
//                 </>
//               ) : (
//                 ""
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Services Table */}
//         <div className="mt-2 overflow-x-auto">
//           <table className="w-full">
//             <thead>
//               <tr
//                 className="text-sm"
//                 // style={{
//                 //   backgroundColor: invoiceSetting?.first_code || "orange",
//                 // }}
//               >
//                 <th className="border-2 border-black  text-center py-2">
//                   #
//                 </th>
//                 <th className="border-2 border-black  text-center py-2">
//                   DESCRIPTION
//                 </th>
//                 <th className="border-2 border-black  text-center py-2">
//                   WARRANTY
//                 </th>
//                 <th className="border-2 border-black  text-center py-2">
//                   QTY
//                 </th>
//                 <th className="border-2 border-black  text-center py-2">
//                   PRICE
//                 </th>
//                 <th className="border-2 border-black  text-center py-2">
//                   TOTAL
//                 </th>
//               </tr>
//             </thead>

//             <tbody className="divide-y-1 font-nunito font-semibold">
//               {(() => {
//                 let rowCounter = 0;
//                 const processedProductIds = new Set();
//                 let subtotalPrice = 0;
//                 let exchangeTotalPrice = 0;

//                 // Sales Rows
//                 const salesRows = invoice?.sales_details?.map((item) => {
//                   const findImeis = invoiceImeis.filter(
//                     (imei) => imei.product_id === item.product_id
//                   );

//                   if (processedProductIds.has(item.product_id)) {
//                     return null;
//                   }

//                   processedProductIds.add(item.product_id);

//                   if (findImeis.length > 0) {
//                     const qty = findImeis.length;
//                     totalItemsPrintCustomize += qty;
//                     const itemSubtotal = findImeis.reduce(
//                       (acc, prod) => acc + prod.sale_price,
//                       0
//                     );
//                     subtotalPrice += itemSubtotal;
//                   } else {
//                     const itemSubtotal = item.qty * item.price;
//                     subtotalPrice += itemSubtotal;
//                     totalQty += Number(item.qty);
//                     totalItemsPrintCustomize += 1;
//                   }

//                   return findImeis.length > 0 ? (
//                     findImeis.map((imei, index) => (
//                       <tr
//                         key={imei.id}
//                         className="text-sm border-b-2 border-gray-200"
//                       >
//                         <td className=" px-4 text-center">{++rowCounter}</td>
//                         <td className="py-1 px-4">
//                           {/* {imei?.product_name} {imei?.optional_name}{" "}
//                           {imei?.color}{" "}
//                           {imei?.storage ? `${imei.storage}GB` : ""}{" "}
//                           {imei?.battery_life ? `BH-${imei.battery_life}%` : ""}{" "}
//                           {imei?.regeion} */}
//                           {`${imei?.product_name || ""} ${imei?.color || ""} ${
//                             imei?.storage ? imei.storage + " GB" : ""
//                           } - ${imei?.region || ""} ${
//                             imei?.battery_life
//                               ? `(BH-${imei.battery_life}%)`
//                               : ""
//                           }`}

//                           <br />
//                           <span className="text-[10px]">{imei?.imei}</span>
//                         </td>
//                         <td className="py-1 px-4 text-center">
//                           {invoice.defaultwarranties?.map(
//                             (warrantyItem) =>
//                               warrantyItem.invoice_id === invoice.invoice_id &&
//                               warrantyItem.product_id === item.product_id &&
//                               (warrantyItem.warranty_id == null ? (
//                                 <span key={warrantyItem.id}>
//                                   {warrantyItem.default_warranties_count || ""}{" "}
//                                   {item.product_info.warrenty || ""}
//                                 </span>
//                               ) : (
//                                 <span key={warrantyItem.id}>
//                                   {warrantyItem.warranty?.warranties_count ||
//                                     ""}{" "}
//                                   {warrantyItem.warranty?.name || ""}
//                                 </span>
//                               ))
//                           )}
//                         </td>
//                         <td className="py-1 px-4 text-center">1</td>
//                         <td className="py-1 px-4 text-right">
//                           {formatPrice(imei.sale_price)}
//                         </td>
//                         <td className="py-1 px-4 text-right">
//                           {formatPrice(imei.sale_price)}
//                           {invoiceSetting?.currency_info?.code || " BDT"}
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr
//                       key={item.id}
//                       className="text-sm border-b-2 border-gray-200"
//                     >
//                       <td className="py-1 px-4 text-center">{++rowCounter}</td>
//                       <td className="py-1 px-4">
//                         {item.product_info.name}
//                         <br />
//                         <span className="text-[10px]">
//                           {item.product_info.serial}
//                         </span>
//                       </td>
//                       <td className="py-1 px-4 text-center">
//                         {invoice.defaultwarranties?.map(
//                           (warrantyItem) =>
//                             warrantyItem.invoice_id === invoice.invoice_id &&
//                             warrantyItem.product_id === item.product_id &&
//                             (warrantyItem.warranty_id == null ? (
//                               <span key={warrantyItem.id}>
//                                 {warrantyItem.default_warranties_count || ""}{" "}
//                                 {item.product_info.warrenty || ""}
//                               </span>
//                             ) : (
//                               <span key={warrantyItem.id}>
//                                 {warrantyItem.warranty?.warranties_count || ""}{" "}
//                                 {warrantyItem.warranty?.name || ""}
//                               </span>
//                             ))
//                         )}
//                       </td>
//                       <td className="py-1 px-4 text-center">{item.qty}</td>
//                       <td className="py-1 px-4 text-right">{item.price}</td>
//                       <td className="py-1 px-4 text-right">
//                         {formatPrice(item.qty * item.price)}{" "}
//                         {invoiceSetting?.currency_info?.code || " BDT"}
//                       </td>
//                     </tr>
//                   );
//                 });

//                 // Exchange Rows
//                 const exchangeRows = exChangeImeis?.map((exchangeItem) => {
//                   exchangeTotalPrice += Number(
//                     exchangeItem.purchase_price || 0
//                   );

//                   return (
//                     <tr
//                       key={`exchange-${exchangeItem.id}`}
//                       className="text-sm border-b-2 border-gray-200 text-red-500"
//                     >
//                       <td className="py-1 px-4 text-center">{++rowCounter}</td>
//                       <td className="py-1 px-4">
//                         {/* {exchangeItem.product_name}{" "}
//                         {exchangeItem?.ram ? exchangeItem?.ram : ""}{" "}
//                         {exchangeItem?.storage ? exchangeItem?.storage : ""}{" "}
//                         {exchangeItem?.battery_life
//                           ? exchangeItem?.battery_life
//                           : ""} */}
//                         {`${exchangeItem?.product_name || ""} ${
//                           exchangeItem?.color ? exchangeItem.color : ""
//                         }  - ${exchangeItem?.regeion || ""} ${
//                           exchangeItem?.battery_life
//                             ? `(BH-${exchangeItem.battery_life}%)`
//                             : ""
//                         }`}
//                         <br />
//                         <span className="text-[10px]">
//                           {exchangeItem.imei || "N/A"}
//                         </span>
//                         <span className="text-[10px]">
//                           {" "}
//                           (Exchanged Product)
//                         </span>
//                       </td>
//                       <td className="py-1 px-4 text-center">
//                         {exchangeItem.optional_name || ""}
//                       </td>
//                       <td className="py-1 px-4 text-center">{""}</td>
//                       <td className="py-1 px-4 text-right">
//                         {formatPrice(exchangeItem.purchase_price || 0)}
//                       </td>
//                       <td className="py-1 px-4 text-right">
//                         {formatPrice(exchangeItem.purchase_price || 0)}
//                         {invoiceSetting?.currency_info?.code || "BDT"}
//                       </td>
//                     </tr>
//                   );
//                 });

//                 totalPricePrintCustomize = subtotalPrice - exchangeTotalPrice;

//                 return [...salesRows, ...exchangeRows];
//               })()}
//             </tbody>
//           </table>
//         </div>

//         {/* Footer */}
//         {/* Footer */}
//         <div className="mt-3 flex justify-between gap-8 px-4">
//           {/* Left: Paid By Section */}
//           <div className="flex-1 relative">
//             {invoice?.multiple_payment?.length > 0 ? (
//               <div>
//                 {(() => {
//                   const grandTotal = parseFloat(
//                     (
//                       Number(totalPrice) +
//                       Number(invoice?.vat || 0) +
//                       Number(invoice?.tax || 0) +
//                       Number(invoice?.delivery_fee || 0)
//                     ).toFixed(2)
//                   );
//                   const paidAmount = Number(
//                     invoice.paid_amount && invoice.paid_amount !== 0
//                       ? invoice.paid_amount
//                       : 0
//                   );
//                   const dueAmount = grandTotal - paidAmount;

//                   const isFullyPaid = dueAmount === 0;
//                   const isFullyDue = paidAmount === 0;
//                   const isPartiallyPaid = paidAmount > 0;

//                   return (
//                     <span
//                       style={{
//                         letterSpacing: "0.08em",
//                         transform: "rotate(-45deg)",
//                         display: "inline-block",
//                         position: "absolute",
//                         opacity: 1,
//                         fontSize: "14px",
//                         color: "gray",
//                         top: "50%",
//                         left: "50%",
//                         transformOrigin: "center",
//                         whiteSpace: "nowrap",
//                       }}
//                     >
//                       {isFullyDue ? (
//                         "The amount is fully due"
//                       ) : (
//                         <>
//                           Paid by{" "}
//                           {invoice?.multiple_payment
//                             ?.map((payment) => payment.payment_type.type_name)
//                             .join(", ")
//                             .replace(/, ([^,]*)$/, " and $1")}{" "}
//                           {isFullyPaid ? "" : "Partially"}
//                         </>
//                       )}
//                     </span>
//                   );
//                 })()}
//               </div>
//             ) : (
//               <span>No payment information available</span>
//             )}
//           </div>

//           {/* Right: Subtotal Section */}
//           <div className="flex-1 text-right">
//             <p className="flex justify-between">
//               <span className="font-semibold font-nunito">Subtotal:</span>
//               <span className="font-semibold font-nunito">
//                 {formatPrice(totalPricePrintCustomize)}{" "}
//                 {invoiceSetting?.currency_info?.code || " BDT"}
//               </span>
//             </p>
//             {/* <p className="flex justify-between ">
//               <span className="font-semibold font-nunito">Tax:</span>
//               <span className="font-semibold font-nunito">
//                 {formatPrice(invoice.tax || 0)}{" "}
//                 {invoiceSetting?.currency_info?.code || " BDT"}
//               </span>
//             </p> */}
//             {invoice?.delivery_info_id && (
//               <p className="flex justify-between">
//                 <span className="font-semibold font-nunito">Delivery Fee:</span>
//                 <span className="font-semibold font-nunito">
//                   {formatPrice(invoice?.delivery_fee || 0)}{" "}
//                   {invoiceSetting?.currency_info?.code || " BDT"}
//                 </span>
//               </p>
//             )}
//             <p className="flex justify-between">
//               <span className="font-semibold font-nunito">Discount:</span>
//               <span className="font-semibold font-nunito">
//                 {formatPrice(invoice.discount || 0)}{" "}
//                 {invoiceSetting?.currency_info?.code || " BDT"}
//               </span>
//             </p>
//             {invoice?.delivery_fee > 0 && (
//               <p className="flex justify-between">
//                 <span className="font-semibold font-nunito">Delivery Fee:</span>
//                 <span className="font-semibold font-nunito">
//                   {formatPrice(invoice.delivery_fee || 0)}{" "}
//                   {invoiceSetting?.currency_info?.code || " BDT"}
//                 </span>
//               </p>
//             )}
//             <div
//               style={{
//                 borderTop: "0.5px solid #D3D3D3",
//                 margin: "10px 0",
//               }}
//             ></div>
//             <p className="flex justify-between">
//               <span className="font-semibold font-nunito">Grand Total:</span>
//               <span className="font-semibold font-nunito">
//                 {formatPrice(grandTotal || 0)}{" "}
//                 {invoiceSetting?.currency_info?.code || " BDT"}
//               </span>
//             </p>
//             <p className="flex justify-between">
//               <span className="font-semibold font-nunito">Paid Amount:</span>
//               <span className="font-semibold font-nunito">
//                 {/* {formatPrice(paidAmount || 0)}{" "} */}
//                 {(() => {
//                   const totalExchangePrice =
//                     exChangeImeis?.reduce(
//                       (acc, item) => acc + (item.purchase_price || 0),
//                       0
//                     ) || 0;

//                   const adjustedPaidAmount =
//                     invoice.paid_amount && invoice.paid_amount !== ""
//                       ? invoice.paid_amount
//                       : 0;

//                   return (
//                     formatPrice(adjustedPaidAmount) +
//                     " " +
//                     (invoiceSetting?.currency_info?.code || " BDT")
//                   );
//                 })()}
//               </span>
//             </p>
//             <div
//               style={{
//                 borderTop: "0.5px solid #D3D3D3",
//                 margin: "10px 0",
//               }}
//             ></div>
//             <p className="flex justify-between">
//               <span className="font-semibold font-nunito">Due Amount:</span>
//               <span className="font-semibold font-nunito">
//                 {Number.parseFloat(
//                   Number(totalPricePrintCustomize) +
//                     Number(invoice?.vat) +
//                     Number(invoice?.tax) +
//                     Number(invoice?.delivery_fee) -
//                     Number(invoice?.discount) -
//                     Number(
//                       invoice.paid_amount && invoice.paid_amount !== ""
//                         ? invoice.paid_amount
//                         : 0
//                     )
//                 ).toFixed(2) < 0
//                   ? 0
//                   : Number.parseFloat(
//                       Number(totalPricePrintCustomize) +
//                         Number(invoice?.vat) +
//                         Number(invoice?.tax) +
//                         Number(invoice?.delivery_fee) -
//                         Number(invoice?.discount) -
//                         Number(
//                           invoice.paid_amount && invoice.paid_amount !== ""
//                             ? invoice.paid_amount
//                             : 0
//                         )
//                     ).toFixed(2)}{" "}
//                 {invoiceSetting?.currency_info?.code
//                   ? invoiceSetting?.currency_info?.code
//                   : " BDT"}
//               </span>
//             </p>
//             <div
//               className="mt-1 border-2 border-black px-2 py-2 inline-block"
//               // style={{
//               //   backgroundColor: invoiceSetting?.first_code || "orange",
//               // }}
//             >
//               <span className="font-bold">
//                 TOTAL:{" "}
//                 {formatPrice(
//                   Number(totalPricePrintCustomize) +
//                     Number(invoice?.vat || 0) +
//                     Number(invoice?.tax || 0) +
//                     Number(invoice?.delivery_fee || 0) -
//                     Number(invoice?.discount || 0)
//                 )}{" "}
//                 {invoiceSetting?.currency_info?.code || " BDT"}
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* QR Code */}

//         {/* Terms and Signature */}
//         {/* <div className="flex justify-between space-x-5 text-[10px] lg:text-sm mt-1">
//           <div className="w-1/2">
//             <h3 className="text-[10px] font-semibold text-gray-800 mb-2">
//               Terms and Conditions
//             </h3>
//             <ul className="list-disc list-inside text-gray-700 text-[10px]">
//               {inputs?.map((item, index) => (
//                 <li key={item.id || index}>{item.description}</li>
//               ))}
//             </ul>
//           </div>
//           <div className="flex flex-col justify-start items-start">
//             <div className="border-t border-gray-400 mt-16">
//               <p className="font-bold">Customer Signature</p>
//             </div>

//             <div className="border-t border-gray-400 mt-20">
//               <p className="font-bold">Authorized Signature</p>
//             </div>
//             <div className="flex justify-start mt-2">
//               <QRCode
//                 className="w-[50px] object-contain"
//                 value={
//                   invoice?.user_info?.web_address ||
//                   invoice?.user_info?.invoice_settings?.web_address ||
//                   "No Web Address set to the QR code"
//                 }
//                 size={50}
//               />
//             </div>
//           </div>
//         </div> */}

//         <div className="w-full">
//           <h3 className="text-[10px] font-semibold text-gray-800 mb-2">
//             Terms and Conditions
//           </h3>
//           <ul className="list-disc list-inside text-gray-700 text-[10px]">
//             {inputs?.map((item, index) => (
//               <li key={item.id || index}>{item.description}</li>
//             ))}
//           </ul>
//         </div>
//         <div className="flex justify-between space-x-5 text-[10px] lg:text-sm mt-16">
//           <div className="border-t border-gray-400 ">
//             <p className="font-bold">Customer Signature</p>
//           </div>
//           <QRCode
//             className="w-[50px] object-contain"
//             value={
//               invoice?.user_info?.web_address ||
//               invoice?.user_info?.invoice_settings?.web_address ||
//               "No Web Address set to the QR code"
//             }
//             size={50}
//           />
//           <div className="border-t border-gray-400 ">
//             <p className="font-bold">Authorized Signature</p>
//           </div>
//         </div>
//         {/* <div className="flex justify-between space-x-5 text-[10px] lg:text-sm mt-1">
//           <div className="flex flex-col justify-start items-start">
//             <div className="flex justify-start mt-2">
//               <QRCode
//                 className="w-[50px] object-contain"
//                 value={
//                   invoice?.user_info?.web_address ||
//                   invoice?.user_info?.invoice_settings?.web_address ||
//                   "No Web Address set to the QR code"
//                 }
//                 size={50}
//               />
//             </div>
//           </div>
//         </div> */}

//         {/* Bottom Stripe */}
//         <div className="bottom-0 left-0 right-0 p-4">
//           <div className="relative h-16 mt-8">
//             <div className="absolute bottom-0 left-0 w-full h-full bg-white"></div>
//             <div
//               className="absolute bottom-0 left-0 w-full h-4 "
//               style={{
//                 backgroundColor: invoiceSetting?.first_code || "orange",
//               }}
//             ></div>
//             <div
//               className="absolute bottom-0 right-0 w-1/4 h-12  clip-custom"
//               style={{
//                 backgroundColor: invoiceSetting?.second_code || "black",
//               }}
//             ></div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PdfHtmlContentCustomizeWithoutColor;




import { formatPrice } from "../../../utils/Common"
import QRCode from "react-qr-code"

const PdfHtmlContentCustomizeWithoutColor = ({
  invoice,
  invoiceSetting,
  invoiceImeis,
  inputs,
  formattedDateTime,
  totalPricePrintCustomize,
  totalItemsPrintCustomize,
  styles,
  totalPrice,
  totalQty,
  BASE_URL,
  exChangeImeis,
}) => {
  console.log("PdfHtmlContentCustomize props:", {
    totalPricePrintCustomize,
    invoice,
    invoiceSetting,
  })

  const grandTotal = Number.parseFloat(
    (
      Number(totalPrice) +
      Number(invoice?.vat || 0) +
      Number(invoice?.tax || 0) +
      Number(invoice?.delivery_fee || 0)
    ).toFixed(2),
  )
  const paidAmount = Number(invoice.paid_amount && invoice.paid_amount !== 0 ? invoice.paid_amount : 0)
  const dueAmount = grandTotal - paidAmount

  const isFullyPaid = dueAmount === 0
  const isFullyDue = paidAmount === 0
  const isPartiallyPaid = paidAmount > 0

  return (
    <div className="hidden">
      <div
        id="pdfConentAreasCustomizeWithoutColor"
        className="max-w-3xl mx-auto py-0 bg-white pdfConentAreasCustomizeWithoutColor"
      >
        {/* Header - Professional Design */}
        <div className="border-b border-gray-200 pb-4 mb-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <img
                src={invoiceSetting?.shop_logo || "/placeholder.svg"}
                alt="Shop Logo"
                className="w-[80px] h-[80px] object-contain"
              />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">{invoiceSetting?.shop_name || "YOUR LOGO"}</h1>
                <p className="text-sm text-gray-600 tracking-wide">{invoiceSetting?.slogan || ""}</p>
              </div>
            </div>
            <div className="text-right">
              <h2
                className="text-2xl font-bold"
                style={{
                  color: invoiceSetting?.first_code || "orange",
                }}
              >
                INVOICE
              </h2>
              <p className="text-sm text-gray-700 mt-1">ID NO: {invoice.invoice_id}</p>
              <p className="text-sm text-gray-700">{formattedDateTime}</p>
            </div>
          </div>
        </div>

        {/* Invoice Details */}
        <div className="flex justify-between gap-4 mt-4">
          {/* Invoice To Section */}
          <div className="flex flex-col justify-start space-y-2 w-[40%]">
            <h3
              className={`text-lg font-bold inline-block underline`}
              // style={{
              //   backgroundColor: invoiceSetting?.second_code || undefined,
              //   borderColor: invoiceSetting?.first_code
              //     ? invoiceSetting.first_code
              //     : "orange",
              // }}
            >
              Invoice To:
            </h3>
            <div className="mt-2">
              <p className="font-semibold">{invoice.customer_name}</p>
              <p className="text-gray-600">
                Phone: {invoice.country_code}
                {invoice.customer_phone}
              </p>
              <p>
                <span className="font-semibold"></span> {invoice.customer_address}
              </p>
              <p className="text-gray-600">Customer ID: {invoice.customer_id}</p>
              <p className="text-gray-600">
                {invoice.user_id === 163 || invoice.user_id === 190
                  ? invoice?.purchases_vendor_names?.map((item, index) => {
                      return index === 0 ? item : item + ", "
                    })
                  : ""}
              </p>
              {invoice.delivery_method?.type_name.toLowerCase() !== "hand-to-hand" ? (
                <>
                  {" "}
                  <p>
                    <span>Delivery Company</span> :{" "}
                    <span>{invoice.delivery_method?.delivery_infos[0]?.company_name} </span>
                  </p>{" "}
                </>
              ) : (
                ""
              )}
              {console.log("Courier ................... ", invoice?.stead_fast_courier)}
              {invoice?.stead_fast_courier ? (
                <>
                  <p>
                    <span className="font-semibold"> Consignment ID </span> :{" "}
                    {invoice?.stead_fast_courier?.consignment_id}
                  </p>
                  <p>
                    <span className="font-semibold"> Tracking Code </span> :{" "}
                    {invoice?.stead_fast_courier?.tracking_code}
                  </p>
                </>
              ) : null}
            </div>
          </div>
          {/* QR Code Section */}
          {/* <div className="flex justify-center items-center">
            <div className="w-[45px] sm:w-[65px] md:w-[100px]">
              <QRCode
                className="w-full object-contain"
                value={BASE_URL + "/invoice-view/" + invoice?.invoice_id}
                size={100}
              />
            </div>
          </div> */}

          {/* Invoice From Section */}
          <div className="flex flex-col justify-start items-end w-[40%]">
            <h3
              className={`text-lg font-bold inline-block underline`}
              // style={{
              //   backgroundColor: invoiceSetting?.second_code || undefined,
              //   borderColor: invoiceSetting?.first_code
              //     ? invoiceSetting.first_code
              //     : "orange",
              // }}
            >
              Invoice From:
            </h3>
            <div className="mt-2 text-right">
              <p className="font-semibold">{invoiceSetting?.shop_name}</p>
              <p className="text-gray-600">
                Phone: {invoiceSetting?.mobile_number ? invoiceSetting?.mobile_number : invoice?.user_info?.phone}
              </p>
              <p className="text-gray-600">{invoice?.user_info?.address}</p>
              <p className="text-gray-600">{invoice?.user_info?.email}</p>
              {invoice.delivery_method?.type_name.toLowerCase() !== "hand-to-hand" ? (
                <>
                  <p>
                    <span>Receiver Name </span>: <span>{invoice.delivery_customer_name}</span>
                  </p>
                  <p>
                    <span>Receiver Phone </span>: <span className="">{invoice.delivery_customer_phone}</span>
                  </p>
                  <p>
                    <span>Receiver Address</span> : <span className="">{invoice.delivery_customer_address}</span>
                  </p>
                </>
              ) : (
                ""
              )}
            </div>
          </div>
        </div>

        {/* Services Table */}
        <div className="mt-2 overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr
                className="text-sm"
                // style={{
                //   backgroundColor: invoiceSetting?.first_code || "orange",
                // }}
              >
                <th className="border-2 border-black  text-center py-2">#</th>
                <th className="border-2 border-black  text-center py-2">DESCRIPTION</th>
                <th className="border-2 border-black  text-center py-2">WARRANTY</th>
                <th className="border-2 border-black  text-center py-2">QTY</th>
                <th className="border-2 border-black  text-center py-2">PRICE</th>
                <th className="border-2 border-black  text-center py-2">TOTAL</th>
              </tr>
            </thead>

            <tbody className="divide-y-1 font-nunito font-semibold">
              {(() => {
                let rowCounter = 0
                const processedProductIds = new Set()
                let subtotalPrice = 0
                let exchangeTotalPrice = 0

                // Sales Rows
                const salesRows = invoice?.sales_details?.map((item) => {
                  const findImeis = invoiceImeis.filter((imei) => imei.product_id === item.product_id)

                  if (processedProductIds.has(item.product_id)) {
                    return null
                  }

                  processedProductIds.add(item.product_id)

                  if (findImeis.length > 0) {
                    const qty = findImeis.length
                    totalItemsPrintCustomize += qty
                    const itemSubtotal = findImeis.reduce((acc, prod) => acc + prod.sale_price, 0)
                    subtotalPrice += itemSubtotal
                  } else {
                    const itemSubtotal = item.qty * item.price
                    subtotalPrice += itemSubtotal
                    totalQty += Number(item.qty)
                    totalItemsPrintCustomize += 1
                  }

                  return findImeis.length > 0 ? (
                    findImeis.map((imei, index) => (
                      <tr key={imei.id} className="text-sm border-b-2 border-gray-200">
                        <td className=" px-4 text-center">{++rowCounter}</td>
                        <td className="py-1 px-4">
                          {/* {imei?.product_name} {imei?.optional_name}{" "}
                          {imei?.color}{" "}
                          {imei?.storage ? `${imei.storage}GB` : ""}{" "}
                          {imei?.battery_life ? `BH-${imei.battery_life}%` : ""}{" "}
                          {imei?.regeion} */}
                          {`${imei?.product_name || ""} ${imei?.color || ""} ${
                            imei?.storage ? imei.storage + " GB" : ""
                          } - ${imei?.region || ""} ${imei?.battery_life ? `(BH-${imei.battery_life}%)` : ""}`}

                          <br />
                          <span className="text-[10px]">{imei?.imei}</span>
                        </td>
                        <td className="py-1 px-4 text-center">
                          {invoice.defaultwarranties?.map(
                            (warrantyItem) =>
                              warrantyItem.invoice_id === invoice.invoice_id &&
                              warrantyItem.product_id === item.product_id &&
                              (warrantyItem.warranty_id == null ? (
                                <span key={warrantyItem.id}>
                                  {warrantyItem.default_warranties_count || ""} {item.product_info.warrenty || ""}
                                </span>
                              ) : (
                                <span key={warrantyItem.id}>
                                  {warrantyItem.warranty?.warranties_count || ""} {warrantyItem.warranty?.name || ""}
                                </span>
                              )),
                          )}
                        </td>
                        <td className="py-1 px-4 text-center">1</td>
                        <td className="py-1 px-4 text-right">{Intl.NumberFormat('en-IN').format(formatPrice(imei.sale_price))}</td>
                        <td className="py-1 px-4 text-right">
                          {Intl.NumberFormat('en-IN').format(formatPrice(imei.sale_price))}
                          {invoiceSetting?.currency_info?.code || " BDT"}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr key={item.id} className="text-sm border-b-2 border-gray-200">
                      <td className="py-1 px-4 text-center">{++rowCounter}</td>
                      <td className="py-1 px-4">
                        {item.product_info.name}
                        <br />
                        <span className="text-[10px]">{item.product_info.serial}</span>
                      </td>
                      <td className="py-1 px-4 text-center">
                        {invoice.defaultwarranties?.map(
                          (warrantyItem) =>
                            warrantyItem.invoice_id === invoice.invoice_id &&
                            warrantyItem.product_id === item.product_id &&
                            (warrantyItem.warranty_id == null ? (
                              <span key={warrantyItem.id}>
                                {warrantyItem.default_warranties_count || ""} {item.product_info.warrenty || ""}
                              </span>
                            ) : (
                              <span key={warrantyItem.id}>
                                {warrantyItem.warranty?.warranties_count || ""} {warrantyItem.warranty?.name || ""}
                              </span>
                            )),
                        )}
                      </td>
                      <td className="py-1 px-4 text-center">{item.qty}</td>
                      <td className="py-1 px-4 text-right">{Intl.NumberFormat('en-IN').format(item.price)}</td>
                      <td className="py-1 px-4 text-right">
                        {Intl.NumberFormat('en-IN').format(formatPrice(item.qty * item.price))} {invoiceSetting?.currency_info?.code || " BDT"}
                      </td>
                    </tr>
                  )
                })

                // Exchange Rows
                const exchangeRows = exChangeImeis?.map((exchangeItem) => {
                  exchangeTotalPrice += Number(exchangeItem.purchase_price || 0)

                  return (
                    <tr key={`exchange-${exchangeItem.id}`} className="text-sm border-b-2 border-gray-200 text-red-500">
                      <td className="py-1 px-4 text-center">{++rowCounter}</td>
                      <td className="py-1 px-4">
                        {/* {exchangeItem.product_name}{" "}
                        {exchangeItem?.ram ? exchangeItem?.ram : ""}{" "}
                        {exchangeItem?.storage ? exchangeItem?.storage : ""}{" "}
                        {exchangeItem?.battery_life
                          ? exchangeItem?.battery_life
                          : ""} */}
                        {`${exchangeItem?.product_name || ""} ${
                          exchangeItem?.color ? exchangeItem.color : ""
                        }  - ${exchangeItem?.regeion || ""} ${
                          exchangeItem?.battery_life ? `(BH-${exchangeItem.battery_life}%)` : ""
                        }`}
                        <br />
                        <span className="text-[10px]">{exchangeItem.imei || "N/A"}</span>
                        <span className="text-[10px]"> (Exchanged Product)</span>
                      </td>
                      <td className="py-1 px-4 text-center">{exchangeItem.optional_name || ""}</td>
                      <td className="py-1 px-4 text-center">{""}</td>
                      <td className="py-1 px-4 text-right">{Intl.NumberFormat('en-IN').format(formatPrice(exchangeItem.purchase_price) || 0)}</td>
                      <td className="py-1 px-4 text-right">
                        {Intl.NumberFormat('en-IN').format(formatPrice(exchangeItem.purchase_price) || 0)}
                        {invoiceSetting?.currency_info?.code || "BDT"}
                      </td>
                    </tr>
                  )
                })

                totalPricePrintCustomize = subtotalPrice - exchangeTotalPrice

                return [...salesRows, ...exchangeRows]
              })()}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        {/* Footer */}
        <div className="mt-3 flex justify-between gap-8 px-4">
          {/* Left: Paid By Section */}
          <div className="flex-1 relative">
            {invoice?.multiple_payment?.length > 0 ? (
              <div>
                {(() => {
                  const grandTotal = Number.parseFloat(
                    (
                      Number(totalPrice) +
                      Number(invoice?.vat || 0) +
                      Number(invoice?.tax || 0) +
                      Number(invoice?.delivery_fee || 0)
                    ).toFixed(2),
                  )
                  const paidAmount = Number(invoice.paid_amount && invoice.paid_amount !== 0 ? invoice.paid_amount : 0)
                  const dueAmount = grandTotal - paidAmount

                  const isFullyPaid = dueAmount === 0
                  const isFullyDue = paidAmount === 0
                  const isPartiallyPaid = paidAmount > 0

                  return (
                    <span
                      style={{
                        letterSpacing: "0.08em",
                        transform: "rotate(-45deg)",
                        display: "inline-block",
                        position: "absolute",
                        opacity: 1,
                        fontSize: "14px",
                        color: "gray",
                        top: "50%",
                        left: "50%",
                        transformOrigin: "center",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {isFullyDue ? (
                        "The amount is fully due"
                      ) : (
                        <>
                          Paid by{" "}
                          {invoice?.multiple_payment
                            ?.map((payment) => payment.payment_type.type_name)
                            .join(", ")
                            .replace(/, ([^,]*)$/, " and $1")}{" "}
                          {isFullyPaid ? "" : "Partially"}
                        </>
                      )}
                    </span>
                  )
                })()}
              </div>
            ) : (
              <span>No payment information available</span>
            )}
          </div>

          {/* Right: Subtotal Section */}
          <div className="flex-1 text-right">
            <p className="flex justify-between">
              <span className="font-semibold font-nunito">Subtotal:</span>
              <span className="font-semibold font-nunito">
                {Intl.NumberFormat('en-IN').format(formatPrice(totalPricePrintCustomize))} {invoiceSetting?.currency_info?.code || " BDT"}
              </span>
            </p>
            {/* <p className="flex justify-between ">
              <span className="font-semibold font-nunito">Tax:</span>
              <span className="font-semibold font-nunito">
                {formatPrice(invoice.tax || 0)}{" "}
                {invoiceSetting?.currency_info?.code || " BDT"}
              </span>
            </p> */}
            {invoice?.delivery_info_id && (
              <p className="flex justify-between">
                <span className="font-semibold font-nunito">Delivery Fee:</span>
                <span className="font-semibold font-nunito">
                  {Intl.NumberFormat('en-IN').format(formatPrice(invoice?.delivery_fee || 0))} {invoiceSetting?.currency_info?.code || " BDT"}
                </span>
              </p>
            )}
            <p className="flex justify-between">
              <span className="font-semibold font-nunito">Discount:</span>
              <span className="font-semibold font-nunito">
                {Intl.NumberFormat('en-IN').format(formatPrice(invoice.discount || 0))} {invoiceSetting?.currency_info?.code || " BDT"}
              </span>
            </p>
            {invoice?.delivery_fee > 0 && (
              <p className="flex justify-between">
                <span className="font-semibold font-nunito">Delivery Fee:</span>
                <span className="font-semibold font-nunito">
                  {Intl.NumberFormat('en-IN').format(formatPrice(invoice.delivery_fee || 0))} {invoiceSetting?.currency_info?.code || " BDT"}
                </span>
              </p>
            )}
            <div
              style={{
                borderTop: "0.5px solid #D3D3D3",
                margin: "10px 0",
              }}
            ></div>
            <p className="flex justify-between">
              <span className="font-semibold font-nunito">Grand Total:</span>
              <span className="font-semibold font-nunito">
                {Intl.NumberFormat('en-IN').format(formatPrice(grandTotal || 0))} {invoiceSetting?.currency_info?.code || " BDT"}
              </span>
            </p>
            <p className="flex justify-between">
              <span className="font-semibold font-nunito">Paid Amount:</span>
              <span className="font-semibold font-nunito">
                {/* {formatPrice(paidAmount || 0)}{" "} */}
                {(() => {
                  const totalExchangePrice =
                    exChangeImeis?.reduce((acc, item) => acc + (item.purchase_price || 0), 0) || 0

                  const adjustedPaidAmount = invoice.paid_amount && invoice.paid_amount !== "" ? invoice.paid_amount : 0

                  return Intl.NumberFormat('en-IN').format(formatPrice(adjustedPaidAmount)) + " " + (invoiceSetting?.currency_info?.code || " BDT")
                })()}
              </span>
            </p>
            <div
              style={{
                borderTop: "0.5px solid #D3D3D3",
                margin: "10px 0",
              }}
            ></div>
            <p className="flex justify-between">
              <span className="font-semibold font-nunito">Due Amount:</span>
              <span className="font-semibold font-nunito">
                {Number.parseFloat(
                  Number(totalPricePrintCustomize) +
                    Number(invoice?.vat) +
                    Number(invoice?.tax) +
                    Number(invoice?.delivery_fee) -
                    Number(invoice?.discount) -
                    Number(invoice.paid_amount && invoice.paid_amount !== "" ? invoice.paid_amount : 0),
                ).toFixed(2) < 0
                  ? 0
                  : Intl.NumberFormat('en-IN').format(Number.parseFloat(
                      Number(totalPricePrintCustomize) +
                        Number(invoice?.vat) +
                        Number(invoice?.tax) +
                        Number(invoice?.delivery_fee) -
                        Number(invoice?.discount) -
                        Number(invoice.paid_amount && invoice.paid_amount !== "" ? invoice.paid_amount : 0),
                    ).toFixed(2))}{" "}
                {invoiceSetting?.currency_info?.code ? invoiceSetting?.currency_info?.code : " BDT"}
              </span>
            </p>
            <div
              className="mt-1 border-2 border-black px-2 py-2 inline-block"
              // style={{
              //   backgroundColor: invoiceSetting?.first_code || "orange",
              // }}
            >
              <span className="font-bold">
                TOTAL:{" "}
                {Intl.NumberFormat('en-IN').format(formatPrice(
                  Number(totalPricePrintCustomize) +
                    Number(invoice?.vat || 0) +
                    Number(invoice?.tax || 0) +
                    Number(invoice?.delivery_fee || 0) -
                    Number(invoice?.discount || 0),
                ))}{" "}
                {invoiceSetting?.currency_info?.code || " BDT"}
              </span>
            </div>
          </div>
        </div>

        {/* QR Code */}

        {/* Terms and Signature */}
        {/* <div className="flex justify-between space-x-5 text-[10px] lg:text-sm mt-1">
          <div className="w-1/2">
            <h3 className="text-[10px] font-semibold text-gray-800 mb-2">
              Terms and Conditions
            </h3>
            <ul className="list-disc list-inside text-gray-700 text-[10px]">
              {inputs?.map((item, index) => (
                <li key={item.id || index}>{item.description}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-start items-start">
            <div className="border-t border-gray-400 mt-16">
              <p className="font-bold">Customer Signature</p>
            </div>

            <div className="border-t border-gray-400 mt-20">
              <p className="font-bold">Authorized Signature</p>
            </div>
            <div className="flex justify-start mt-2">
              <QRCode
                className="w-[50px] object-contain"
                value={
                  invoice?.user_info?.web_address ||
                  invoice?.user_info?.invoice_settings?.web_address ||
                  "No Web Address set to the QR code"
                }
                size={50}
              />
            </div>
          </div>
        </div> */}

        <div className="w-full">
          <h3 className="text-[10px] font-semibold text-gray-800 mb-2">Terms and Conditions</h3>
          <ul className="list-disc list-inside text-gray-700 text-[10px]">
            {inputs?.map((item, index) => (
              <li key={item.id || index}>{item.description}</li>
            ))}
          </ul>
        </div>
        <div className="flex justify-between space-x-5 text-[10px] lg:text-sm mt-16">
          <div className="border-t border-gray-400 ">
            <p className="font-bold">Customer Signature</p>
          </div>
          <QRCode
            className="w-[50px] object-contain"
            // value={
            //   invoice?.user_info?.web_address ||
            //   invoice?.user_info?.invoice_settings?.web_address ||
            //   "No Web Address set to the QR code"
            // }
            value={BASE_URL + "/invoice-view/" + invoice?.invoice_id}
            size={50}
          />
          <div className="border-t border-gray-400 ">
            <p className="font-bold">Authorized Signature</p>
          </div>
        </div>
        {/* <div className="flex justify-between space-x-5 text-[10px] lg:text-sm mt-1">
          <div className="flex flex-col justify-start items-start">
            <div className="flex justify-start mt-2">
              <QRCode
                className="w-[50px] object-contain"
                value={
                  invoice?.user_info?.web_address ||
                  invoice?.user_info?.invoice_settings?.web_address ||
                  "No Web Address set to the QR code"
                }
                size={50}
              />
            </div>
          </div>
        </div> */}

        {/* Simple Footer */}
        <div className="mt-8 text-center text-xs text-gray-500">
          <p>Thank you for your business</p>
        </div>
      </div>
    </div>
  )
}

export default PdfHtmlContentCustomizeWithoutColor
