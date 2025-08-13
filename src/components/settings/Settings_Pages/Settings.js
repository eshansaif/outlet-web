import React from 'react';
import Breadcrumb from '../Settings_components/Breadcrumb';
import Table from '../Settings_components/Table';
import { setting } from '../../../data/data';
import dollaricon from "../../../../src/assets/images/dollaricon.svg"
import { LuSettings } from "react-icons/lu";

const Settings = () => {
    return (
        <div className='rounded-[27px]' style={{backgroundColor: 'rgba(18, 203, 196, 0.15)' }}>
            {/* <Breadcrumb></Breadcrumb> */}
            {/* <Table data={setting} type="setting"></Table> */}

            <div className="flex justify-between items-center px-10 md:px-[27px] pt-[29px] pb-[13px]">
                <h4 className="font-semibold font-lato text-[22px] text-[#000232] capitalize flex items-center gap-2">
                    <p>
                    Shop Settings
                    </p>
                    <span className="text-[#10204869] text-lg">
                        <LuSettings />
                    </span>
                </h4>

                <p className="font-semibold font-lato text-xs text-[#034AFF] underline text-right">
                    <a href="#">View</a>
                </p>
            </div>

            <div className="pl-1 pr-1 sm:pl-4 sm:pr-5">
                <div className='font-lato border-t-[1px] border-solid border-[#E7EBF4] py-[13px] flex flex-row items-center gap-1'>
                    <div className='w-2/5 flex'>
                        <div className='w-auto mr-1 sm:mr-6'>
                            <img src={dollaricon} alt="dollar" />
                        </div>
                        <div className='flex-1'>
                            <div className='text-[13px] sm:text-[18px] text-[#000232] font-[600]'>#2949</div>
                            <div className='text-[12px] text-[#00023278] font-[600]'>Amelia Marsha</div>
                        </div>
                    </div>

                    <div className='w-2/5  text-[12px] text-[#87889E] font-[600]'>
                        IPhone 13 pro, Laptop, Laptop bag, Camera, Gopro
                    </div>

                    <div className='w-1/5  flex flex-col items-end'>
                        <div className='text-[#000232] text-[13px] sm:text-[18px] font-600'>1075.00BDT</div>
                        <div className='text-[#00023278] text-[12px] font-600'>30 min ago</div>
                    </div>
                </div>


                <div className='font-lato border-t-[1px] border-solid border-[#E7EBF4] py-[13px] flex flex-row items-center gap-1'>
                    <div className='w-2/5 flex'>
                        <div className='w-auto mr-1 sm:mr-6'>
                            <img src={dollaricon} alt="dollar" />
                        </div>
                        <div className='flex-1'>
                            <div className='text-[13px] sm:text-[18px] text-[#000232] font-[600]'>#2949</div>
                            <div className='text-[12px] text-[#00023278] font-[600]'>Amelia Marsha</div>
                        </div>
                    </div>

                    <div className='w-2/5  text-[12px] text-[#87889E] font-[600]'>
                        IPhone 13 pro, Laptop, Laptop bag, Camera, Gopro
                    </div>

                    <div className='w-1/5  flex flex-col items-end'>
                        <div className='text-[#000232] text-[13px] sm:text-[18px] font-600'>1075.00BDT</div>
                        <div className='text-[#00023278] text-[12px] font-600'>30 min ago</div>
                    </div>
                </div>


                <div className='font-lato border-t-[1px] border-solid border-[#E7EBF4] py-[13px] flex flex-row items-center gap-1'>
                    <div className='w-2/5 flex'>
                        <div className='w-auto mr-1 sm:mr-6'>
                            <img src={dollaricon} alt="dollar" />
                        </div>
                        <div className='flex-1'>
                            <div className='text-[13px] sm:text-[18px] text-[#000232] font-[600]'>#2949</div>
                            <div className='text-[12px] text-[#00023278] font-[600]'>Amelia Marsha</div>
                        </div>
                    </div>

                    <div className='w-2/5  text-[12px] text-[#87889E] font-[600]'>
                        IPhone 13 pro, Laptop, Laptop bag, Camera, Gopro
                    </div>

                    <div className='w-1/5  flex flex-col items-end'>
                        <div className='text-[#000232] text-[13px] sm:text-[18px] font-600'>1075.00BDT</div>
                        <div className='text-[#00023278] text-[12px] font-600'>30 min ago</div>
                    </div>
                </div>


                <div className='font-lato border-t-[1px] border-solid border-[#E7EBF4] py-[13px] flex flex-row items-center gap-1'>
                    <div className='w-2/5 flex'>
                        <div className='w-auto mr-1 sm:mr-6'>
                            <img src={dollaricon} alt="dollar" />
                        </div>
                        <div className='flex-1'>
                            <div className='text-[13px] sm:text-[18px] text-[#000232] font-[600]'>#2949</div>
                            <div className='text-[12px] text-[#00023278] font-[600]'>Amelia Marsha</div>
                        </div>
                    </div>

                    <div className='w-2/5  text-[12px] text-[#87889E] font-[600]'>
                        IPhone 13 pro, Laptop, Laptop bag, Camera, Gopro
                    </div>

                    <div className='w-1/5  flex flex-col items-end'>
                        <div className='text-[#000232] text-[13px] sm:text-[18px] font-600'>1075.00BDT</div>
                        <div className='text-[#00023278] text-[12px] font-600'>30 min ago</div>
                    </div>
                </div>


                <div className='font-lato border-t-[1px] border-solid border-[#E7EBF4] py-[13px] flex flex-row items-center gap-1'>
                    <div className='w-2/5 flex'>
                        <div className='w-auto mr-1 sm:mr-6'>
                            <img src={dollaricon} alt="dollar" />
                        </div>
                        <div className='flex-1'>
                            <div className='text-[13px] sm:text-[18px] text-[#000232] font-[600]'>#2949</div>
                            <div className='text-[12px] text-[#00023278] font-[600]'>Amelia Marsha</div>
                        </div>
                    </div>

                    <div className='w-2/5  text-[12px] text-[#87889E] font-[600]'>
                        IPhone 13 pro, Laptop, Laptop bag, Camera, Gopro
                    </div>

                    <div className='w-1/5  flex flex-col items-end'>
                        <div className='text-[#000232] text-[13px] sm:text-[18px] font-600'>1075.00BDT</div>
                        <div className='text-[#00023278] text-[12px] font-600'>30 min ago</div>
                    </div>
                </div>

            </div>
        </div>
    
    );
};

export default Settings;