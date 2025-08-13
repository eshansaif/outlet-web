import React, { useEffect, useState } from "react";
import { Menu, Transition } from "@headlessui/react";
import { Fragment } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";import axios from "axios";

const ShowHistory = ({ setShowModal, total }) => {
  const [history, setHistory] = useState([
    { name: "medecine Napa asdf asf asf", taka: 123 },
    { name: "Flower", taka: 1200 },
    { name: "Plastic", taka: 2342333 },
    { name: "Mog", taka: 1235 },
    { name: "HotDog", taka: 120 },
    { name: "HotDog", taka: 120 },
    { name: "HotDog", taka: 120 },
    { name: "HotDog", taka: 120 },
    { name: "HotDog", taka: 120 },
    { name: "medecine Napa", taka: 120 },
    { name: "HotDog", taka: 120 },
  ]);
  const token = localStorage.getItem("token");

  useEffect(() => {   
    axios
      .get(
        `${process.env.REACT_APP_API_URL}calculator-history`,
        {
          headers: {
            authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        if (response.data.success) {
          setHistory(response.data.data)
        }
      })
      .catch((error) => {
        console.log(error);
        if (error?.response?.status === 401) {
         
          localStorage.setItem("token", "");
          localStorage.setItem("token", "");
          // Clear session and local storage
          localStorage.setItem("isPinVerify", false);
        }
      });
  }, [history]);

  const [searchQuery, setSearchQuery] = useState("");
  const [isMenuVisible, setIsMenuVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);

  const filterHistory = (query) => {
    return history.filter((item) =>
      item.name.toLowerCase().includes(query.toLowerCase())
    );
  };

  const handleHistoryBtn = async () => {
    // console.log(isMenuVisible);
    if (!isMenuVisible) setShowModal(true);
    else setShowModal(false);
    setIsMenuVisible(!isMenuVisible);
  };

  return (
    <div className="z-20 ">
      <div className="">
        <Menu as="div" className=" text-center">
          <div className=" ">
            <Menu.Button
              onClick={handleHistoryBtn}
              className="border-none  flex justify-between items-center px-5 w-full w-56 h-11 justify-center rounded-2xl  text-md font-medium text-white bg-[#5A5D6C] hover:bg-[#5A5D6C] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/75"
            >
              <h1 className="">History</h1>
              { isMenuVisible ? 
                      <IoIosArrowUp className="font-bold text-xl" /> :
                      <IoIosArrowDown className=" font-bold text-xl"/>  
                      }
            </Menu.Button>
          </div>
          <Transition
            as={Fragment}
            show={isMenuVisible}
            enter="transition ease-out duration-100"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
          >
            <Menu.Items className="overflow-y-auto h-72 absolute mt-2 z-10 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-none">
              <div className="px-2 py-2">
                {/* Search input */}
                {/* <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) =>setSearchQuery(e.target.value)}                  
                  className="focus:outline-none input w-full px-2 py-1 border border-gray-300 rounded-md mb-2"
                /> */}
                {/* History items */}
                {history
                  .filter((item) => {
                    return searchQuery.toLocaleLowerCase() === ""
                      ? item
                      : item.name.toLocaleLowerCase().includes(searchQuery);
                  })
                  .map((cal, index) => (
                    <Menu.Item key={index}>
                      {({ active }) => (
                        <h1
                          key={index}
                          className={`${
                            active
                              ? "bg-violet-500 text-white"
                              : "text-gray-900"
                          } group flex w-full items-center rounded-md px-2 py-2 text-sm`}
                        >
                          <span className="font-bold">{cal.name}</span>:{" "}
                          {cal.taka} BDT
                        </h1>
                      )}
                      {/* {
                      <h1>className="font-bold"{cal.name}: {cal.taka} BDT</h1>
                    } <span className="font-bold">{cal.name}</span>: {cal.taka} BDT */}
                    </Menu.Item>
                  ))}
              </div>
            </Menu.Items>
          </Transition>
        </Menu>
      </div>
    </div>
  );
};

export default ShowHistory;
