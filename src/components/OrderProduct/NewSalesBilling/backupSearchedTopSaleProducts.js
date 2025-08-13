<div className="foodList p-2.5 cursor-pointer">
              {!loader  &&
                <div className={`flex flex-col sm:flex-row gap-[2%] ${selectedFood?.have_variant == 1 ? '' : 'lg:flex-col'}`}>
                  {(selectedFood?.have_variant == null || selectedFood?.have_variant == 0) && <div className="flex w-[100%] align-top bg-transparent bg-base-100 mb-3 gap-2 p-2 border-b">
                    <div className="flex-2">
                      <div className="flex flex-col items-center">
                        <h2 className="text-[#000] font-nunito text-sm px-1 font-bold mb-[2px]">
                          No.
                        </h2>
                      </div>

                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col items-center">
                        <h2 className="text-[#000] font-nunito text-sm px-1 font-bold mb-[2px]">Item Name</h2>
                      </div>

                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col items-center">
                        <h2 className="text-[#000] font-nunito text-sm px-1 font-bold mb-[2px]">Stock</h2>
                      </div>

                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col items-center">
                        <h2 className="text-[#000] font-nunito text-sm px-1 font-bold mb-[2px]">Qty</h2>
                      </div>

                    </div>

                    <div className="flex-1">
                      <div className="flex flex-col items-center">
                        <h2 className="text-[#000] font-nunito text-sm px-1 font-bold mb-[2px]">Price</h2>
                      </div>

                    </div>

                    <div className="flex-1">
                      <div className="flex flex-col items-center">
                        <h2 className="text-[#000] font-nunito text-sm px-1 font-bold mb-[2px]">Discount</h2>
                      </div>

                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col items-center">
                        <h2 className="text-[#000] font-nunito text-sm px-1 font-bold mb-[2px]">Tax</h2>
                      </div>

                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col items-center">
                        <h2 className="text-[#000] font-nunito text-sm px-1 font-bold mb-[2px]">Subtotal</h2>
                      </div>

                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col items-center">
                        <h2 className="text-[#000] font-nunito text-sm px-1 font-bold mb-[2px]">Action</h2>
                      </div>

                    </div>

                    </div>}

                  <div className={`w-[100%] sm:w-[47%] ${selectedFood?.have_variant == 1 ? 'md:w-[47%]' : 'md:w-[100%]'} h-[761px] overflow-y-auto custom-scrollbar`}>
                    <div className="w-[96%] ml-[3px] mt-[3px]">
                      {modifiedFilteredProducts.map((item, index) => {
                        let discount = 0;
                        if (
                          (item?.discount_type == "Percentage" ||
                            item?.discount_type == "2") &&
                          item?.discount
                        ) {
                          discount =
                            type === "purchase"
                              ? formatPrice(0)
                              : (type === "wholesale"
                                ? formatPrice(0)
                                : formatPrice(item.retails_price * (item.discount / 100)));
                        } else {
                          discount =
                            type === "purchase"
                              ? formatPrice(0)
                              : (type === "wholesale"
                                ? formatPrice(0)
                                : formatPrice(item.discount));
                        }
                        return (
                          item?.imeis?.length ?
                            <div

                              onClick={item?.imeis?.length ? () => {
                                handleSelectedImeis(item)
                              } : () => {
                                handleSelectedFood(item)
                              }}

                              className={`${selectedFood ? "w-[100%]" : "w-[100%]"
                                } flex align-top bg-transparent bg-base-100 mb-6 gap-2 rounded-[18px] p-2 shadow-none single-product-item border-2
                            ${

                                (item?.imeis?.length ? (Number.parseInt(item?.current_stock ? item?.current_stock : 0)) <= 0 :
                                  (Number.parseInt(item?.stock_unit_no ? item?.stock_unit_no : 0)) <= 0)
                                  ? "border-[#ca1830]"
                                  // : item?.current_stock <= 5
                                  :
                                  (item?.imeis?.length ? (Number.parseInt(item?.current_stock ? item?.current_stock : 0)) <= 5 :
                                     (Number.parseInt(item?.stock_unit_no ? item?.stock_unit_no : 0)) <= 5)
                                    // ( Number.parseInt(item?.stock_unit_no ? item?.stock_unit_no : 0))  <= 5
                                    ? "border-[#FBBC05]"
                                    : "border-[#18CA29]"
                                }`}
                              key={index}
                            >
                              {/* <div className="w-[90px] min-w-[90px] max-h[70px]"> */}
                              <div className="w-14 h-14">
                                <img
                                  // className="w-[90px] min-h-[70px] max-h-[70px] rounded-[16px] object-cover"
                                  className="h-full w-full rounded-lg object-contain"
                                  src={
                                    item?.image_path ? item.image_path : shop_logo
                                  }
                                  alt="Movie"
                                />
                              </div>

                              <div className="flex-1">
                                <div>
                                  <h2 className="text-[#000] font-nunito text-sm px-1 font-bold mb-[2px]">
                                    {/* {eclipse(item.name, 10)} */}
                                    {item.name}
                                  </h2>


                                  {item?.category?.name && (
                                    <p className="text-sm mb-[2px]">
                                      {item?.category?.name}
                                    </p>
                                  )}
                                </div>
                                {item?.have_variant == 0 && (
                                  <div className="flex flex-wrap gap-1 text-[#000] font-nunito text-xs font-bold">
                                    <div className="whitespace-nowrap">
                                      {`${formatPrice(
                                        type === "purchase"
                                          ? item.purchase_price
                                          : (type === "wholesale"
                                            ? item.wholesale_price
                                            : item.retails_price - discount)
                                      )} `}
                                      <span className="text-xs">
                                        {invoiceSetting?.currency_info?.code
                                          ? invoiceSetting.currency_info.code
                                          : "BDT"}
                                      </span>
                                    </div>
                                    {discount != 0 &&
                                      (type === "booking" || type === "billing") && (
                                        <div className="flex gap-1 items-end pb-1 text-red-500 line-through text-xs whitespace-nowrap">
                                          {type === "wholesale" ? formatPrice(item.wholesale_price) : formatPrice(item.retails_price)}
                                          <span className="text-xs">
                                            {invoiceSetting?.currency_info?.code
                                              ? invoiceSetting.currency_info.code
                                              : "BDT"}
                                          </span>
                                        </div>
                                      )}
                                  </div>
                                )}
                              </div>
                            </div>
                            :
                            <div
                              // onClick={() => {
                              //   handleSelectedFood(item);
                              // }}
                              onClick={() =>{
                                console.log({item})
                                handleSelectedFood(item)
                              }}

                              className={`${selectedFood ? "w-[100%]" : "w-[100%]"
                                } flex align-top bg-transparent bg-base-100 mb-3 gap-2 pb-2 pt-2 pl-3 shadow-none single-product-item border-l-2 border-b-2
                            ${
                                // item?.current_stock === 0
                                ( /* ? (Number.parseInt(item?.stock_unit_no ? item?.stock_unit_no : 0)) <= 0 : */
                                  (Number.parseInt(item?.current_stock ? item?.current_stock : 0)) <= 0)
                                  // ( Number.parseInt(item?.current_stock ? item?.current_stock : 0))  === 0
                                  ? "border-l-[#ca1830]"
                                  // : item?.current_stock <= 5
                                  :
                                  ( /* ? (Number.parseInt(item?.stock_unit_no ? item?.stock_unit_no : 0)) <= 5 : */
                                    (Number.parseInt(item?.current_stock ? item?.current_stock : 0)) <= 5)
                                    // ( Number.parseInt(item?.current_stock ? item?.current_stock : 0))  <= 5
                                    ? "border-l-[#FBBC05]"
                                    : "border-l-[#18CA29]"
                                }`}
                              key={index}
                            >

                              {/* <div className="w-[90px] min-w-[90px] max-h[70px]"> */}
                              {(item?.have_variant == null || item?.have_variant == 0) && <div className="flex-2 mr-3">
                                <div className="flex flex-col items-center">
                                  {/* <h2 className="text-[#000] font-nunito text-sm px-1 font-bold mb-[2px]">
                                    No.
                                  </h2> */}

                                  {index && (
                                    <p className="text-sm mb-[2px]">
                                      {index}
                                    </p>
                                  )}
                                </div>
                                </div> }
                              {(item?.have_variant != null && item?.have_variant != 0) && <div className="w-14 h-14">
                                <img
                                  // className="w-[90px] min-h-[70px] max-h-[70px] rounded-[16px] object-cover"
                                  className="h-full w-full rounded-lg object-contain"
                                  src={
                                    item?.image_path ? item.image_path : shop_logo
                                  }
                                  alt="Movie"
                                />
                              </div>}

                              <div className="flex-1">
                                <div className="flex flex-col items-center justify-center">
                                  <h2 className="text-[#000] font-nunito text-xs font-bold mb-[2px]">
                                    {/* {eclipse(item.name, 10)} */}
                                    {item.name}
                                  </h2>


                                </div>

                                {(item?.have_variant != null && item?.have_variant != 0) && <div className="flex flex-wrap gap-1 text-[#000] font-nunito text-xs font-bold">
                                  <div className="whitespace-nowrap">
                                    {`${formatPrice(
                                      type === "purchase"
                                        ? item.purchase_price
                                        : (type === "wholesale"
                                          ? item.wholesale_price
                                          : item.retails_price - discount)
                                    )} `}
                                    <span className="text-xs">
                                      {invoiceSetting?.currency_info?.code
                                        ? invoiceSetting.currency_info.code
                                        : "BDT"}
                                    </span>
                                  </div>
                                  {discount != 0 &&
                                    (type === "booking" || type === "billing") && (
                                      <div className="flex gap-1 items-end pb-1 text-red-500 line-through text-xs whitespace-nowrap">
                                        {type === "wholesale" ? formatPrice(item.wholesale_price) : formatPrice(item.retails_price)}
                                        <span className="text-xs">
                                          {invoiceSetting?.currency_info?.code
                                            ? invoiceSetting.currency_info.code
                                            : "BDT"}
                                        </span>
                                      </div>
                                    )}
                                </div>}
                              </div>
                              { (item?.have_variant == null || item?.have_variant == 0) &&  <div className="flex-1">
                                  <div className="flex flex-col items-center ">
                                    {/* <h2 className="text-[#000] font-nunito text-sm font-bold mb-[2px]">
                                      Stock
                                    </h2> */}

                                  {item?.category?.name && (
                                    <p className="text-sm mb-[2px]">
                                      {item?.current_stock}
                                    </p>
                                  )}
                                  </div>
                              </div>}

                              { (item?.have_variant == null || item?.have_variant == 0) && <div className="flex-1">
                                  <div className="flex flex-col items-center ">
                                    {/* <h2 className="text-[#000] font-nunito text-sm font-bold mb-[2px]">
                                      Purchase Price
                                    </h2> */}

                                  {item?.purchase_price && (
                                    <p className="text-sm mb-[2px]">
                                      {item?.purchase_price} {invoiceSetting?.currency_info?.code
                                            ? invoiceSetting.currency_info.code
                                            : "BDT"}
                                    </p>

                                  )}
                                  </div>
                              </div>}
                              { (item?.have_variant == null || item?.have_variant == 0) && <div className="flex-1">
                                <div className="flex flex-col items-center ">
                                    {/* <h2 className="text-[#000] font-nunito text-sm font-bold mb-[2px]">
                                      Price
                                    </h2> */}
                                <div className="flex flex-wrap gap-1 text-[#000] font-nunito text-xs">

                                   <div className="whitespace-nowrap">
                                    {`${formatPrice(
                                      type === "purchase"
                                        ? item.purchase_price
                                        : (type === "wholesale"
                                          ? item.wholesale_price
                                          : item.retails_price - discount)
                                    )} `}
                                    <span className="text-xs">
                                      {invoiceSetting?.currency_info?.code
                                        ? invoiceSetting.currency_info.code
                                        : "BDT"}
                                    </span>
                                  </div>
                                  {discount != 0 &&
                                    (type === "booking" || type === "billing") && (
                                      <div className="flex gap-1 items-end pb-1 text-red-500 line-through text-xs whitespace-nowrap">
                                        {type === "wholesale" ? formatPrice(item.wholesale_price) : formatPrice(item.retails_price)}
                                        <span className="text-xs">
                                          {invoiceSetting?.currency_info?.code
                                            ? invoiceSetting.currency_info.code
                                            : "BDT"}
                                        </span>
                                      </div>
                                    )}
                                </div>
                                </div>
                                </div>

                              }
                            </div>
                        );
                      })}
                    </div>
                  </div>
                 {selectedFood?.have_variant == 1 && <div className="w-[100%] mt-[35px] sm:mt-0 sm:w-[53%] md:w-[53%]">
                    {selectedFood
                      ? (() => {
                        let discount = 0;


                        if (
                          (selectedFood?.discount_type == "Percentage" ||
                            selectedFood?.discount_type == "2") &&
                          selectedFood?.discount
                        ) {
                          discount =
                            type === "purchase"
                              ? formatPrice(0)
                              : type === "wholesale"
                                ? formatPrice(0)
                                : formatPrice(
                                  selectedFood.retails_price *
                                  (selectedFood.discount / 100)
                                );
                        } else {
                          discount =
                            type === "purchase" ? 0 : selectedFood?.discount;
                        }
                        return (
                          <div className="shadow-md h-[100%] rounded-[18px] bg-base-100 p-[10px] mb-3 single-product-item">
                            <div className="block border-0">
                              <div className="">
                                <img
                                  className="w-full sm:max-w-[390px] 2xl:max-w-[442px] m-auto rounded-[16px] object-cover"
                                  src={
                                    selectedFood?.image_path && selectedFoodImg
                                      ? selectedFoodImg
                                      : selectedFood?.image_path
                                        ? selectedFood.image_path
                                        : shop_logo
                                  }
                                  alt="Movie"
                                />
                              </div>
                              {selectedFood?.image_path1 ||
                                selectedFood?.image_path1 ? (
                                <div style={{ rowGap: "7px" }} className="flex gap-[2.5%] flex-wrap mt-[16px]">
                                  {selectedFood.image_path && (
                                    <img
                                      className="w-[90px] h-[62px] md:w-[60px] md:h-[50px] lg:w-[90px] lg:h-[62px] object-cover rounded-[8px]"
                                      src={selectedFood.image_path}
                                      onClick={() => {
                                        handleSelectedFoodImage(
                                          selectedFood.image_path
                                        );
                                      }}
                                      alt=""
                                    />
                                  )}

                                  {selectedFood.image_path1 && (
                                    <img
                                      className="w-[90px] h-[62px] md:w-[60px] md:h-[50px] lg:w-[90px] lg:h-[62px] object-cover rounded-[8px]"
                                      src={selectedFood.image_path1}
                                      alt=""
                                      onClick={() => {
                                        handleSelectedFoodImage(
                                          selectedFood.image_path1
                                        );
                                      }}
                                    />
                                  )}

                                  {selectedFood.image_path2 && (
                                    <img
                                      className="w-[90px] h-[62px] md:w-[60px] md:h-[50px] lg:w-[90px] lg:h-[62px] object-cover rounded-[8px]"
                                      src={selectedFood.image_path2}
                                      alt=""
                                      onClick={() => {
                                        handleSelectedFoodImage(
                                          selectedFood.image_path2
                                        );
                                      }}
                                    />
                                  )}
                                </div>
                              ) : null}

                              <div className="w-[100%] mt-2.5">
                                <div className="flex flex-row items-center gap-2">
                                  <p className="text-[#000] font-nunito text-[24px] font-bold mb-[2px]">
                                    {selectedFood.name}
                                  </p>

                                  {selectedFood?.brands?.name && (
                                    <p className="text-[16px] mb-[2px]">
                                      {selectedFood?.brands?.name}
                                    </p>
                                  )}
                                </div>

                                <div>
                                  {selectedFood?.category?.name && (
                                    <p className="text-base mb-[2px]">
                                      {selectedFood?.category?.name}
                                    </p>
                                  )}
                                </div>

                                <div>
                                  {selectedFood?.current_stock && (
                                    <p className="text-[16px] mb-[2px]">
                                      Quantity:{" "}
                                      <span className="font-bold">
                                        {`${selectedFood?.current_stock?.toFixed(2)} ${selectedFood?.unit?.name || ""}`}
                                      </span>
                                    </p>
                                  )}
                                </div>

                                <div className="flex flex-wrap justify-between gap-1 text-[#000] font-nunito text-lg font-bold">
                                  <div className="flex gap-1">
                                    {selectedFood?.have_variant == 1 && selectedFood?.checked == 1 ? (
                                      <>
                                        <span>
                                          {
                                            type === "purchase" ?
                                              selectedFood?.purchase_price
                                              : type === "wholesale" ?
                                                formatPrice(selectedFood.wholesale_price)
                                                : (selectedFood.retails_price - discount)
                                          }
                                        </span>
                                        <span className="text-xs pt-2">
                                          {selectedFood.currency_code
                                            ? selectedFood.currency_code
                                            : "BDT"}
                                        </span>

                                      </>
                                    ) : null}
                                    {selectedFood?.have_variant == 0 ?
                                      (
                                        <>
                                          <span>
                                            {
                                              type === "purchase" ?
                                                formatPrice(selectedFood?.purchase_price)
                                                : (type === "wholesale" ?
                                                  formatPrice(selectedFood.wholesale_price)
                                                  : formatPrice(selectedFood.retails_price - discount))}
                                          </span>
                                          <span className="text-xs pt-2">
                                            {invoiceSetting?.currency_info?.code
                                              ? invoiceSetting?.currency_info?.code
                                              : "BDT"}
                                          </span>
                                        </>
                                      ) : null}
                                    {discount != 0
                                      && selectedFood?.have_variant == 0 &&
                                      (type === "booking" ||
                                        type === "billing") && (
                                        <div className="">
                                          <span className=" text-red-500 line-through text-xs pt-2">
                                            {" "}
                                            {
                                              type === "wholesale"
                                                ? formatPrice(selectedFood?.wholesale_price)
                                                : formatPrice(selectedFood.retails_price)}
                                          </span>{" "}
                                          <span className="text-xs pt-2 text-red-500 line-through">
                                            {selectedFood?.currency_code ? selectedFood?.currency_code : invoiceSetting?.currency_info?.code
                                              ? invoiceSetting?.currency_info
                                                ?.code
                                              : "BDT"}
                                          </span>
                                        </div>
                                      )}
                                    {discount != 0
                                      && selectedFood?.have_variant == 1
                                      && selectedFood?.checked == 1 &&
                                      (type === "booking" ||
                                        type === "billing") && (
                                        <div className="">
                                          <span className=" text-red-500 line-through text-xs pt-2">
                                            {" "}
                                            {
                                              type === "wholesale"
                                                ? formatPrice(selectedFood?.wholesale_price)
                                                : formatPrice(selectedFood.retails_price)}
                                          </span>{" "}
                                          <span className="text-xs pt-2 text-red-500 line-through">
                                            {selectedFood?.currency_code ? selectedFood?.currency_code : invoiceSetting?.currency_info?.code
                                              ? invoiceSetting?.currency_info
                                                ?.code
                                              : "BDT"}
                                          </span>
                                        </div>
                                      )}
                                  </div>


                                </div>

                                <div className="py-2">
                                  { type !== "purchase" && selectedFood?.imeis?.length > 0 ? (
                                    <div>
                                      <div className='rounded-[15px] border-[1px] border-solid border-[#F1F1FA] px-[12px] py-[15px] mb-[20px]'>
                                        <div className='flex justify-between items-center mb-2 gap-3'>
                                          <div className='font-lato font-[700] text-[12px] text-[#000232]'>List Of Variations</div>

                                          {/* Search Box */}
                                          <input
                                            type="text"
                                            placeholder="Search by IMEI"
                                            className='px-3 py-1 border-[1px] border-[#E7EBF4] rounded-[8px] text-[12px]'
                                            value={searchVarientItem}
                                            onChange={(e) => setSearchVarientItem(e.target.value)}
                                          />
                                        </div>

                                        <div className='grid grid-cols-[min-content_1fr_1fr_1fr] gap-2 font-nunito font-bold text-[12px] text-[#000232] border-b-[1px] border-solid border-[#E7EBF4]'>
                                          <div className='py-[5px]'></div>
                                          <div className='py-[5px]'>Condition</div>
                                          <div className='py-[5px] text-center'>Price</div>
                                          <div className='py-[5px]'>IMEI/SL</div>
                                        </div>
                                        {filteredImeis.map((imei, index) => (
                                          <div key={index} className={`grid grid-cols-[min-content_1fr_1fr_1fr] gap-2 font-nunito font-[400] text-[14px] text-[#000232] ${index === (filteredImeis.length - 1) ? "" : "border-b-[1px]"} border-solid border-[#E7EBF4]`}>
                                            <div className='py-[4px] flex items-center justify-center'>
                                              <input
                                                type="checkbox"
                                                checked={selectedImeis.includes(imei.id)}
                                                onChange={() => toggleImeiSelection(imei)}
                                              />
                                            </div>
                                            <div className='py-[5px] flex items-center'>{imei?.item_condition}</div>
                                            <div className='py-[5px] flex items-center justify-center'>
                                              {type === 'billing'
                                                ? imei?.currency_rate !== null
                                                  ? Number.parseFloat(imei?.sale_price).toFixed(2)
                                                  : Number.parseFloat(imei?.sale_price).toFixed(2)
                                                : imei?.currency_rate !== null
                                                  ? Number.parseFloat(imei?.purchase_price).toFixed(2)
                                                  : Number.parseFloat(imei?.purchase_price).toFixed(2)}
                                              {imei?.currency_rate !== null ? imei?.base_currency_code : imei.purchase_currency_code}
                                            </div>
                                            <div className='py-[5px] flex items-center'>{imei?.imei}</div>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  ) : null}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })()
                      : null}
                  </div>}
                </div>
              }
            </div>