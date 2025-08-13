import DatePicker from "react-datepicker";


// how to use it?

{/* <TopSaleProducts properties={{
  orderList, type, handleChangeDiscountType, discountType, moreDiscount, transactionDate, vat, tax, formatPrice, subTotalNew, selectedFood, invoiceSetting, deliveryFormData, deliveryAmount, inputStyle, grandTotalAfterDiscount, paidAmount, due, ItemSelectBox2, deliveryList, handleChangeSelect, paymentList, warningMessage, flashMessage, warrantyModal, productVariation, showPaymentModal, showModalWholeSaler, showModal, showModalSeller,showModalVendor, showQuickProductAddForm, showSeller, money
}}  /> */}

export const TopSaleProducts = (props) => {
  const {orderList, type, handleChangeDiscountType, discountType, moreDiscount, transactionDate, vat, tax, formatPrice, subTotalNew, selectedFood, invoiceSetting, deliveryFormData, deliveryAmount, inputStyle, grandTotalAfterDiscount, paidAmount, due, ItemSelectBox2, deliveryList, handleChangeSelect, paymentList, warningMessage, flashMessage, warrantyModal, productVariation, showPaymentModal, showModalWholeSaler, showModal, showModalSeller, showModalVendor, showQuickProductAddForm, showSeller, money} = props.properties
  return (
    <>

<div className="w-full md:w-[40%] bg-[#fff] shadow-xs rounded-[15px] px-[15px] box-border relative">
          <h4 className="text-[#000232] font-nunito font-bold text-lg pt-[18px] pb-[12px] ">
            Bills
          </h4>
          <div className="mt-[10px] mb-5">
            <div
              className={`p-[5px] ${orderList.length > 4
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
                        : (type === "wholesale"
                          ? formatPrice(0)
                          : formatPrice(orderFood.retails_price * (orderFood.discount / 100)));
                  } else {
                    discount = type === "purchase" || type === "wholesale" ? 0 : orderFood?.discount;
                  }
                  //discount = orderFood.current_stock * orderFood.discount;
                  let subtotalPrice = 0;

                  if (type == "purchase") {
                    if (orderFood.variantsSum) {
                      subtotalPrice = orderFood.qty * subtotalPurchasePrice
                    }
                    else {
                      subtotalPrice = formatPrice(
                        orderFood.qty * orderFood?.purchase_price
                      );
                    }
                    subtotal += Number(subtotalPrice);
                  }
                  else if (type == "wholesale") {
                    subtotalPrice = formatPrice(
                      orderFood.qty * (orderFood?.wholesale_price - discount)
                    );
                    subtotal += Number(subtotalPrice);
                  } else {
                    subtotalPrice = formatPrice(
                      orderFood.qty * (orderFood?.retails_price - discount)
                    );
                    subtotal += Number(subtotalPrice);
                  }
                  //vats = formatPrice(0.15 * subtotal);
                  //taxes = formatPrice(0.1 * subtotal);
                  const qty = `x${orderFood.qty}`;
                  return (
                    <div
                      key={inx}
                      className="flex items-center justify-between rounded-[16px] bg-[#fff] px-[0px] custom_shadow p-2 box-border mb-[15px]"
                    >

                      {/* new */}

                      {/* first col */}
                      <div className="flex gap-2 w-3/6 items-center">
                        {/* image */}
                        <div className="w-[50px] h-[50px]">
                          <img
                            className="w-full h-full rounded-md object-contain"
                            src={
                              orderFood?.image_path
                                ? orderFood.image_path
                                : shop_logo
                            }
                            alt={
                              orderFood?.name
                            }
                          />
                        </div>
                        {/* product name & discount */}
                        <div className="space-y-[2px]">
                          <h4 className="text-sm">
                            {orderFood.name?.length > 20 ? (
                              <>{orderFood.name.slice(0, 15) + "..."}</>
                            ) : (
                              orderFood.name
                            )}
                          </h4>
                          <div className="flex gap-1 items-center">
                            {/* discount info */}
                            {type !== 'purchase' &&
                              <p className="text-[#00B894] w-fit text-[7px] font-nunito font-bold px-2 pt-[4px] pb-[2px] bg-[#00B8941a] text-center rounded-[5px]">
                                {orderFood?.discount + ' ' +
                                  (orderFood?.discount_type === "Percentage" ||
                                    orderFood?.discount_type === "2"
                                    ? "%"
                                    : selectedFood?.currency_code ? selectedFood?.currency_code
                                      : invoiceSetting?.currency_info?.code ||
                                      "BDT")}{" "}
                                off
                              </p>
                            }


                            {/* warranty modal button */}
                            {(type === "booking" || type === "billing" || type === "wholesale") ?
                              <label htmlFor="my_modal_warranty" className="cursor-pointer" onClick={() => { setWarrantyModal(true), setSelectedItem(orderFood) }}>
                                <img src={warrantyIcon} alt="warrantyIcon" className="w-5" />
                              </label> :
                              <label htmlFor="my_modal_productVariation" className="cursor-pointer" onClick={() => {   if (orderFood.have_variant == 1) {
                                setProductVariation(true);
                                setSelectedItem(orderFood);
                              } }}>
                                <img src={ProductVariationIcon} alt="productVariation" className="w-5" />
                              </label>
                            }
                          </div>
                        </div>
                      </div>
                      {/* second col */}
                      <div className="w-2/6 ">
                        {(type == 'purchase') ?
                          <p className="text-[#000232] font-nunito font-semibold text-xs flex-grow p-2">
                            <input
                              type="text"
                              value={parseFloat(orderFood.have_variant == 1 ? subtotalPurchasePrice : subtotalPrice)}
                              className="w-[100px] mb-1 text-right text-[#102048] font-semibold placeholder:text-[#91919F] bg-transparent outline-none text-sm rounded-[5px] border border-[#C1CFEF] focus:outline-none p-[6px]"
                              onChange={(e) =>{
                                setSubtotalPurchasePrice(e.target.value);
                                handleSelectedFoodPrice(orderFood, e.target.value, inx)
                              }
                              }
                            />
                          </p> :
                          <p className="flex justify-center gap-x-1 text-[#00023280] font-nunito text-xs font-bold ">
                            {/* <span>{subtotalPrice}</span> */}
                            <input
                              type="text"
                              value={parseFloat(subtotalPrice)}
                              className="w-[100px] mb-1 text-right text-[#102048] font-semibold placeholder:text-[#91919F] bg-transparent outline-none text-sm rounded-[5px] border border-[#C1CFEF] focus:outline-none p-[6px]"
                              onChange={(e) =>
                                handleSelectedFoodPriceBilling(orderFood, e.target.value, inx)
                              }
                            />
                            <span className="text-[7px]">
                              {invoiceSetting?.currency_info?.code
                                ? invoiceSetting?.currency_info?.code
                                : "BDT"}
                            </span>
                          </p>
                        }

                        <div className="flex items-center gap-x-1 w-[75px] h-[20px]">

                          {type !== "purchase" && orderFood?.imeis?.length ?
                            <button className="quantity-decrement">
                              <FontAwesomeIcon icon={faAngleLeft} />
                            </button> :
                            <button
                              className="quantity-decrement"

                              onClick={() => {
                                handleSelectedFood(orderFood, "decrement");
                              }}
                            // onClick={ orderFood?.imeis?.length ? "" : () => {handleSelectedFood(orderFood, "decrement")}}
                            >
                              <FontAwesomeIcon icon={faAngleLeft} />
                            </button>
                          }
                          <p className="text-[#000232] font-nunito font-semibold text-xs flex-grow">
                            {orderFood?.imeis?.length ?
                              <input
                                type="text"
                                value={qty}
                                className="text-center bg-white pb-[3px] pl-[2px] pr-[0px] pt-[3px] w-[100%]"
                              /> :
                              <input
                                type="text"
                                value={qty}
                                className="text-center bg-white pb-[3px] pl-[2px] pr-[0px] pt-[3px] w-[100%]"
                                onChange={(e) =>
                                  handleSelectedFoodQty(orderFood, e)
                                }
                                onBlur={(e) => handleSelectedFoodQtyHoverMove(orderFood, e)}
                              // onBlur={(e) => handleSelectedFoodQtyHoverMove(orderFood, e)}
                              />
                            }
                          </p>
                          {type !== "purchase" && orderFood?.imeis?.length ?
                            <button
                              className="quantity-increment"
                            >
                              <FontAwesomeIcon icon={faAngleRight} />
                            </button>
                            :
                            <button
                              className="quantity-increment"
                              onClick={() => {
                                handleSelectedFood(orderFood, "increment");
                              }}
                            // onClick={ orderFood?.imeis?.length ? "" : () => {handleSelectedFood(orderFood, "increment")}}
                            >
                              <FontAwesomeIcon icon={faAngleRight} />
                            </button>
                          }
                        </div>
                      </div>
                      {/* third col */}
                      <p
                        className="w-[23px] bg-[#FF0303] rounded-[5px] p-1 h-6"
                        onClick={() => {
                          handleDelete(inx);
                        }}
                      >
                        <MdClose className="text-[#FFFFFF]"></MdClose>
                      </p>

                    </div>
                  );
                })}
            </div>
            {(type === "booking" || type === "billing" || type === "wholesale") && (
              <div className="mt-[50px] flex gap-2">
                <div className="w-full relative">
                  <select
                    name="discount_type"
                    onChange={handleChangeDiscountType}
                    className="select w-full text-[#102048] font-normal placeholder:text-[#91919F] bg-transparent outline-none pl-[15px]  text-sm rounded-[10px] border border-[#C1CFEF] focus:outline-none"
                  >
                    <option disabled=""> Select Discount Type</option>
                    {discountType.map((item, index) => (
                      <option key={index} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  type="text"
                  className={`w-full text-[#102048] font-normal placeholder:text-[#91919F] bg-transparent outline-none pl-[15px]  text-sm rounded-[10px] border border-[#C1CFEF] focus:outline-none`}
                  placeholder="Discount"
                  value={moreDiscount}
                  onChange={(e) => handleChangeDiscount(e.target.value)}
                  name={"discount"}
                />
              </div>
            )}
             <div className="flex justify-between items-start mt-10 ">
             <div className="relative border-[#C1CFEF] py-2.5 border w-full flex-1 rounded-xl">
                <DatePicker
                  selected={transactionDate}
                  onChange={(date) => setTransactionDate(date)}
                  dateFormat="dd/MM/yyyy"
                  className="w-full px-2 focus:outline-none"
                />
                <span className="bg-white absolute left-2 font-semibold px-1 text-xs top-0 text-[#102048] translate-y-[-50%]">
                  Transaction Date
                </span>
                {/* <span className={`${startDate && startDate.toLocaleDateString() === "DD / MM / YYYY" ? "text-[#91919F]" : "text-[#232324]"} absolute left-[6px] px-1  text-sm lg:text-base bg-white`}>
              {startDate && startDate.toLocaleDateString()}
            </span> */}
              </div>
             </div>
            <div className="flex justify-between items-start mt-10 border-b border-dashed border-[#7F8098]">
              <div>
                <h4 className="text-[#000232] font-nunito font-bold text-lg mb-[15px]">
                  Subtotal
                </h4>
                <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                  Vat ({(type === 'purchase' ? 0 : vat) + "%"})
                </p>
                <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                  Tax ({(type === 'purchase' ? 0 : tax) + "%"})
                </p>
                {(type === "booking" || type === "billing" || type === "wholesale") && (
                  <h4 className="text-[#000232] font-nunito font-bold text-lg pt-[10px] mb-[15px]">
                    Delivery Fee
                  </h4>
                )}


              </div>
              <div className="text-right">
                <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                  {formatPrice(subTotalNew)}{" "}
                  <span className="text-[13px]">
                    {" "}
                    {selectedFood?.currency_code ? selectedFood?.currency_code
                      : invoiceSetting?.currency_info?.code
                        ? invoiceSetting?.currency_info?.code
                        : "BDT"}
                  </span>
                </p>
                <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                  {/* {formatPrice(
                    vat && vat > 0 ? (vat / 100) * Number(subTotalNew) : 0
                  )}{" "} */}
                  {
                    type === 'purchase' ?
                      0
                      :
                      formatPrice(
                        vat && vat > 0 ? (vat / 100) * Number(subTotalNew) : 0
                      )
                  }

                  <span className="text-[13px]">
                    {" "}
                    {selectedFood?.currency_code ? selectedFood?.currency_code
                      : invoiceSetting?.currency_info?.code
                        ? invoiceSetting?.currency_info?.code
                        : "BDT"}
                  </span>
                </p>
                <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                  {/* {formatPrice(
                    tax && tax > 0 ? (tax / 100) * Number(subTotalNew) : 0
                  )}{" "} */}
                  {
                    type === 'purchase' ?
                      0
                      :
                      formatPrice(
                        tax && tax > 0 ? (tax / 100) * Number(subTotalNew) : 0
                      )
                  }
                  <span className="text-[13px]">
                    {" "}
                    {selectedFood?.currency_code ? selectedFood?.currency_code
                      : invoiceSetting?.currency_info?.code
                        ? invoiceSetting?.currency_info?.code
                        : "BDT"}
                  </span>
                </p>
                {(type === "booking" || type === "billing" || type === "wholesale") && (
                  <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                    {
                      (deliveryFormData?.deliveryName).toLowerCase() != 'hand-to-hand' ? <input
                        type="text"
                        // disabled={ (deliveryFormData?.deliveryName).toLowerCase()=='hand-to-hand' ? true : false }
                        className={`w-[80px] text-right text-[#102048] font-semibold placeholder:text-[#91919F] bg-transparent outline-none text-sm rounded-[5px] border border-[#C1CFEF] focus:outline-none p-2`}
                        placeholder="0.00"
                        value={
                          deliveryAmount
                        }
                        style={inputStyle}
                        onChange={(e) => handleChangeDeliveryAmount(e.target.value)}
                        name={"delivery_fee"}
                      /> :
                        <span>{deliveryAmount}</span>
                    }
                    <span className="text-[13px]">
                      {" "}
                      {selectedFood?.currency_code ? selectedFood?.currency_code
                        : invoiceSetting?.currency_info?.code
                          ? invoiceSetting?.currency_info?.code
                          : "BDT"}
                    </span>
                  </p>)}

              </div>
            </div>

            <div className="flex justify-between items-center border-b border-dashed border-[#7F8098]">
              <div>
                <h4 className="text-[#000232] font-nunito font-bold text-lg mb-[15px]">
                  Grand Total
                </h4>
                {(type === "booking" || type === "billing" || type == 'purchase' || type == 'wholesale') && (
                  <h4 className="text-[#000232] font-nunito font-bold text-lg mb-[15px]">
                    Paid Amount
                  </h4>
                )}
              </div>
              <div>
                <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px] text-right">
                  {grandTotalAfterDiscount}{" "}
                  <span className="text-[13px]">
                    {selectedFood?.currency_code ? selectedFood?.currency_code : invoiceSetting?.currency_info?.code
                      ? invoiceSetting?.currency_info?.code
                      : "BDT"}
                  </span>
                </p>

                {(type == 'wholesale' || type === "booking" || type === "billing" || type === "purchase") && (
                  <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px] text-right">

                    <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                      {Number.parseFloat(paidAmount).toFixed(2)}{" "}
                      <span className="text-[13px]">
                        {selectedFood?.currency_code ? selectedFood?.currency_code
                          : invoiceSetting?.currency_info?.code
                            ? invoiceSetting?.currency_info?.code
                            : "BDT"}
                      </span>
                    </p>

                  </p>
                )}

                {(type == 'wholesale1') && (
                  <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px] text-right">
                    <input
                      type="text"
                      className={`w-[80px] text-right text-[#102048] font-semibold placeholder:text-[#91919F] bg-transparent outline-none text-sm rounded-[5px] border border-[#C1CFEF] focus:outline-none p-2`}
                      placeholder="0.00"
                      value={
                        paidAmount
                          ? paidAmount
                          :
                          Number(grandTotalAfterDiscount) - due
                      }
                      style={inputStyle}
                      onChange={(e) => handleChangePaidAmount(e.target.value)}
                      name={"paid_amount"}
                    />
                    <span className="text-[13px]">
                      {selectedFood?.currency_code ? selectedFood?.currency_code
                        : invoiceSetting?.currency_info?.code
                          ? invoiceSetting?.currency_info?.code
                          : "BDT"}
                    </span>
                  </p>
                )}

              </div>
            </div>

            {(type === "booking" || type === "billing" || type === "wholesale") && (
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="text-[#000232] font-nunito font-bold text-lg mb-[15px]">
                    {" "}
                    Due Amount
                  </h4>
                </div>
                <div>
                  <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                    {Number.parseFloat(due).toFixed(2)}{" "}
                    <span className="text-[13px]">
                      {invoiceSetting?.currency_info?.code
                        ? invoiceSetting?.currency_info?.code
                        : "BDT"}
                    </span>
                  </p>
                </div>
              </div>
            )}
            {(type == 'purchase') && (
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="text-[#000232] font-nunito font-bold text-lg mb-[15px]">
                    {" "}
                    Due Amount
                  </h4>
                </div>
                <div>
                  <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                    {Number.parseFloat(due).toFixed(2)}{" "}
                    <span className="text-[13px]">
                      {selectedFood?.currency_code ? selectedFood?.currency_code
                        : invoiceSetting?.currency_info?.code
                          ? invoiceSetting?.currency_info?.code
                          : "BDT"}
                    </span>
                  </p>
                </div>
              </div>
            )}




            <div className="">


              {(type === "billing" || type === "booking" || type === "wholesale") && (
                <div className='flex items-center justify-center py-5 gap-3 px-3' onClick={() => setMethodIndex(0)}>
                  <ItemSelectBox2
                    name="delivery_id"
                    options={deliveryList}
                    value={deliveryFormData.deliveryId}
                    onChange={handleChangeSelect.bind(this, 'delivery_id')}
                    label={"Delivery Method"}
                    placeholder={deliveryFormData.deliveryName}
                    style={{ maxHeight: '300px', overflowY: 'scroll' }}
                  />
                </div>)}


              {(type === "booking" || type === "billing" || type == 'purchase' || type == 'wholesale') && (
                <div className="flex justify-center items-center">
                  <div className="grid grid-cols-3 gap-y-5 w-full">
                    {
                      paymentList.map((items, index) => (
                        <label
                          htmlFor="my_modal_payment"
                          onClick={() => handleClicks(items)}
                          className={`${money === items?.type_name && orderList.length > 0
                            ? " bg-[#29B170] text-[#fff]"
                            : "opacity-50 bg-[#2e509b1a] text-blue-700"
                            } cursor-pointer w-[80%] h-[109px] flex justify-center mx-auto items-center rounded-[13px] break-words overflow-hidden`}
                        >
                          <div className={` flex flex-col justify-center w-full items-center gap-y-2 p-2`}>
                            <h2 className={`font-bold text-3xl`}>{items.icon_letter}</h2>
                            <p className="text-sm  text-center font-nunito font-bold w-[90%]">
                              {items.type_name == "cash" ? "Cash" : items.type_name}
                            </p>
                          </div>
                        </label>
                      ))
                    }

                  </div>
                </div>)}
              {warningMessage && (
                <div className="warning-message">
                  something wrong!
                </div>
              )}
              {flashMessage && (
                <div className={`font-bold text-2xl text-center font-nunito mb-3 ${getFlashMessageStyle(flashMessage.type)}`}>
                  {flashMessage.text}
                </div>
              )}




              {warrantyModal ? (
                <Modal
                  state={state}
                  isOpen={warrantyModal}
                  setOpen={setWarrantyModal}
                  filteredProducts={filteredProducts}
                  setWarningMessage={setWarningMessage}
                  selectedProductWarrantyList={selectedProductWarrantyList}
                  setSelectedProductWarrantyList={setSelectedProductWarrantyList}
                  selectedItem={selectedItem}
                  setSelectedItem={setSelectedItem}
                  orderList={orderList}
                  title="Warranty Info"
                  formId="my_modal_warranty"
                  loadingCallback={loadingCallback}
                  navigate={navigate}
                  type="warranty"
                />
              ) : null}

              {productVariation && selectedItem.qty >= 1 ? (
                <Modal
                  state={state}
                  isOpen={productVariation}
                  setOpen={setProductVariation}
                  // variationData={variationData}
                  // seteVariationData={seteVariationData}
                  selectedItem={selectedItem}
                  setSelectedItem={setSelectedItem}
                  orderList={orderList}
                  setOrderList={setOrderList}
                  title={selectedItem.name}
                  formId="my_modal_productVariation"
                  loadingCallback={loadingCallback}
                  navigate={navigate}
                  type="productVariation"
                />
              ) : null}


              {showPaymentModal ? (
                <Modal
                  isOpen={showPaymentModal}
                  setOpen={setShowPaymentModal}
                  getData={paymentData}
                  listData={paymentList}
                  formData={formData}
                  setFormData={setFormData}
                  paymentAccountList={paymentAccountList}
                  setData={setPaymentData}
                  filteredAccountList={filteredAccountList}
                  setPaidAmount={setPaidAmount}
                  setFilteredAccountList={setFilteredAccountList}
                  setSelectedAccountList={setSelectedPaymentAccountList}
                  setWarningMessage={setWarningMessage}
                  grandTotalAfterDiscount={grandTotalAfterDiscount}
                  title="Payment Info"
                  formId="my_modal_payment"
                  loadingCallback={loadingCallback}
                  navigate={navigate}
                  type="payment"
                />
              ) : null}

              {/* Modal Wholesaler  */}
              {showModalWholeSaler ? (
                <Modal
                  isOpen={showModalWholeSaler}
                  setOpen={setShowModalWholeSaler}
                  setData={setWholeSaler}
                  setWarningMessage={setWarningMessage}
                  title="Wholesaler Info"
                  formId="my_modal_wholesaler"
                  loadingCallback={loadingCallback}
                  navigate={navigate}
                  type="wholesaler"
                  filteredWholeSaler={filteredWholeSaler}
                  setFilteredWholeSaler={updateFilteredWholeSaler}

                />
              ) : null}
              {/* Modal One  */}
              {showModal ? (
                <Modal
                  notify={notify}
                  isOpen={showModal}
                  setOpen={setShowModal}
                  setData={setCustomer}
                  setWarningMessage={setWarningMessage}
                  title="Customer Info"
                  formId="my_modal_2"
                  loadingCallback={loadingCallback}
                  navigate={navigate}
                  type="customer"
                  filteredCustomers={filteredCustomers}
                  setFilteredCustomers={updateFilteredCustomer}
                />
              ) : null}
              {/* Modal Two  */}
              {showModalSeller ? (
                <Modal
                  isOpen={showModalSeller}
                  setOpen={setShowModalSeller}
                  setData={setSeller}
                  setWarningMessage={setWarningMessage}
                  title="Seller Info"
                  formId="my_modal_seller"
                  loadingCallback={loadingCallback}
                  navigate={navigate}
                  type="seller"
                  filteredSeller={filteredSeller}
                  setFilteredSeller={setFilteredSeller}
                />
              ) : null}
              {showModalVendor ? (
                <Modal
                  isOpen={showModalVendor}
                  setOpen={setShowModalVendor}
                  setData={setVendor}
                  setWarningMessage={setWarningMessage}
                  title="Vendor Info"
                  formId="my_modal_vendor"
                  loadingCallback={loadingCallback}
                  navigate={navigate}
                  type="vendor"
                />
              ) : null}
              {showQuickProductAddForm ? (
                <Modal
                  isOpen={showQuickProductAddForm}
                  setOpen={setShowQuickProductAddForm}
                  setData={setVendor}
                  setWarningMessage={setWarningMessage}
                  title="Quick Entry"
                  formId="my_modal_product"
                  loadingCallback={loadingCallback}
                  navigate={navigate}
                  type="product"
                  saleType={type}
                  updateBrandList={updateBrandList}
                  getTopSaleProductlist={getTopSaleProductlist}
                />
              ) : null}

              {(type === "wholesale") &&
                orderList &&
                orderList.length > 0 &&
                money != "" ? (
                <label
                  htmlFor="my_modal_wholesaler"
                  onClick={handleOpenWholesaler}
                  className={`mt-[22px] border-[#034AFF] border-[1px]  ${wholeSaler ? "bg-[#034AFF] text-white" : "bg-white text-[#034AFF]"} p-[6px] w-full font-nunito font-semibold text-lg text-center cursor-pointer rounded-[5px] capitalize`}
                >
                  Add Wholesaler
                </label>
              ) : null}
              {(type === "booking" || type === "billing") &&
                orderList &&
                orderList.length > 0 &&
                money != "" ? (
                <label
                  htmlFor="my_modal_2"
                  onClick={handleOpen}
                  className={`mt-[22px] border-[#034AFF] border-[1px]  ${customer ? "bg-[#034AFF] text-white" : "bg-white text-[#034AFF]"} p-[6px] w-full font-nunito font-semibold text-lg text-center cursor-pointer rounded-[5px] capitalize`}
                >
                  Add Customer
                </label>
              ) : null}
              {showSeller &&
                (type === "booking" || type === "billing") &&
                orderList &&
                orderList.length > 0 &&
                money != "" ? (
                <label
                  htmlFor="my_modal_seller"
                  onClick={handleOpenSeller}
                  className={`mt-[22px] border-[#034AFF] border-[1px]  ${seller ? "bg-[#034AFF] text-white" : "bg-white text-[#034AFF]"} p-[6px] w-full font-nunito font-semibold text-lg text-center cursor-pointer rounded-[5px] capitalize`}
                >
                  Add Seller
                </label>
              ) : null}
              {type === "purchase" &&
                orderList &&
                orderList.length > 0 &&
                money != "" ? (
                <label
                  htmlFor="my_modal_vendor"
                  onClick={handleOpenVendor}
                  className={`mt-[22px] border-[#034AFF] border-[1px] ${vendor ? "bg-[#034AFF] text-white" : "bg-white text-[#034AFF]"} p-[6px] w-full font-nunito font-semibold text-lg text-center cursor-pointer rounded-[5px] capitalize`}
                >
                  Add Vendor
                </label>
              ) : null}
              {(type === "billing" ||
                vendor ||
                customer ||
                (type === "booking" && (vendor || customer))
                ||
                (type === "wholesale" && wholeSaler)
              ) &&
                orderList &&
                orderList.length > 0 &&
                money !== "" ? (
                <FormPayment
                  formId="PaymentForm"
                  status={status}
                  deliveryAccountList={deliveryAccountList}
                  setStatus={setStatus}
                  subtotal={subTotalNew}
                  deliveryFormData={deliveryFormData}
                  setDeliveryFormData={setDeliveryFormData}
                  invoice={invoice}
                  vats={formatPrice(
                    vat && vat > 0 ? (vat / 100) * Number(subTotalNew) : 0
                  )}
                  type={type}
                  taxes={formatPrice(
                    tax && tax > 0 ? (tax / 100) * Number(subTotalNew) : 0
                  )}
                  customer={customer}
                  seller={seller}
                  wholeSaler={wholeSaler}
                  vendor={vendor}
                  grandTotal={grandTotalAfterDiscount}
                  currentUser={currentUser ? currentUser : null}
                  product={orderList ? orderList : null}
                  discount={totalMoreDiscount}
                  onOrderSubmit={handleSubmitOrder}
                  setInvoice={setInvoice}
                  setWarningMessage={setWarningMessage}
                  selectedValue={selectedValue}
                  handleSelectChange={handleSelectChange}
                  setIsSave={setSaveNoRedirect}
                />
              ) : null}
            </div>
          </div>


          <div className="absolute top-0 right-0 pr-[18px] pt-[18px] pb-[12px]">
            <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
              {grandTotalAfterDiscount}{" "}
              <span className="text-[13px]">
                {invoiceSetting?.currency_info?.code
                  ? invoiceSetting?.currency_info?.code
                  : "BDT"}
              </span>
            </p>
          </div>
        </div>
    </>
  )
}
