import React, { useEffect, useState, useRef } from "react";
import Select from 'react-select';

import './select.css';

let customStyles = {

  control: (provided) => ({
    ...provided,
    borderRadius: '10px',
    borderColor: '#C1CFEF',
    width: '100%',

    //boxShadow: 'none',
  }),
  option: (provided, state) => ({
    ...provided,
    backgroundColor: state.isSelected ? '#C1CFEF' : 'white',
    color: '#102048',
    '&:hover': {
      backgroundColor: '#C1CFEF',
    },
  }),
};

const SelectImei = ({ onInputChangeData,label, placeholder, className, name, options, value, onChange, error, setFormErrors = false, transparentBorder, flag='' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const handleOptionClick = (option) => {
    onChange(option.value);
    setIsOpen(false);
  };

let customStyles = {

  control: (provided) => ({
    ...provided,
    borderRadius: '10px',
    borderColor: transparentBorder? "transparent":"#C1CFEF",
    width: '100%',

    //boxShadow: 'none',
  }),
  option: (provided, state) => ({
    ...provided,
    backgroundColor: state.isSelected ? '#C1CFEF' : 'white',
    color: '#102048',
    '&:hover': {
      backgroundColor: '#C1CFEF',
    },
  }),
};
  const handleDelayedOptions = () => {
    setTimeout(() => {
      setIsOpen(true);
    }, 200);
  };

  useEffect(() => {
    if (options.length > 10) {
      //handleDelayedOptions();
    }
  }, []);

  const errorClass = error ? " border-1 border-red-500" : " border ";

  let selectedOption = { label: placeholder, value: "" };
  if (value && options.length > 0) {
    console.log("VAlue........", value)
    console.log("Options........", options)
    selectedOption = options
      .map((option) => ({ value: flag=='id' ? option.id : option.name, label: flag=='id' ? option.name : option.product_name}))
      .find((option) => option.value === value);
  }
  const placeholderOption = {id: "", name: placeholder };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);

      }
      if (!isOpen) {
        setTimeout(() => {
          //setIsOpen(true);

        }, 500);
      }

    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {

      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className={`${className} w-full relative`}>
      <label className="absolute z-10 font-nunito text-xs text-[#102048] -top-[5px] left-[12px] px-1 bg-white font-semibold">
        {label}
      </label>
      <Select
        name={name}
        onChange={(event) => {
          onChange(event);
          if (setFormErrors) {
            setFormErrors({ name: null });
          }
        }}
        className={`select w-full text-[#102048] font-normal placeholder:text-[#91919F] bg-transparent outline-none px-[0px]  text-sm focus:outline-none ${
          error ? " border-1 border-red-500" : ""
        }`}
        options={[
          placeholder ? { value: placeholderOption.id, label: placeholderOption.name } : { value: "", label: "Select" },
          ...(Array.isArray(options)
            ? options
                .slice(0, 10)
                .map((option) => ({id: option.id, value: option.id || option.name || option.value, label: option.name || option.head_name || option.expense_name || option.imei || option.exporter_name || option.product_name || option.label }))
            : []),
          ...(isOpen && Array.isArray(options)
            ? options.slice(10).map((option) => ({ id: option.id, value: option.id || option.name || option.product_name || option.value, label: option.name || option.head_name || option.expense_name || option.imei || option.exporter_name || option.product_name || option.label}))
            : []),
        ]}
        value={selectedOption}
        styles={customStyles}
        placeholder={placeholder}
        isSearchable
        onMenuOpen={() => handleDelayedOptions()}
        onMenuClose={() => setIsOpen(false)}
        onInputChange={(input, { action }) => {
          if (action === 'input-change' && onInputChangeData) {
            onInputChangeData(input);
          }
        }}
        //onMenuScrollToBottom={() => setIsOpen(true)}
        //menuPortalTarget={document.body}
      />
      {error && <div className="text-red-500 text-sm mt-1">{error}</div>}
    </div>
  );
};
SelectImei.defaultProps = {
  className: ''
};
export default SelectImei;