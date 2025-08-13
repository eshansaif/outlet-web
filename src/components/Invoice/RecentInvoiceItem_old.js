
import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/context';



const RecentInvoiceItem = props => {
  const { invoice, className } = props;
  const { config, state } = useContext(AppContext);
  const { BASE_URL } = config;
  const navigate = useNavigate();
  
  const handleClick = e => {
    e.stopPropagation();
    e.preventDefault();
    navigate(`/advance-bookings/${invoice.name}`);
  };

  return (
    <div className="cursor-pointer" onClick={handleClick}>
      <div className="hrtable"></div>
      <div className="recent-table-data">
          <div className="first">
              {/* <div className="images">
                  <img src={`${BASE_URL}/dollaricon.svg`} alt="dollar" />
              </div> */}
              <div className="firstdata w-full">
                  <h1>{invoice.name}</h1>
                  <p>{invoice.sname}</p>
              </div>
          </div>
          <div className="second">
              <p>{invoice.price}</p>
          </div>
          <div className='due text-center text-[#000] text-[16px] font-nunito font-500 flex items-center'>
            <p className='w-full'>{invoice.due}</p>
          </div>
          <div className="fourth">
              <h1>{invoice.price}</h1>
              <p>{invoice.time}</p>
          </div>
          <div className='fifth'>
            <div className='viewBtn'>View</div>
            <div className='editBtn'>Edit</div>
          </div>
      </div>
    </div>
  );
};

RecentInvoiceItem.defaultProps = { className: null };

export default RecentInvoiceItem;