import React, { useState } from "react";
import ContentLayout from "../../layout/ContentLayout";
import { AiOutlineSearch } from "react-icons/ai";
import { BiPlus } from "react-icons/bi";
import Pagination from "../../utils/pagination";
import DefectItem from "../../components/Invoice/DefectItem";
import { Modal } from "../../utils/Modal";
import { useNavigate } from "react-router-dom";
import { GrFormClose } from "react-icons/gr";

const DefectListPage = () => {
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [warningMessage, setWarningMessage] = useState(false);

  const loadingCallback = loading => {
      setLoading(loading);
  };
  const handleShowModal = () => setShowModal(!showModal);

  const defectList = [
    {
      name: 'INV-AD-2024-01-427',
      productName: "Paratiout",
      brandName: "Marico",
      vendorName: "Foysal",
      purchaseDate: "28 Dec 2023",
      purchaseInvoiceId: "#354356",
      description: `Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Inventore atque dolorem, quam minima nemo quas laboriosam
                    similique debitis deserunt incidunt.`,
      defectAmount: "120 BDT",
    },
    {
      name: 'INV-AD-2024-01-427',
      productName: "Paratiout2",
      brandName: "Marico",
      vendorName: "Murad",
      purchaseDate: "28 Dec 2023",
      purchaseInvoiceId: "#354353",
      description: `Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Inventore atque dolorem, quam minima nemo quas laboriosam
                    similique debitis deserunt incidunt.`,
      defectAmount: "120 BDT",
    },
    {
      name: 'INV-AD-2024-01-427',
      productName: "Paratiout3",
      brandName: "Marico",
      vendorName: "Sojib",
      purchaseDate: "28 Dec 2023",
      purchaseInvoiceId: "#3543345",
      description: `Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Inventore atque dolorem, quam minima nemo quas laboriosam
                    similique debitis deserunt incidunt.`,
      defectAmount: "120 BDT",
    },
  ]

  const showModalBeforeDelete = (id, index) => {
    Swal.fire({
        title: 'Are you sure?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
        if (result.isConfirmed) {
            // deleteData(id, index);
        }
    });
  }
  console.log(showModal);
  const navigate = useNavigate();

  return (
    <>
      <ContentLayout>
        {/* {showModal ? (
          <Modal
            loadingCallback={loadingCallback}
            navigate={navigate}
            formId="defect_view"
            type={"defectView"}
            title="View Defect"
            isOpen={showModal}
            setOpen={setShowModal}
            setData={null}
            setWarningMessage={setWarningMessage}
          />
        ) : null} */}
        <div className="main-content recentTableContent">
          <div className="flex flex-col w-full">
            <div className="flex flex-col md:flex-row justify-between mb-4">
              <div>
                <h1 className="text-[#000232] text-[22px] font-[600] font-nunito mb-2">
                  Defect List
                </h1>
              </div>

              <div className="flex gap-2 justify-center">
                <div className="flex relative w-[95%]">
                  <input
                    autoFocus
                    type="text"
                    className="bg-[#E5EDFF] rounded-[11px] w-[100%] pt-[14px] pr-[28px] pl-[35px] pb-[12px] placeholder:text-[#91919F] placeholder:text-[14px] focus:outline-none"
                    placeholder="Search Invoice"
                    onChange={(e) => {
                      setSearchKeyword(e.target.value);
                    }}
                  />

                  <div className="absolute top-[37%] left-[10px]">
                    <AiOutlineSearch className="text-base text-[#407BFF] font-bold"></AiOutlineSearch>
                  </div>

                  <div className="absolute top-[36%] right-[10px]">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M0.83268 12.6665C0.83268 12.3932 1.05935 12.1665 1.33268 12.1665L8.66602 12.1665C8.93935 12.1665 9.16602 12.3932 9.16602 12.6665C9.16602 12.9398 8.93935 13.1665 8.66602 13.1665L1.33268 13.1665C1.05935 13.1665 0.83268 12.9398 0.83268 12.6665Z" fill="#102048"/>
                      <path d="M10.8327 12.6665C10.8327 12.3932 11.0594 12.1665 11.3327 12.1665L14.666 12.1665C14.9393 12.1665 15.166 12.3932 15.166 12.6665C15.166 12.9398 14.9393 13.1665 14.666 13.1665L11.3327 13.1665C11.0594 13.1665 10.8327 12.9398 10.8327 12.6665Z" fill="#102048"/>
                      <path d="M0.832684 8C0.832684 7.72667 1.05935 7.5 1.33268 7.5L4.66602 7.5C4.93935 7.5 5.16602 7.72667 5.16602 8C5.16602 8.27333 4.93935 8.5 4.66602 8.5L1.33268 8.5C1.05935 8.5 0.832684 8.27333 0.832684 8Z" fill="#102048"/>
                      <path d="M6.83268 8C6.83268 7.72667 7.05935 7.5 7.33268 7.5L14.666 7.5C14.9393 7.5 15.166 7.72667 15.166 8C15.166 8.27333 14.9393 8.5 14.666 8.5L7.33268 8.5C7.05935 8.5 6.83268 8.27333 6.83268 8Z" fill="#102048"/>
                      <path d="M0.83268 3.3335C0.83268 3.06016 1.05935 2.8335 1.33268 2.8335L8.66602 2.8335C8.93935 2.8335 9.16602 3.06016 9.16602 3.3335C9.16602 3.60683 8.93935 3.8335 8.66602 3.8335L1.33268 3.8335C1.05935 3.8335 0.83268 3.60683 0.83268 3.3335Z" fill="#102048"/>
                      <path d="M10.8327 3.3335C10.8327 3.06016 11.0594 2.8335 11.3327 2.8335L14.666 2.8335C14.9393 2.8335 15.166 3.06016 15.166 3.3335C15.166 3.60683 14.9393 3.8335 14.666 3.8335L11.3327 3.8335C11.0594 3.8335 10.8327 3.60683 10.8327 3.3335Z" fill="#102048"/>
                      <path d="M8.16602 4.66667L8.16602 2C8.16602 1.72667 8.39268 1.5 8.66602 1.5C8.93935 1.5 9.16602 1.72667 9.16602 2L9.16602 4.66667C9.16602 4.94 8.93935 5.16667 8.66602 5.16667C8.39268 5.16667 8.16602 4.94 8.16602 4.66667Z" fill="#102048"/>
                      <path d="M8.16602 14.0002L8.16602 11.3335C8.16602 11.0602 8.39268 10.8335 8.66602 10.8335C8.93935 10.8335 9.16602 11.0602 9.16602 11.3335L9.16602 14.0002C9.16602 14.2735 8.93935 14.5002 8.66602 14.5002C8.39268 14.5002 8.16602 14.2735 8.16602 14.0002Z" fill="#102048"/>
                      <path d="M6.83398 9.33317L6.83398 6.6665C6.83398 6.39317 7.06065 6.1665 7.33398 6.1665C7.60732 6.1665 7.83398 6.39317 7.83398 6.6665L7.83398 9.33317C7.83398 9.6065 7.60732 9.83317 7.33398 9.83317C7.06065 9.83317 6.83398 9.6065 6.83398 9.33317Z" fill="#102048"/>
                    </svg>
                  </div>
                </div>

                <button
                  // onClick={GotoAdvanceBooking}
                  className="bg-[#407BFF] rounded-[5px] text-[#FFF] text-sm font-nunito font-bold py-2.5 pl-[22px] pr-[24px] flex items-center gap-2"
                >
                  <BiPlus className="text-xl"></BiPlus>
                </button>
              </div>
            </div>
            {loading && (
              <div className="custom-loader-logo">
                {/* <BeatLoader color={"#123abc"} size={20} /> */}
                <img
                  className=""
                  src={`${process.env.REACT_APP_ROOT_URL + "/smallLogo.png"}`}
                  alt="logo"
                />
              </div>
            )}

            <div className="table-conatiner">
              <div className="grid grid-cols-4 sm:grid-cols-5">
                <div className="text-[14px] font-nunito font-bold text-[#000232] py-[8px]">Product <br /> Name </div>
                <div className="text-[14px] font-nunito font-bold text-[#000232] py-[8px] text-center">Brand <br />Name</div>
                <div className="text-[14px] font-nunito font-bold text-[#000232] py-[8px] text-center">Vendor <br />Name</div>
                <div className="text-[14px] font-nunito font-bold text-[#000232] py-[8px] text-center hidden sm:block"> Purchase <br />Date</div>
                <div className="text-[14px] font-nunito font-bold text-[#000232] py-[8px] text-center">Action</div>
              </div>

              {defectList.map((invoice, index) => {
                return (
                  <DefectItem
                    key={index}
                    invoice={invoice}
                    index={index}
                    handleShowModal={handleShowModal}
                  />
                );
              })}

              <div className="border-t-[1px] border-solid border-[#E7EBF4] mb-3"></div>

              {/* Pagination component */}
              {/* {shouldRenderPagination && (
                <Pagination
                  lastPage={advanceBookingList.last_page}
                  currentPage={currentPage}
                  onPageChange={onPageChange}
                />
              )} */}
            </div>
          </div>
        </div>

        <div>
          { showModal &&
            <>
              <input type="checkbox" id="defect_view" className="modal-toggle" />
              <div className="modal">
                <div className="modal-box w-[390px] p-0 bg-white">
                  <div className="flex justify-between px-[18px] pt-[17px] pb-[13px] border-b border-[#D9D9D9]">
                    <h4 className="font-nunito font-semibold text-lg ">
                      View Defect
                    </h4>
                    <div className="modal-action">
                      <label htmlFor="defect_view" className="cursor-pointer"
                      // onClick={handleOpen}
                      >
                        <GrFormClose />
                      </label>
                    </div>
                  </div>
                  <div className="px-5 pt-5 pb-[22px]">
                  <form
                      method="get"
                      className="col-sm-12"
                      data-autosubmit="false"
                      autoComplete="off"
                      // onSubmit={handleSubmitBrand}
                    >
                    <input
                        type="text"
                        name="name"
                        placeholder="Brand name"
                        className="input input-bordered w-full mb-[15px] rounded-2xl bg-white"
                    />
                    <textarea
                      name="description"
                      className="textarea textarea-bordered w-full mb-[15px] resize-none rounded-2xl bg-white"
                      placeholder="Brand Description..."
                    ></textarea>


                      <div className="button-disabled">
                          <button
                            htmlFor='defect_view'
                            type="submit"
                            className="cursor-pointer w-full bg-[#034AFF] py-[17px] text-center rounded-2xl text-[#fff] font-nunito font-semibold text-lg"
                          >
                            {" "}
                            Update {""}
                        </button>
                      </div>
                  </form>
                  </div>
                </div>
              </div>
            </>
          }
        </div>
      </ContentLayout>
    </>
  );
};

export default DefectListPage;
