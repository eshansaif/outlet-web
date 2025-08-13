// import React from 'react'
// import Select from 'react-select'

// const options = [
//   { value: 'chocolate', label: 'Chocolate' },
//   { value: 'strawberry', label: 'Strawberry' },
//   { value: 'vanilla', label: 'Vanilla' }
// ]

// const SelectBox = ({ label, placeholder, className, name, options, value, onChange, error, setFormErrors=false }) => (
//   <Select options={options} />
// )
// export default SelectBox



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

const SelectBox = ({ onInputChangeData,label, placeholder, className, name, options, value, onChange, error, setFormErrors = false, transparentBorder , searchQuery}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const handleOptionClick = (option) => {
    onChange(option.value);
    setIsOpen(false);
  };
  // if(transparentBorder){
  //   customStyles = {

  //     control: (provided) => ({
  //       ...provided,
  //       borderRadius: '10px',
  //       borderColor: 'transparent',
  //       width: '100%',
  //       '&:hover': {
  //         borderColor: 'transparent',
  //       },

  //       //boxShadow: 'none',
  //     }),
  //     option: (provided, state) => ({
  //       ...provided,
  //       backgroundColor: state.isSelected ? '#C1CFEF' : 'white',
  //       color: '#102048',
  //       '&:hover': {
  //         backgroundColor: '#C1CFEF',
  //       },
  //     }),
  //   };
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

  useEffect(() => {
    // console.log("Updated options in SelectBox:", options);
  }, [options]);

  const errorClass = error ? " border-1 border-red-500" : " border ";

  let selectedOption = { label: placeholder, value: "" };
  if (value && options.length > 0) {
    selectedOption = options
      .map((option) => ({ value: option.id || option.transaction_status || option.product_id || option.value, label: option.name || option.head_name || option.expense_name || option.imei || option.exporter_name || option.product_name || option.label}))
      .find((option) => option.value === value);
  }
  const placeholderOption = {id: "", name: placeholder };

/*   useEffect(() => {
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
  }, []); */

  return (

    <div className={`${className} w-full relative`}>
      <label className="absolute z-10 font-nunito text-xs text-[#102048] -top-[8px] left-[12px] px-1 bg-white font-semibold">
        {label}
      </label>
      <Select
        name={name}
        onChange={(event) => {
          onChange(event);
          // if (onInputChangeData) {
          //   onInputChangeData(event.target.value);
          // }
          //setIsOpen(true);
          // Clear the error message when the input value changes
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
                .map((option) => {

                  //console.log("Processing option:", option); // Logs the current option being processed

                  const value = option.id || option.transaction_status || option.product_id || option.value;
                  //console.log("onInputChangeData ", onInputChangeData)
                  const label = (searchQuery && option.mobile_number && option.mobile_number.includes(searchQuery))
                  ? option.mobile_number
                  : option.name ||  option.head_name || option.expense_name || option.imei || option.exporter_name || option.product_name || option.label ;

                  /* console.log("Mapped value:", value);
                  console.log("Mapped label:", label); */

                  return { label, value };
              })
            : []),
          ...(isOpen && Array.isArray(options)
            ? options.slice(10).map((option) => {
              //console.log("Processing option:", option); // Logs the current option being processed

              const value = option.id || option.transaction_status || option.product_id || option.value;
              const label = (searchQuery && option.mobile_number && option.mobile_number.includes(searchQuery))
              ? option.mobile_number
              : option.name ||  option.head_name || option.expense_name || option.imei || option.exporter_name || option.product_name || option.label ;

              /* console.log("Mapped 2value:", value);
              console.log("Mapped 2label:", label); */

              return { label, value };
          })
            : []),
        ]}
        value={selectedOption}
        styles={customStyles}
        placeholder={placeholder}
        isSearchable
        onMenuOpen={() => handleDelayedOptions()}
        onMenuClose={() => setIsOpen(false)}
        onInputChange={(input) => {
          if (onInputChangeData) {
            onInputChangeData(input);
          }
          //setInputValue(input)
        }}
        //onMenuScrollToBottom={() => setIsOpen(true)}
        //menuPortalTarget={document.body}
      />
      {error && <div className="text-red-500 text-sm mt-1">{error}</div>}
    </div>
  );
};
SelectBox.defaultProps = {
  className: ''
};
export default SelectBox;
