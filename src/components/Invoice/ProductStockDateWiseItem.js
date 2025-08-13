import React, { useEffect, useState } from 'react';
import { formatDate, formatPrice, timeDiff } from '../../utils/Common';
import { formatTimeStr } from 'antd/es/statistic/utils';

const ProductStockDateWiseItem = (props) => {
  const { categoryData,
    tabActive,
    selectAllChecked,
    onSelect,
  } = props;

  const [isChecked, setIsChecked] = useState(false);

  useEffect(() => {
    setIsChecked(selectAllChecked);
  }, [selectAllChecked]);

  const handleCheckboxChange = () => {
    setIsChecked(!isChecked);
    onSelect(categoryData.id);
  };

  return (
    <>
    {tabActive &&
      <div id={`productstock-Date-item-${categoryData.id}`} className="border-b-[1px] text-center text-sm border-solid  border-[#E7EBF4] py-[13px] font-nunito grid grid-cols-6 items-start ">
        {/* name */}
        <div className='text-left'>
            <input
              type="checkbox"
              checked={isChecked}
              onChange={handleCheckboxChange}
            />
          </div>
        <div className="text-center">
          <h1 className=" text-[#000] font-[600]">{categoryData?.name}</h1>

        </div>
        {/* total stock */}
        <div className="text-[#000] font-[500] text-center">
        {formatPrice(categoryData?.sales_sum_qty)}
        </div>

        {/* stock unit */}
        <div className="text-[#000] font-[500] text-center">
        {formatPrice(categoryData?.current_stock)}
        </div>

        {/* Purchase sale unit */}
        <div className="text-[#000] font-[500] text-center">
          <p className="text-[#87889E] font-[500] text-center">{formatPrice(categoryData?.purchase_sum_qty)}</p>
        </div>
        {/* Total */}
        <div className=" text-[#000] font-[500] text-right">{formatPrice(categoryData?.total_sale_amount)}</div>
      </div>}
    </>
  );
};
ProductStockDateWiseItem.defaultProps = { className: null };

export default ProductStockDateWiseItem;