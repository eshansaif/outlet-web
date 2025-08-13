import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ItemSelectBox from "./ItemSelectBox";
import ItemSelectBox2 from "./ItemSelectBox2";
import ReactDatePicker from "react-datepicker";
import SelectBox from "./Select";
import axios from "axios";
import moment from "moment";

const AddExpenseForm = (props) => {
  const [date, setDate] = useState(new Date());
  const {
    loadingCallback,
    navigate,
    setShowPaymentModal,
    setShowModal,
    isOpen,
    title,
    setWarningMessage,
    type,
    formData,
    setFormData,
    refetch
  } = props;
  const token = localStorage.getItem("token");
  // const [txnList, setTxnList] = useState([])
  const [txnCategoryList, setTxnCategoryList] = useState([])

  const handleSubmit = () => {
    loadingCallback(true);
    console.log("fData",formData)
    axios.post(`${process.env.REACT_APP_API_URL}save-expense-type`, formData, {
      headers:{
        authorization: `Bearer ${token}`,
        "content-type":"application/json",
      }
    }).then((res) => {
        loadingCallback(false);
        if (res.data.success) {
          console.log(res)
        refetch();
        }
      }).catch(err=>{
        loadingCallback(false)
        console.log(err)
      })
    setShowModal(val=>!val)
  };

  const handleTxnCategoryTypeChange = (e) => {
    console.log("Selected Option:", e);
    setFormData({
      ...formData,
      transaction_category: e.label,
    })
  }
  // const handleTxnTypeChange = (e) => {
  //   setFormData({
  //     ...formData,
  //     transaction_type_id: e.value,
  //   })
  // }
  // const getTxnTypeList = (page, searchKeyword) => {
  //   loadingCallback(true);
  //   axios(`${process.env.REACT_APP_API_URL}transaction-type-list`, {
  //     headers: {
  //       authorization: `Bearer ${token}`,
  //       "content-type": "application/json",
  //     }
  //   }).then((res) => {
  //     loadingCallback(false);
  //     if (res.data.success) {
  //       setTxnList(res.data.data.data)
  //     }
  //   }).catch(err => {
  //     loadingCallback(false)
  //     console.log(err)
  //   })
  // };
  // useEffect(() => {
  //   getTxnTypeList()
  // }, [])
  const getTxnCategoryList = (page, searchKeyword) => {
    loadingCallback(true);
    axios(`${process.env.REACT_APP_API_URL}expense-type-list`, {
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
      }
    }).then((res) => {
      loadingCallback(false);
      if (res.data.success) {
        // const formattedData = res.data.data.map(item => ({
        //   label: item.transaction_category,
        //   value: item.id,
        // }));
        setTxnCategoryList(res.data.data)
        //console.log(formattedData)
        //setTxnCategoryList(formattedData)
      }
    }).catch(err => {
      loadingCallback(false)
      console.log(err)
    })
  };
  useEffect(() => {
    getTxnCategoryList()
  }, [])

  return (
    <div className="duration-500">

      <div className="w-full relative">
        <label className="absolute font-nunito text-xs text-[#102048] -top-[10px] left-[12px] bg-white px-1 font-semibold">
          Name
        </label>
        <input
          type="text"
          name="party_name"
          placeholder="Name"
          onChange={(e) => setFormData({
            ...formData,
            expense_name: e.target.value
          })}
          className="input input-bordered border-[#C1CFEF] border-[1px] w-full mb-[10px] focus:outline-none rounded-xl bg-white"
        />
      </div>



      <div className="flex flex-col ">
        {/* <div className="w-full relative my-2">
        <label className=" font-nunito text-xs text-[#102048]  bg-white px-1 font-semibold">
          Transaction Type
        </label>
          <SelectBox
            name="txnType"
            options={txnList}
            value={txnList[0]}
            onChange={handleTxnTypeChange}
            placeholder="Select Transaction Type ex. asset/liabilities"
            className="w-full bg-[#FFF] rounded-[16px] focus:outline-none customSelect py-[1px]"
          />
        </div> */}
        <div className="w-full relative my-1">
        <label className=" font-nunito text-xs text-[#102048]  bg-white px-1 font-semibold">
          Expense Category
        </label>
          <SelectBox
            name="txnCategoryType"
            options={txnCategoryList}
            value={txnCategoryList[0]}
            onChange={handleTxnCategoryTypeChange}
            label={false}
            placeholder="Expense Category"
            className="w-full bg-[#FFF] rounded-[16px] focus:outline-none customSelect py-[1px]"
          />
        </div>
      </div>
      <div className="w-full relative mt-2">
        <label className="absolute font-nunito text-xs text-[#102048]  left-[12px] bg-white px-1 font-semibold">
          Description
        </label>
        <textarea
          type="text"
          name="description"
          onChange={(e) => setFormData({
            ...formData,
            expense_description: e.target.value
          })}
          placeholder="Text"
          className="input input-bordered border-[#C1CFEF] border-[1px] focus:outline-none  w-full  h-20 pt-2 rounded-xl bg-white resize-none"
        />
      </div>

      <div>
        <button
          onClick={()=>handleSubmit()}
          className="cursor-pointer w-full mt-4 bg-[#3559b3] hover:bg-[#034AFF] py-[17px] text-center rounded-2xl text-[#fff] font-lato font-semibold text-lg"
        >
          Done
        </button>
      </div>
    </div>
  );
};

export default AddExpenseForm;
