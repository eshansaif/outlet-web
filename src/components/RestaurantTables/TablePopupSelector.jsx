import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { FiX } from "react-icons/fi";
import { MdOutlineTableRestaurant } from "react-icons/md";

export default function TablePopupSelector({ tables = [], onSelect }) {
  const [showPopup, setShowPopup] = useState(false);
  const [selected, setSelected] = useState(null);
  const location = useLocation(); // React Router hook
  const [loader, setLoader] = useState(true);

  // Open popup if URL is /billing
  useEffect(() => {
    if (location.pathname === '/billing') {
      setShowPopup(true);
    }
  }, [location]);

  useEffect(() => {
    if (tables.length > 0) {
      setTimeout(() => {
        setLoader(false);
      }, 500); // simulate loading delay
    }
  }, [tables]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedTable = localStorage.getItem('selected_table');
      if (storedTable) {
        setSelected(JSON.parse(storedTable));
        onSelect(JSON.parse(storedTable));
      }
    }
  }, [onSelect]);

  const handleSelect = (table) => {
    setSelected(table);
    localStorage.setItem('selected_table', JSON.stringify(table));
    onSelect(table);
    setShowPopup(false);
  };

  return (
    <div className="mt-10">
      <label className="block text-sm font-medium mb-1 text-gray-700">Restaurant Table</label>
      <button
        onClick={() => setShowPopup(true)}
        className="px-4 py-2 bg-white border border-gray-300 rounded-2xl w-full text-left"
      >
        {selected?.label || 'Select Table'}
      </button>

      {showPopup && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="!bg-white p-6 rounded-xl w-[95%] max-w-full max-h-[100vh] min-h-[80vh] overflow-y-auto shadow-xl">
            <div className="flex justify-between items-center w-full mb-3 mt-2 px-8">
              <h2 className="text-lg font-semibold">Select a Table</h2>
              <button
                onClick={() => setShowPopup(false)}
                className="w-6 h-6 flex items-center justify-center text-white text-base bg-red-600 hover:bg-red-700 rounded-md transition-colors"
              >
                <FiX />
              </button>
            </div>

            <div className="flex justify-center items-center w-full h-full mb-4">
              {loader ? (
                <div className="w-full relative px-[27px] overflow-x-auto sm:rounded-lg">
                  <div className="custom-loader"></div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-3 w-full h-full overflow-y-auto px-4 md:px-8 items-center justify-items-center">
                  {tables.map((table) => (
                    <button
                      key={table.value}
                      onClick={() => handleSelect(table)}
                      className={`w-40 h-24 border rounded-lg text-center text-xs flex flex-col items-center justify-center space-y-1 ${
                        selected?.value === table.value
                          ? 'bg-blue-500 text-white border-blue-500'
                          : 'bg-white !border-blue-500 text-black hover:!bg-blue-50'
                      }`}
                    >
                      <MdOutlineTableRestaurant className="text-2xl" />
                      <span>{table.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}