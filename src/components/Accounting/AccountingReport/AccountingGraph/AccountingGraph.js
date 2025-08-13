
import React, { useState } from 'react';
import "./AccountingGraph.css";

import ReactApexChart from 'react-apexcharts';

const AccountingGraph = ({transactionRevenueData, sales_chart}) => {
  return (
    <>
      <div className="chart-info w-full">
        <div className="chart-info-title">
          <p className='text-[24px]'>Sale vs Purchase Transaction Chart</p>
        </div>
      </div>
      <div id="category-chart">
        <ReactApexChart options={transactionRevenueData?.options} series={transactionRevenueData?.series} type="area" height={300} />
      </div>
    </>
  );
};

export default AccountingGraph;
