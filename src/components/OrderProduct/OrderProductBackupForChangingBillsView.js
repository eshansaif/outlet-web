<div
              className={`p-[5px] ${
                orderList.length > 4
                  ? "h-[400px] overflow-y-scroll overflow-x-hidden"
                  : "overflow-hidden"
              }`}
            >
              {orderList &&
                orderList.map((orderFood, inx) => {
                  let discount = 0;
                  if (
                    (orderFood?.discount_type == "Percentage" ||
                      orderFood?.discount_type == "2") &&
                    orderFood?.discount
                  ) {
                    discount =
                      type === "purchase"
                        ? formatPrice(0)
                        : type === "wholesale"
                        ? formatPrice(0)
                        : formatPrice(
                            orderFood.wholesale_price *
                              (orderFood.discount / 100)
                          );
                  } else {
                    discount =
                      type === "purchase" || type === "wholesale"
                        ? 0
                        : orderFood?.discount;
                  }
                  //discount = orderFood.current_stock * orderFood.discount;
                  let subtotalPrice = 0;
                  ///////////////////////////////////////////////////////////////////////////////////////
                  if (type == "purchase") {
                    if (orderFood.variantsSum) {
                      subtotalPrice = orderFood * subtotalPurchasePrice;
                    } else {
                      /* subtotalPrice = formatPrice(
                        orderFood.qty * orderFood?.purchase_price
                      ); */
                      subtotalPrice = orderFood.qty * orderFood?.purchase_price;
                    }
                    subtotal += Number(subtotalPrice);
                  } else if (type == "wholesale") {
                    if (orderFood.variantsSum) {
                      subtotalPrice = orderFood * subtotalPurchasePrice;
                    } else {
                      /* subtotalPrice = formatPrice(
                        orderFood.qty * orderFood?.wholesale_price
                      ); */
                      subtotalPrice =
                        orderFood.qty * orderFood?.wholesale_price;
                    }
                    subtotal += Number(subtotalPrice);
                  } else {
                    /* subtotalPrice = formatPrice(
                      orderFood.qty * (orderFood?.retails_price - discount)
                    ); */
                    // subtotalPrice = isExchangeMap[orderFood.id]
                    //   ? orderFood.variantsSum
                    //     ? orderFood.variants[0].purchase_price - discount
                    //     : orderFood.qty * (orderFood?.purchase_price - discount)
                    //   : orderFood.qty * (orderFood?.retails_price - discount);
                    subtotalPrice = orderFood.onExchange
                      ? orderFood.qty * orderFood.purchase_price * -1
                      : orderFood.qty * (orderFood.retails_price - discount);
                    subtotal += Number(subtotalPrice);
                  }
                  //vats = formatPrice(0.15 * subtotal);
                  //taxes = formatPrice(0.1 * subtotal);

                  const qty = `x${orderFood?.qty}`;
                  const numericQty = parseInt(qty.replace(/\D/g, ""), 10); // Remove all non-numeric characters and convert to integer
                  const unitPrice =
                    numericQty > 0 ? subtotalPrice / numericQty : 0;
                  // const qty129 = `x`
                  return (
                    // <div
                    //   key={inx}
                    //   className="flex items-center justify-between rounded-[16px] bg-[#fff] px-[0px] custom_shadow p-2 box-border mb-[15px]"
                    // >
                    //   {/* new */}

                    //   {/* first col */}
                    //   <div className="flex gap-2 w-3/6 items-center">
                    //     {/* image */}
                    //     <div className="w-[50px] h-[50px]">
                    //       <img
                    //         className="w-full h-full rounded-md object-contain"
                    //         src={
                    //           orderFood?.image_path
                    //             ? orderFood.image_path
                    //             : shop_logo
                    //         }
                    //         alt={orderFood?.name}
                    //       />
                    //     </div>
                    //     {/* product name & discount */}
                    //     <div className="space-y-[2px]">
                    //       <h4 className="text-sm">
                    //         {orderFood.name?.length > 20 ? (
                    //           <>{orderFood.name.slice(0, 15) + "..."}</>
                    //         ) : (
                    //           orderFood.name
                    //         )}
                    //       </h4>
                    //       <div className="flex gap-1 items-center">
                    //         {/* discount info */}
                    //         {type !== "purchase" && (
                    //           <>
                    //             <p className="text-[#00B894] w-fit text-[7px] font-nunito font-bold px-2 pt-[4px] pb-[2px] bg-[#00B8941a] text-center rounded-[5px]">
                    //               {orderFood?.discount +
                    //                 " " +
                    //                 (orderFood?.discount_type ===
                    //                   "Percentage" ||
                    //                 orderFood?.discount_type === "2"
                    //                   ? "%"
                    //                   : selectedFood?.currency_code
                    //                   ? selectedFood?.currency_code
                    //                   : invoiceSetting?.currency_info?.code ||
                    //                     "BDT")}{" "}
                    //               off
                    //             </p>
                    //             <p className="text-blue-500  w-fit text-[8px] font-nunito font-extrabold px-1 pt-[4px] pb-[2px] bg-[#00B8941a] text-center rounded-[5px]">
                    //               Unit Price:{" "}
                    //               {user.type == 8 ? (
                    //                 <span className="text-xs">
                    //                   {orderFood?.product129Price &&
                    //                   orderFood?.product129Qty
                    //                     ? (orderFood.product129Price *
                    //                         orderFood?.product129Qty) /
                    //                       orderFood?.product129Qty
                    //                     : orderFood.product129Price}
                    //                 </span>
                    //               ) : (
                    //                 <span className="text-xs">{unitPrice}</span>
                    //               )}{" "}
                    //               {orderFood?.currency_code
                    //                 ? orderFood?.currency_code
                    //                 : invoiceSetting?.currency_info?.code ||
                    //                   "BDT"}
                    //             </p>
                    //           </>
                    //         )}

                    //         {/* Exchange checkbox */}

                    //         {/* Conditional Modal Button */}
                    //         {type === "booking" ||
                    //         type === "billing" ||
                    //         type === "wholesale" ? (
                    //           isExchangeMap[orderFood.id] ? (
                    //             <>
                    //               {console.log(
                    //                 "In Exchange variation................ ",
                    //                 orderFood
                    //               )}
                    //               <label
                    //                 htmlFor="my_modal_productVariation"
                    //                 className="cursor-pointer"
                    //                 onClick={() => {
                    //                   if (orderFood.have_variant == 1) {
                    //                     setProductVariation(true);
                    //                     setSelectedItem(orderFood);
                    //                   }
                    //                 }}
                    //               >
                    //                 <img
                    //                   src={ProductVariationIcon}
                    //                   alt="productVariation"
                    //                   className="w-5"
                    //                 />
                    //               </label>
                    //             </>
                    //           ) : (
                    //             <label
                    //               htmlFor="my_modal_warranty"
                    //               className="cursor-pointer"
                    //               onClick={() => {
                    //                 setWarrantyModal(true);
                    //                 setSelectedItem(orderFood);
                    //               }}
                    //             >
                    //               <img
                    //                 src={warrantyIcon}
                    //                 alt="warrantyIcon"
                    //                 className="w-5"
                    //               />
                    //             </label>
                    //           )
                    //         ) : (
                    //           <label
                    //             htmlFor="my_modal_productVariation"
                    //             className="cursor-pointer"
                    //             onClick={() => {
                    //               if (orderFood.have_variant == 1) {
                    //                 setProductVariation(true);
                    //                 setSelectedItem(orderFood);
                    //               }
                    //             }}
                    //           >
                    //             <img
                    //               src={ProductVariationIcon}
                    //               alt="productVariation"
                    //               className="w-5"
                    //             />
                    //           </label>
                    //         )}

                    //         {initialValue129 ? (
                    //           <p className="text-xs font-semibold font-nunito">
                    //             ({`${parseInt(initialValue129).toFixed(2)}`})
                    //           </p>
                    //         ) : null}
                    //       </div>
                    //     </div>
                    //   </div>
                    //   {/* second col */}
                    //   <div className="w-2/6 ">
                    //     {type == "purchase" ? (
                    //       <>
                    //         {user.type == 8 ? (
                    //           <p className="text-[#000232] font-nunito font-semibold text-xs flex-grow p-2">
                    //             <input
                    //               type="text"
                    //               ref={(el) =>
                    //                 (inputRefs.current[orderFood.id] = el)
                    //               }
                    //               value={
                    //                 orderFood?.product129Price
                    //                   ? orderFood?.product129Price &&
                    //                     !orderFood?.product129Qty
                    //                     ? orderFood?.product129Price
                    //                     : orderFood?.product129Price *
                    //                       orderFood?.product129Qty
                    //                   : ""
                    //               }
                    //               className="w-[100px] mb-1 text-right text-[#102048] font-semibold placeholder:text-[#91919F] bg-transparent outline-none text-sm rounded-[5px] border border-[#C1CFEF] focus:outline-none p-[6px]"
                    //               onChange={(e) => {
                    //                 handleSelectedItemQty129(
                    //                   orderFood,
                    //                   "price",
                    //                   e
                    //                 );
                    //               }}
                    //               onFocus={handleFocus} // Automatically select text on focus
                    //             />
                    //           </p>
                    //         ) : orderFood.have_variant == 1 ? (
                    //           <p className="text-[#000232] font-nunito font-semibold text-xs flex-grow p-2">
                    //             <input
                    //               type="text"
                    //               value={
                    //                 orderFood.have_variant == 1
                    //                   ? subtotalPurchasePrice
                    //                   : subtotalPrice
                    //               }
                    //               className="w-[100px] mb-1 text-right text-[#102048] font-semibold placeholder:text-[#91919F] bg-transparent outline-none text-sm rounded-[5px] border border-[#C1CFEF] focus:outline-none p-[6px]"
                    //               onChange={(e) => {
                    //                 //setSubtotalPurchasePrice(e.target.value);
                    //                 handleSelectedFoodPrice(
                    //                   orderFood,
                    //                   parseInt(e.target.value),
                    //                   inx
                    //                 );
                    //               }}
                    //               onFocus={handleFocus} // Automatically select text on focus
                    //             />
                    //           </p>
                    //         ) : (
                    //           <p className="text-[#000232] font-nunito font-semibold text-xs flex-grow p-2">
                    //             <input
                    //               type="text"
                    //               value={orderFood?.purchase_price}
                    //               className="w-[100px] mb-1 text-right text-[#102048] font-semibold placeholder:text-[#91919F] bg-transparent outline-none text-sm rounded-[5px] border border-[#C1CFEF] focus:outline-none p-[6px]"
                    //               onChange={(e) => {
                    //                 // setSubtotalPurchasePrice(e.target.value);
                    //                 handleSelectedFoodPrice(
                    //                   orderFood,
                    //                   e.target.value,
                    //                   inx
                    //                 );
                    //               }}
                    //               onFocus={handleFocus} // Automatically select text on focus
                    //             />
                    //           </p>
                    //         )}
                    //       </>
                    //     ) : type === "wholesale" ? (
                    //       <p className="flex justify-center gap-x-1 text-[#00023280] font-nunito text-xs font-bold ">
                    //         {/* <span>{subtotalPrice}</span> */}
                    //         <input
                    //           type="text"
                    //           value={subtotalPrice}
                    //           className="w-[100px] mb-1 text-right text-[#102048] font-semibold placeholder:text-[#91919F] bg-transparent outline-none text-sm rounded-[5px] border border-[#C1CFEF] focus:outline-none p-[6px]"
                    //           onChange={(e) => {
                    //             setSubtotalPurchasePrice(
                    //               parseInt(e.target.value) || 0
                    //             );
                    //             handleSelectedFoodPriceBilling(
                    //               orderFood,
                    //               parseInt(e.target.value),
                    //               inx,
                    //               "wholesale"
                    //             );
                    //           }}
                    //           onFocus={handleFocus}
                    //         />
                    //         <span className="text-[7px]">
                    //           {invoiceSetting?.currency_info?.code
                    //             ? invoiceSetting?.currency_info?.code
                    //             : "BDT"}
                    //         </span>
                    //       </p>
                    //     ) : (
                    //       <>
                    //         {user.type == 8 ? (
                    //           <p className="flex justify-center gap-x-1 text-[#00023280] font-nunito text-xs font-bold ">
                    //             {/* <span>{subtotalPrice}</span> */}
                    //             <input
                    //               type="text"
                    //               ref={(el) =>
                    //                 (inputRefs.current[orderFood.id] = el)
                    //               }
                    //               value={
                    //                 orderFood?.product129Price
                    //                   ? orderFood?.product129Price &&
                    //                     !orderFood?.product129Qty
                    //                     ? orderFood?.product129Price
                    //                     : orderFood?.product129Price *
                    //                       orderFood?.product129Qty
                    //                   : ""
                    //               }
                    //               className="w-[100px] mb-1 text-right text-[#102048] font-semibold placeholder:text-[#91919F] bg-transparent outline-none text-sm rounded-[5px] border border-[#C1CFEF] focus:outline-none p-[6px]"
                    //               onChange={(e) =>
                    //                 handleSelectedItemQty129(
                    //                   orderFood,
                    //                   "price",
                    //                   e
                    //                 )
                    //               }
                    //               onFocus={handleFocus}
                    //             />
                    //             <span className="text-[7px]">
                    //               {invoiceSetting?.currency_info?.code
                    //                 ? invoiceSetting?.currency_info?.code
                    //                 : "BDT"}
                    //             </span>
                    //           </p>
                    //         ) : (
                    //           <p className="flex justify-center gap-x-1 text-[#00023280] font-nunito text-xs font-bold ">
                    //             {/* <span>{subtotalPrice}</span> */}
                    //             {console.log("FOR Exchange Input")}
                    //             <input
                    //               // type="text"
                    //               // value={subtotalPrice} //parseFloat(subtotalPrice)
                    //               type="number"
                    //               step="0.01" //added for decimal value
                    //               value={
                    //                 subtotalPrice !== null &&
                    //                 !isNaN(subtotalPrice)
                    //                   ? subtotalPrice < 0
                    //                     ? subtotalPrice * -1
                    //                     : subtotalPrice
                    //                   : ""
                    //               }
                    //               className="w-[100px] mb-1 text-right text-[#102048] font-semibold placeholder:text-[#91919F] bg-transparent outline-none text-sm rounded-[5px] border border-[#C1CFEF] focus:outline-none p-[6px]"
                    //               onChange={(e) => {
                    //                 console.log(
                    //                   "Using this input................"
                    //                 );
                    //                 handleSelectedFoodPriceBilling(
                    //                   orderFood,
                    //                   parseFloat(e.target.value), //converted to float from parseInt(e.target.value)
                    //                   inx,
                    //                   "billing"
                    //                 );
                    //               }}
                    //               onFocus={handleFocus}
                    //             />
                    //             <span className="text-[7px]">
                    //               {invoiceSetting?.currency_info?.code
                    //                 ? invoiceSetting?.currency_info?.code
                    //                 : "BDT"}
                    //             </span>
                    //           </p>
                    //         )}
                    //       </>
                    //     )}

                    //     <div className="flex items-center gap-x-1 w-[75px] h-[20px]">
                    //       {type !== "purchase" && orderFood?.imeis?.length ? (
                    //         <button className="quantity-decrement">
                    //           <FontAwesomeIcon icon={faAngleLeft} />
                    //         </button>
                    //       ) : (
                    //         <button
                    //           className="quantity-decrement"
                    //           onClick={() => {
                    //             handleSelectedFood(
                    //               orderFood,
                    //               "decrement",
                    //               user.type
                    //             );
                    //           }}
                    //           // onClick={ orderFood?.imeis?.length ? "" : () => {handleSelectedFood(orderFood, "decrement")}}
                    //         >
                    //           <FontAwesomeIcon icon={faAngleLeft} />
                    //         </button>
                    //       )}
                    //       <p className="text-[#000232] font-nunito font-semibold text-xs flex-grow">
                    //         {user.type == 8 && type !== "purchase" ? (
                    //           <input
                    //             type="text"
                    //             value={`x${
                    //               orderFood.product129Qty
                    //                 ? orderFood.product129Qty
                    //                 : ""
                    //             }`}
                    //             className="text-center bg-white pb-[3px] pl-[2px] pr-[0px] pt-[3px] w-[100%]"
                    //             onChange={(e) => {
                    //               handleSelectedItemQty129(orderFood, "qty", e);
                    //             }}
                    //           />
                    //         ) : orderFood?.imeis?.length ? (
                    //           <input
                    //             type="text"
                    //             value={qty}
                    //             className="text-center bg-white pb-[3px] pl-[2px] pr-[0px] pt-[3px] w-[100%]"
                    //           />
                    //         ) : (
                    //           <input
                    //             type="text"
                    //             value={qty}
                    //             className="text-center bg-white pb-[3px] pl-[2px] pr-[0px] pt-[3px] w-[100%]"
                    //             onChange={(e) =>
                    //               handleSelectedFoodQty(orderFood, e)
                    //             }
                    //           />
                    //         )}
                    //       </p>
                    //       {/* {console.log(orderFood)} */}
                    //       {type !== "purchase" && orderFood?.imeis?.length ? (
                    //         <button className="quantity-increment">
                    //           <FontAwesomeIcon icon={faAngleRight} />
                    //         </button>
                    //       ) : (
                    //         <button
                    //           className="quantity-increment"
                    //           onClick={() => {
                    //             handleSelectedFood(
                    //               orderFood,
                    //               "increment",
                    //               user.type
                    //             );
                    //           }}
                    //         >
                    //           <FontAwesomeIcon icon={faAngleRight} />
                    //         </button>
                    //       )}
                    //     </div>
                    //   </div>
                    //   {/* third col */}
                    //   <p
                    //     className="w-[23px] bg-[#FF0303] rounded-[5px] p-1 h-6"
                    //     onClick={() => {
                    //       handleDelete(inx);
                    //     }}
                    //   >
                    //     <MdClose className="text-[#FFFFFF]"></MdClose>
                    //   </p>
                    // </div>

                    // ______________________Newly added code__________________________________

                    <div
                      key={inx}
                      className="flex items-center justify-between w-full border-b border-gray-200 py-2 text-sm font-nunito"
                    >
                      {/* No. Column */}
                      <div className="w-[5%] px-1 text-gray-500">{inx + 1}</div>

                      {/* Name Column */}
                      <div className="w-[36%] px-2">
                        <div className="flex flex-col">
                          {/* Product name */}
                          <h4 className="font-medium break-words whitespace-normal">
                            {orderFood.name}
                          </h4>

                          {/* Discount and unit price in a row */}
                          <div className="hidden items-center gap-2 mt-1 ">
                            {type !== "purchase" && (
                              <>
                                <p className="text-[#00B894] w-fit text-[7px] font-nunito font-bold px-2 pt-[4px] pb-[2px] bg-[#00B8941a] text-center rounded-[5px]">
                                  {orderFood?.discount +
                                    " " +
                                    (orderFood?.discount_type ===
                                      "Percentage" ||
                                    orderFood?.discount_type === "2"
                                      ? "%"
                                      : selectedFood?.currency_code
                                      ? selectedFood?.currency_code
                                      : invoiceSetting?.currency_info?.code ||
                                        "BDT")}{" "}
                                  off
                                </p>
                                <p className="text-blue-500 w-fit text-[8px] font-nunito font-extrabold px-1 pt-[4px] pb-[2px] bg-[#00B8941a] text-center rounded-[5px]">
                                  Unit Price:{" "}
                                  {user.type == 8 ? (
                                    <span className="text-xs">
                                      {orderFood?.product129Price &&
                                      orderFood?.product129Qty
                                        ? (orderFood.product129Price *
                                            orderFood?.product129Qty) /
                                          orderFood?.product129Qty
                                        : orderFood.product129Price}
                                    </span>
                                  ) : (
                                    <span className="text-xs">{unitPrice}</span>
                                  )}{" "}
                                  {orderFood?.currency_code
                                    ? orderFood?.currency_code
                                    : invoiceSetting?.currency_info?.code ||
                                      "BDT"}
                                </p>
                              </>
                            )}
                          </div>

                          {/* Exchange checkbox and other elements */}
                          <div className="flex items-center gap-2 mt-1">
                            {type === "booking" ||
                            type === "billing" ||
                            type === "wholesale" ? (
                              isExchangeMap[orderFood.id] ? (
                                <>
                                  {console.log(
                                    "In Exchange variation................ ",
                                    orderFood
                                  )}
                                  <label
                                    htmlFor="my_modal_productVariation"
                                    className="cursor-pointer"
                                    onClick={() => {
                                      if (orderFood.have_variant == 1) {
                                        setProductVariation(true);
                                        setSelectedItem(orderFood);
                                      }
                                    }}
                                  >
                                    <img
                                      src={
                                        ProductVariationIcon ||
                                        "/placeholder.svg"
                                      }
                                      alt="productVariation"
                                      className="w-5"
                                    />
                                  </label>
                                </>
                              ) : (
                                <label
                                  htmlFor="my_modal_warranty"
                                  className="cursor-pointer"
                                  onClick={() => {
                                    setWarrantyModal(true);
                                    setSelectedItem(orderFood);
                                  }}
                                >
                                  <img
                                    src={warrantyIcon || "/placeholder.svg"}
                                    alt="warrantyIcon"
                                    className="w-5"
                                  />
                                </label>
                              )
                            ) : (
                              <label
                                htmlFor="my_modal_productVariation"
                                className="cursor-pointer"
                                onClick={() => {
                                  if (orderFood.have_variant == 1) {
                                    setProductVariation(true);
                                    setSelectedItem(orderFood);
                                  }
                                }}
                              >
                                <img
                                  src={
                                    ProductVariationIcon || "/placeholder.svg"
                                  }
                                  alt="productVariation"
                                  className="w-5"
                                />
                              </label>
                            )}

                            {initialValue129 ? (
                              <p className="text-xs font-semibold font-nunito">
                                (
                                {`${Number.parseInt(initialValue129).toFixed(
                                  2
                                )}`}
                                )
                              </p>
                            ) : null}
                          </div>
                        </div>
                      </div>

                      {/* Quantity Column */}
                      {/* <div className="w-[13%] mr-2">
        <div className="flex items-center justify-center space-x-1">
          {type !== "purchase" && orderFood?.imeis?.length ? (
            <button className="px-2 py-1 text-gray-500  bg-gray-100 rounded-md">
              <FontAwesomeIcon icon={faAngleLeft} />
            </button>
          ) : (
            <button
              className="px-2 py-1 text-gray-500 bg-gray-100 rounded-md"
              onClick={() => {
                handleSelectedFood(orderFood, "decrement", user.type)
              }}
            >
              <FontAwesomeIcon icon={faAngleLeft} />
            </button>
          )}

          <div className="bg-gray-100 px-1 rounded-md">
            {user.type == 8 && type !== "purchase" ? (
              <input
                type="text"
                value={`${orderFood.product129Qty ? orderFood.product129Qty : ""}`}
                className="w-[30px] text-center bg-transparent outline-none"
                onChange={(e) => {
                  handleSelectedItemQty129(orderFood, "qty", e)
                }}
              />
            ) : orderFood?.imeis?.length ? (
              <input type="text" value={`${qty}`} className="w-[30px] text-center bg-transparent outline-none" />
            ) : (
              <input
                type="text"
                value={`${qty}`}
                className="w-[30px] text-center bg-transparent outline-none"
                onChange={(e) => handleSelectedFoodQty(orderFood, e)}
              />
            )}
          </div>

          {type !== "purchase" && orderFood?.imeis?.length ? (
            <button className="p-1 text-gray-500 bg-gray-100 rounded-md">
              <FontAwesomeIcon icon={faAngleRight} />
            </button>
          ) : (
            <button
              className="p-1 text-gray-500 bg-gray-100 rounded-md"
              onClick={() => {
                handleSelectedFood(orderFood, "increment", user.type)
              }}
            >
              <FontAwesomeIcon icon={faAngleRight} />
            </button>
          )}
        </div>
      </div> */}

                      <div className="w-[15%] mr-2">
                        <div className="flex items-center justify-center space-x-1">
                          {type !== "purchase" && orderFood?.imeis?.length ? (
                            <button className="p-1 text-gray-500 bg-gray-100 rounded-md">
                              <FontAwesomeIcon icon={faAngleLeft} />
                            </button>
                          ) : (
                            <button
                              className="p-1 text-gray-500 bg-gray-100 rounded-md"
                              onClick={() => {
                                handleSelectedFood(
                                  orderFood,
                                  "decrement",
                                  user.type
                                );
                              }}
                            >
                              <FontAwesomeIcon icon={faAngleLeft} />
                            </button>
                          )}

                          <div className="bg-gray-100 px-1 rounded-md">
                            {user.type == 8 && type !== "purchase" ? (
                              <input
                                type="text"
                                value={`x${
                                  orderFood.product129Qty
                                    ? orderFood.product129Qty
                                    : ""
                                }`}
                                className="w-[40px] py-1 text-center bg-transparent outline-none"
                                onChange={(e) => {
                                  handleSelectedItemQty129(orderFood, "qty", e);
                                }}
                              />
                            ) : orderFood?.imeis?.length ? (
                              <input
                                type="text"
                                value={`${qty}`}
                                className="w-[40px] py-1 text-center bg-transparent outline-none"
                                // readOnly
                              />
                            ) : (
                              <input
                                type="text"
                                value={`${qty}`}
                                className="w-[40px] py-1 text-center bg-transparent outline-none"
                                onChange={(e) =>
                                  handleSelectedFoodQty(orderFood, e)
                                }
                              />
                            )}
                          </div>

                          {type !== "purchase" && orderFood?.imeis?.length ? (
                            <button className="p-1 text-gray-500 bg-gray-100 rounded-md">
                              <FontAwesomeIcon icon={faAngleRight} />
                            </button>
                          ) : (
                            <button
                              className="p-1 text-gray-500 bg-gray-100 rounded-md"
                              onClick={() => {
                                handleSelectedFood(
                                  orderFood,
                                  "increment",
                                  user.type
                                );
                              }}
                            >
                              <FontAwesomeIcon icon={faAngleRight} />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Price Column */}
                      <div className="w-[19%] px-2">
                        {type == "purchase" ? (
                          <>
                            {user.type == 8 ? (
                              <input
                                type="text"
                                ref={(el) =>
                                  (inputRefs.current[orderFood.id] = el)
                                }
                                value={
                                  orderFood?.product129Price
                                    ? orderFood?.product129Price &&
                                      !orderFood?.product129Qty
                                      ? orderFood?.product129Price
                                      : orderFood?.product129Price *
                                        orderFood?.product129Qty
                                    : ""
                                }
                                className="w-full text-right bg-gray-100 rounded-md px-2 py-1"
                                onChange={(e) => {
                                  handleSelectedItemQty129(
                                    orderFood,
                                    "price",
                                    e
                                  );
                                }}
                                onFocus={handleFocus}
                              />
                            ) : orderFood.have_variant == 1 ? (
                              <input
                                type="text"
                                value={
                                  orderFood.have_variant == 1
                                    ? subtotalPurchasePrice
                                    : subtotalPrice
                                }
                                className="w-full text-right bg-gray-100 rounded-md px-2 py-1"
                                onChange={(e) => {
                                  handleSelectedFoodPrice(
                                    orderFood,
                                    Number.parseInt(e.target.value),
                                    inx
                                  );
                                }}
                                onFocus={handleFocus}
                              />
                            ) : (
                              <input
                                type="text"
                                value={orderFood?.purchase_price}
                                className="w-full text-right bg-gray-100 rounded-md px-2 py-1"
                                onChange={(e) => {
                                  handleSelectedFoodPrice(
                                    orderFood,
                                    e.target.value,
                                    inx
                                  );
                                }}
                                onFocus={handleFocus}
                              />
                            )}
                          </>
                        ) : type === "wholesale" ? (
                          <input
                            type="text"
                            value={subtotalPrice}
                            className="w-full text-right bg-gray-100 rounded-md px-2 py-1"
                            onChange={(e) => {
                              setSubtotalPurchasePrice(
                                Number.parseInt(e.target.value) || 0
                              );
                              handleSelectedFoodPriceBilling(
                                orderFood,
                                Number.parseInt(e.target.value),
                                inx,
                                "wholesale"
                              );
                            }}
                            onFocus={handleFocus}
                          />
                        ) : (
                          <>
                            {user.type == 8 ? (
                              <input
                                type="text"
                                ref={(el) =>
                                  (inputRefs.current[orderFood.id] = el)
                                }
                                value={
                                  orderFood?.product129Price
                                    ? orderFood?.product129Price &&
                                      !orderFood?.product129Qty
                                      ? orderFood?.product129Price
                                      : orderFood?.product129Price *
                                        orderFood?.product129Qty
                                    : ""
                                }
                                className="w-full text-right bg-gray-100 rounded-md px-2 py-1"
                                onChange={(e) =>
                                  handleSelectedItemQty129(
                                    orderFood,
                                    "price",
                                    e
                                  )
                                }
                                onFocus={handleFocus}
                              />
                            ) : (
                              <input
                                type="number"
                                step="0.01"
                                value={
                                  subtotalPrice !== null &&
                                  !isNaN(subtotalPrice)
                                    ? subtotalPrice < 0
                                      ? subtotalPrice * -1
                                      : subtotalPrice
                                    : ""
                                }
                                className="w-full text-right bg-gray-100 rounded-md px-2 py-1"
                                onChange={(e) => {
                                  handleSelectedFoodPriceBilling(
                                    orderFood,
                                    Number.parseFloat(e.target.value),
                                    inx,
                                    "billing"
                                  );
                                }}
                                onFocus={handleFocus}
                              />
                            )}
                          </>
                        )}
                      </div>

                      {/* Subtotal Column */}
                      <div className="w-[15%] px-2 text-right font-medium">
                        {type == "purchase"
                          ? user.type == 8
                            ? orderFood?.product129Price &&
                              orderFood?.product129Qty
                              ? (
                                  orderFood.product129Price *
                                  orderFood?.product129Qty
                                ).toFixed(2)
                              : orderFood?.product129Price?.toFixed(2) || "0.00"
                            : (subtotalPrice || 0).toFixed(2)
                          : user.type == 8
                          ? orderFood?.product129Price &&
                            orderFood?.product129Qty
                            ? (
                                orderFood.product129Price *
                                orderFood?.product129Qty
                              ).toFixed(2)
                            : orderFood?.product129Price?.toFixed(2) || "0.00"
                          : (subtotalPrice || 0).toFixed(2)}
                      </div>

                      {/* Delete Button - positioned correctly on the right */}
                      <div className="w-[10%] px-2 flex justify-end">
                        <p
                          className="w-[23px] bg-[#FF0303] rounded-[5px] p-1 h-6 cursor-pointer"
                          onClick={() => {
                            handleDelete(inx);
                          }}
                        >
                          <MdClose className="text-[#FFFFFF]"></MdClose>
                        </p>
                      </div>
                    </div>
                  );
                })}
            </div>