{/* <div className="flex justify-between items-start mt-10 border-b border-dashed border-[#7F8098]">
                  <div>
                    <h4 className="text-[#000232] font-nunito font-bold text-lg mb-[15px]">
                      Subtotal
                    </h4>
                    <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                      Vat ({(type === "purchase" ? 0 : vat) + "%"})
                    </p>
                    <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                      Tax ({(type === "purchase" ? 0 : tax) + "%"})
                    </p>
                    {(type === "booking" ||
                      type === "billing" ||
                      type === "wholesale") && (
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
                        {selectedFood?.currency_code
                          ? selectedFood?.currency_code
                          : invoiceSetting?.currency_info?.code
                          ? invoiceSetting?.currency_info?.code
                          : "BDT"}
                      </span>
                    </p>
                    <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                      {type === "purchase"
                        ? 0
                        : formatPrice(
                            vat && vat > 0
                              ? (vat / 100) * Number(subTotalNew)
                              : 0
                          )}

                      <span className="text-[13px]">
                        {" "}
                        {selectedFood?.currency_code
                          ? selectedFood?.currency_code
                          : invoiceSetting?.currency_info?.code
                          ? invoiceSetting?.currency_info?.code
                          : "BDT"}
                      </span>
                    </p>
                    <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                      {type === "purchase"
                        ? 0
                        : formatPrice(
                            tax && tax > 0
                              ? (tax / 100) * Number(subTotalNew)
                              : 0
                          )}
                      <span className="text-[13px]">
                        {" "}
                        {selectedFood?.currency_code
                          ? selectedFood?.currency_code
                          : invoiceSetting?.currency_info?.code
                          ? invoiceSetting?.currency_info?.code
                          : "BDT"}
                      </span>
                    </p>
                    {(type === "booking" ||
                      type === "billing" ||
                      type === "wholesale") && (
                      <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                        {(deliveryFormData?.deliveryName).toLowerCase() !=
                        "hand-to-hand" ? (
                          <input
                            type="text"
                            // disabled={ (deliveryFormData?.deliveryName).toLowerCase()=='hand-to-hand' ? true : false }
                            className={`w-[80px] text-right text-[#102048] font-semibold placeholder:text-[#91919F] bg-transparent outline-none text-sm rounded-[5px] border border-[#C1CFEF] focus:outline-none p-2`}
                            placeholder="0.00"
                            value={deliveryAmount}
                            style={inputStyle}
                            onChange={(e) =>
                              handleChangeDeliveryAmount(e.target.value)
                            }
                            name={"delivery_fee"}
                          />
                        ) : (
                          <span>{deliveryAmount}</span>
                        )}
                        <span className="text-[13px]">
                          {" "}
                          {selectedFood?.currency_code
                            ? selectedFood?.currency_code
                            : invoiceSetting?.currency_info?.code
                            ? invoiceSetting?.currency_info?.code
                            : "BDT"}
                        </span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex justify-between items-center border-b border-dashed border-[#7F8098]">
                  <div>
                    <h4 className="text-[#000232] font-nunito font-bold text-lg mb-[15px]">
                      Grand Total
                    </h4>
                    {(type === "booking" ||
                      type === "billing" ||
                      type == "purchase" ||
                      type == "wholesale") && (
                      <h4 className="text-[#000232] font-nunito font-bold text-lg mb-[15px]">
                        Paid Amount
                      </h4>
                    )}
                  </div>
                  <div>
                    <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px] text-right">
                      {grandTotalAfterDiscount}{" "}
                      <span className="text-[13px]">
                        {selectedFood?.currency_code
                          ? selectedFood?.currency_code
                          : invoiceSetting?.currency_info?.code
                          ? invoiceSetting?.currency_info?.code
                          : "BDT"}
                      </span>
                    </p>

                    {(type == "wholesale" ||
                      type === "booking" ||
                      type === "billing" ||
                      type === "purchase") && (
                      <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px] text-right">
                        <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px]">
                          {Number.parseFloat(paidAmount).toFixed(2)}{" "}
                          <span className="text-[13px]">
                            {selectedFood?.currency_code
                              ? selectedFood?.currency_code
                              : invoiceSetting?.currency_info?.code
                              ? invoiceSetting?.currency_info?.code
                              : "BDT"}
                          </span>
                        </p>
                      </p>
                    )}

                    {type == "wholesale1" && (
                      <p className="text-[#7F8098] font-nunito font-bold text-lg mb-[15px] text-right">
                        <input
                          type="text"
                          className={`w-[80px] text-right text-[#102048] font-semibold placeholder:text-[#91919F] bg-transparent outline-none text-sm rounded-[5px] border border-[#C1CFEF] focus:outline-none p-2`}
                          placeholder="0.00"
                          value={
                            paidAmount
                              ? paidAmount
                              : Number(grandTotalAfterDiscount) - due
                          }
                          style={inputStyle}
                          onChange={(e) =>
                            handleChangePaidAmount(e.target.value)
                          }
                          name={"paid_amount"}
                        />
                        <span className="text-[13px]">
                          {selectedFood?.currency_code
                            ? selectedFood?.currency_code
                            : invoiceSetting?.currency_info?.code
                            ? invoiceSetting?.currency_info?.code
                            : "BDT"}
                        </span>
                      </p>
                    )}
                  </div>
                </div>

                {(type === "booking" ||
                  type === "billing" ||
                  type === "wholesale") && (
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
                {type == "purchase" && (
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
                          {selectedFood?.currency_code
                            ? selectedFood?.currency_code
                            : invoiceSetting?.currency_info?.code
                            ? invoiceSetting?.currency_info?.code
                            : "BDT"}
                        </span>
                      </p>
                    </div>
                  </div>
                )} */}