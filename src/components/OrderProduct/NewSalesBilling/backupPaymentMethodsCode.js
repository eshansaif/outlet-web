<div className="">
                  {(type === "billing" ||
                    type === "booking" ||
                    type === "wholesale") && (
                    <div
                      className="flex items-center justify-center py-5 gap-3 px-3"
                      onClick={() => setMethodIndex(0)}
                    >
                      <ItemSelectBox2
                        name="delivery_id"
                        options={deliveryList}
                        value={deliveryFormData.deliveryId}
                        onChange={handleChangeSelect.bind(this, "delivery_id")}
                        label={"Delivery Method"}
                        placeholder={deliveryFormData.deliveryName}
                        style={{ maxHeight: "300px", overflowY: "scroll" }}
                      />
                    </div>
                  )}

                  {(type === "booking" ||
                    type === "billing" ||
                    type == "purchase" ||
                    type == "wholesale") && (
                    <div className="flex justify-center items-center">
                      <div className="grid grid-cols-3 gap-y-5 w-full">
                        {paymentList.map((items, index) => (
                          <label
                            key={index}
                            htmlFor="my_modal_payment"
                            onClick={() => handleClicks(items)}
                            className={`${
                              money === items?.type_name && orderList.length > 0
                                ? " bg-[#29B170] text-[#fff]"
                                : "opacity-50 bg-[#2e509b1a] text-blue-700"
                            } cursor-pointer w-[80%] h-[109px] flex justify-center mx-auto items-center rounded-[13px] break-words overflow-hidden`}
                          >
                            <div
                              className={` flex flex-col justify-center w-full items-center gap-y-2 p-2`}
                            >
                              <h2 className={`font-bold text-3xl`}>
                                {items.icon_letter}
                              </h2>
                              <p className="text-sm  text-center font-nunito font-bold w-[90%]">
                                {items.type_name == "cash"
                                  ? "Cash"
                                  : items.type_name}
                              </p>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}
                  {warningMessage && (
                    <div className="warning-message">something wrong!</div>
                  )}
                  {flashMessage && (
                    <div
                      className={`font-bold text-2xl text-center font-nunito mb-3 ${getFlashMessageStyle(
                        flashMessage.type
                      )}`}
                    >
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
                      setSelectedProductWarrantyList={
                        setSelectedProductWarrantyList
                      }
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

                  {type === "wholesale" &&
                  orderList &&
                  orderList.length > 0 &&
                  money != "" ? (
                    <label
                      htmlFor="my_modal_wholesaler"
                      onClick={handleOpenWholesaler}
                      className={`mt-[22px] border-[#034AFF] border-[1px]  ${
                        wholeSaler
                          ? "bg-[#034AFF] text-white"
                          : "bg-white text-[#034AFF]"
                      } p-[6px] w-full font-nunito font-semibold text-lg text-center cursor-pointer rounded-[5px] capitalize`}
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
                      className={`mt-[22px] border-[#034AFF] border-[1px]  ${
                        customer
                          ? "bg-[#034AFF] text-white"
                          : "bg-white text-[#034AFF]"
                      } p-[6px] w-full font-nunito font-semibold text-lg text-center cursor-pointer rounded-[5px] capitalize`}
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
                      className={`mt-[22px] border-[#034AFF] border-[1px]  ${
                        seller
                          ? "bg-[#034AFF] text-white"
                          : "bg-white text-[#034AFF]"
                      } p-[6px] w-full font-nunito font-semibold text-lg text-center cursor-pointer rounded-[5px] capitalize`}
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
                      className={`mt-[22px] border-[#034AFF] border-[1px] ${
                        vendor
                          ? "bg-[#034AFF] text-white"
                          : "bg-white text-[#034AFF]"
                      } p-[6px] w-full font-nunito font-semibold text-lg text-center cursor-pointer rounded-[5px] capitalize`}
                    >
                      Add Vendor
                    </label>
                  ) : null}
                  {(type === "billing" ||
                    vendor ||
                    customer ||
                    (type === "booking" && (vendor || customer)) ||
                    (type === "wholesale" && wholeSaler)) &&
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