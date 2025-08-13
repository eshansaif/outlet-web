import React from 'react';
import { discounts } from '../../../data/data';
import Breadcrumb from '../SettingsV2Components.jsx/Breadcrumb';
import Table from '../SettingsV2Components.jsx/Table';
const DiscountsV2 = () => {
    return (
        <div className='rounded-[27px]'  style={{backgroundColor: '#FAFAFA' }}>
        <Breadcrumb></Breadcrumb>
       <Table  data={discounts} isDiscount={true}></Table>
        </div>
    );
};

export default DiscountsV2;