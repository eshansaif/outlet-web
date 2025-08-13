import React from "react";

const SelectDropdown = ({ name, selectedOption, options, label,value='' }) => {
  return (
    <div className="w-full relative">
      <select name={name} value={value} className="select w-full text-[#102048] font-normal placeholder:text-[#91919F] bg-transparent outline-none pl-[15px]  text-sm rounded-[10px] border border-[#C1CFEF] focus:outline-none">
        <option disabled selected>
          {" "}
          {selectedOption}
        </option>
        {options.map((items, index) => (
          <>
            <option value={items}>{items}</option>
          </>
        ))}
      </select>
      <label className="absolute font-nunito text-xs text-[#102048] -top-[8px] left-[12px] bg-white px-1 font-semibold">
        {label}
      </label>
    </div>
  );
};

export default SelectDropdown;
