import React, { useContext, useEffect, useRef, useState } from 'react';
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { Modal } from './../../utils/Modal';

const EmployeeItem = ({employeeitem, loadingCallback, roleData,isEditActive}) => {

  const navigate = useNavigate();
  // const [showEmployeeViewModal, setShowEmployeeViewModal] = useState(false);
  // const [employeeId, setEmployeeId] = useState({});

  // const getEmployeeDetils = (id) => {
  //   setShowEmployeeViewModal(true)
  //   setEmployeeId(id);
  // };
  const GotoViewEmployee = (id) => {
    navigate(`/employee-view/${id}`);
  };

  const GotoEditEmployee = (id) => {
    navigate(`/employee-edit/${id}`);
  };

  return(
    <>
      <div>
        <div className="border-t-[1px] border-solid border-[#E7EBF4] py-[8px] grid grid-cols-8 gap-2 items-center font-nunito font-[500] text-[14px] text-[#000232]">
        {/* <div className="border-t-[1px] border-solid border-[#E7EBF4] py-[8px] font-nunito font-[500] text-[#000232] grid grid-cols-7 items-start"> */}
          <div>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="font-nunito text-[14px]">
                <div className="font-[500] text-[#000232]">#{employeeitem.id}</div>
                {/* <div className="font-[700] text-[#87889E]">{expense?.category_name}</div> */}
              </div>
            </div>
          </div>
          <div className="text-center">{employeeitem.name}</div>
          <div className="text-center">{employeeitem.email}</div>
          <div className="text-center">{employeeitem?.designation_info?.name || "Not Assigned"}</div>
          <div className="text-center">{roleData?.find(role => String(role.id) === employeeitem?.role_id)?.name || "No Role Assigned"}</div>
          <div className="text-center">{employeeitem?.department_info?.name || "Not Assigned"}</div>
          <div className="text-center">{employeeitem.mobile_number}</div>
          <div className="flex gap-2  text-xs justify-end">
            <label
              onClick={() => GotoViewEmployee(employeeitem.id)}
              className="border-[1px] border-solid border-[#407BFF] text-[#407BFF] rounded-[5px] px-[6px] py-1"
            >
            VIEW
            </label>

            <label
              // onClick={()=> Swal.fire("Edit option coming soon")}
              onClick={() => GotoEditEmployee(employeeitem.id)}
              className={`cursor-pointer bg-[#407BFF] rounded-[5px] text-white px-[7px] py-1 flex items-center gap-2 ${
                !isEditActive && "opacity-50 cursor-not-allowed"
              }`}
              style={{ pointerEvents: isEditActive ? "auto" : "none" }}
            >
            EDIT
            </label>
          </div>
        </div>
      </div>

      {/* {showEmployeeViewModal ? (
        <Modal
          isOpen={showEmployeeViewModal}
          setOpen={setShowEmployeeViewModal}
          //setWarningMessage={setWarningMessage}
          title="Employee Details"
          formId="view_employee_modal"
          loadingCallback={loadingCallback}
          navigate={navigate}
          type="view_employee_modal"
          employeeId={employeeId}
        />
      ) : null} */}
    </>
  );
}

export default EmployeeItem;