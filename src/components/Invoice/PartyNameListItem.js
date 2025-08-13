import React, { useContext, useState } from "react";
import { AppContext } from "../../context/context";
import { formatPrice, formatDate } from "../../utils/Common";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { Modal } from "../../utils/Modal";
import moment from "moment";
import axios from "axios";

const PartyNameListItem = ({ partyName, loadingCallback, refetch}) => {
// const PartyNameListItem = ({ partyName, loadingCallback, handleChangeId, partyNameDetails}) => {
  const { config, state, updatePaymentList } = useContext(AppContext);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const url = process.env.REACT_APP_API_URL;

  const handleDelete = (id)=>{
    const data = {
      partyId:id
  }

    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        axios.post(`${url}party-delete`,data,{
            headers:{
               authorization: `Bearer ${token}`,
              "content-type":"application/json",
            }

        }).then(res=>{
          if(res.data.success){
            refetch()
            Swal.fire({
              title: "Deleted!",
              text: "Party list name has been deleted.",
              icon: "success"
            });
          }
          else{
            Swal.fire({
              title: "Could not Delete!",
              text: "Party list name has been deleted.",
              icon: "error"
            });
          }
        })

      }
    });
  }

  const [showViewModal, setShowViewModal] = useState(false);
  return (
    <div>
      <div className="border-t-[1px] border-solid border-[#E7EBF4] py-[8px] font-nunito font-[500] text-xs sm:text-sm md:text-[16px] text-[#000232] grid grid-cols-4 items-start">
        <div>
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="font-nunito ">
              <div className="font-[700]  capitalize text-black">
                {partyName?.name}
              </div>
            </div>
          </div>
        </div>
        <div className="text-center">{partyName?.last_billing_date || moment(partyName?.created_at).format("YYYY-MM-DD")}</div>
        <div className="text-center">{partyName.expense_history_sum_transaction_amount || 0} BDT</div>
        <div className="flex gap-2  text-xs justify-end">
          <label
            htmlFor="viewChartOfAcc_modal"
            // onClick={() => {setShowViewModal((val) => !val), handleChangeId(partyName?.id)}}
            onClick={() => setShowViewModal((val) => !val)}
            className="border-[1px] border-solid bg-[#407BFF] border-[#407BFF] text-white rounded-[5px] px-[7px] py-1"
          >
            View
          </label>
          <label
            htmlFor="deleteChartOfAcc_modal"
            onClick={()=>handleDelete(partyName?.id)}
            className="border-[1px] border-solid bg-[#FF0303] border-[#FF0303] text-white rounded-[5px] px-[6px] py-1"
          >
            Delete
          </label>
        </div>
      </div>
      {showViewModal ? (
        <Modal
        formData={partyName}
          title={"Details"}
          formId="viewChartOfAcc_modal"
          isOpen={showViewModal}
          setOpen={setShowViewModal}
          loadingCallback={loadingCallback}
          navigate={navigate}
          type="viewFinance"
          selectType={"partyNameList"}
        />
      ) : (
        ""
      )}
    </div>
  );
};

export default PartyNameListItem;
