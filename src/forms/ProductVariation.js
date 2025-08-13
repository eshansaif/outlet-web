import axios from 'axios';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { BiSave } from 'react-icons/bi';
import { useNavigate } from 'react-router-dom';
import TextArea from '../components/products/productsadd/TextArea';
import ImageUploader from './ImageUploader';
import ImageUploader2 from './ImageUploader2';
import Input from './Input';
import SelectBox from './Select';

import { AppContext } from '../context/context';
import QRCode from 'react-qr-code';

const ProductVariation = (props) => {
    const {
      discountType,
      id,
      handleChangeVariants,
      handleAddProductMore,
      handleDeleteProductMore,
      handleImageChange,
      variantsData,
      isEditMode,
    } = props;
    const productVariationRef = useRef(null);
    const fadeInKeyframes = {
        from: {
            opacity: 0,
            transform: 'translateX(-20px)', // Optional: You can add a slight vertical translation effect
        },
        to: {
            opacity: 1,
            transform: 'translateX(0)',
        },
    };

    // Inline styles for animation
    const animationStyle = {
        animation: 'fadeIn 1s ease-out', // Adjust the duration and timing function as needed
        animationName: fadeInKeyframes,
    };
    useEffect(() => {
        if (productVariationRef.current) {
            productVariationRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [productVariationRef]);
    return (
        <div ref={productVariationRef} className='border border-gray-500 p-2 m-2 rounded-md' style={animationStyle}>

            <div className='flex justify-between items-center'>
                <p className='text-[#2D3748] text-[24px] leading-3 font-semibold mt-3 '>Product Variations</p>
                <div className='flex gap-2 text-right items-center mt-3'>
                    <button id="productAddMore" className='text-white bg-[#034AFF] pl-2 pr-2 rounded-[5px] pt-1 pb-1' onClick={() => handleAddProductMore()}>ADD</button>
                    <button id="deleteProductMore" className='text-white bg-[#FF0303] pl-2 pr-2 rounded-[5px] pt-1 pb-1' onClick={() => handleDeleteProductMore()}>Delete</button>
                </div>
            </div>
            <div className='mt-5'>
                <div className='flex flex-col gap-2 md:flex-row justify-between relative'>
                    <div className='w-full xl:w-[55%] flex flex-col gap-2 '>
                        <div>
                            <Input
                                label="Name*"
                                placeholder={"Product Name"}
                                name="name"
                                value={variantsData?.name}
                                onChange={(e) => handleChangeVariants(e, id)} // Pass the index as 0 for the first variant
                            ></Input>
                        </div>
                        <div className='flex justify-between items-center gap-3'>
                            <div className='flex-1'>
                                <Input
                                    label="IMEI/Serial No*"
                                    placeholder={"IMEI/Serial No."}
                                    name="serial"
                                    value={variantsData?.serial}
                                    onChange={(e) => handleChangeVariants(e, id)}
                                ></Input>
                            </div>
                            <div className="w-[50px]">
                                <QRCode className="w-full object-contain" value="" size={100} />
                            </div>
                        </div>
                        <div>
                            <Input
                                label={"Purchase Price"}
                                name="purchase_price"
                                placeholder={"0.00"}
                                value={variantsData?.purchase_price}
                                onChange={(e) => handleChangeVariants(e, id)}
                            ></Input>
                        </div>
                        <div>
                            <Input
                                label={"Retails Price"}
                                name="retails_price"
                                placeholder={"0.00"}
                                value={variantsData?.retails_price}
                                onChange={(e) => handleChangeVariants(e, id)}
                            ></Input>
                        </div>

                    </div>
                    <div className='w-full md:w-[45%] flex flex-col md:flex-row gap-2'>
                        <div className='w-full sm:w-[65%] h-[80%] '>
                            {/* {formErrors && formErrors?.image_path ? <p className="error-message text-red-500">{formErrors?.image_path}</p> : null} */}
                            <ImageUploader
                                name={"image_path"}
                                isBig={true}
                                //onChange={(files) => handleImageChange("image_path", files)}
                                onChange={(files) => handleImageChange(files, "image_path", id)} // Pass the id parameter to the handleImageChange function
                                image={isEditMode ? variantsData?.image_path : null}
                            ></ImageUploader>
                        </div>
                        <div className='w-full sm:w-[35%] felx flex-col'>
                            <div className='mb-2 h-[39%] '>
                                <ImageUploader2
                                    name={"image_path1"}
                                    isBig={true}
                                    onChange={(files) => handleImageChange(files, "image_path1", id)}
                                    image={isEditMode ? variantsData?.image_path1 : null}
                                ></ImageUploader2>
                            </div>
                            <div className='h-[39%]'>
                                <ImageUploader2
                                    name={"image_path2"}
                                    isBig={true}
                                    onChange={(files) => handleImageChange(files, "image_path2", id)}
                                    image={isEditMode ? variantsData?.image_path2 : null}
                                ></ImageUploader2>
                            </div>
                        </div>
                    </div>
                </div>
                <div>
                    <div>
                        <Input
                            label={"Wholesale Price"}
                            name="wholesale_price"
                            placeholder={"0.00"}
                            value={variantsData?.wholesale_price}
                            onChange={(e) => handleChangeVariants(e, id)}
                        ></Input>
                    </div>
                    <div className='flex justify-between gap-3 mt-3'>
                        <div className='flex-1'>
                            <Input
                                name={"quantity"}
                                label="Quantity"
                                placeholder={"10000"}
                                value={variantsData?.quantity}
                                onChange={(e) => handleChangeVariants(e, id)}
                            ></Input>
                        </div>
                        <div className='flex-1'>
                            <Input
                                name={"color"}
                                label="color"
                                placeholder={"Choose your color"}
                                value={variantsData?.color}
                                onChange={(e) => handleChangeVariants(e, id)}
                            ></Input>
                        </div>
                    </div>
                    <div className='flex justify-between gap-3 mt-3'>
                        <div className='flex-1'>
                            <Input
                                name={"others"}
                                label="Storage/Others"
                                placeholder={"storage/others"}
                                value={variantsData?.others}
                                onChange={(e) => handleChangeVariants(e, id)}
                            ></Input>
                        </div>
                        <div className='flex-1'>
                            <Input
                                name={"warrenty"}
                                label="Warrenty Days"
                                placeholder={"Warrenty Days"}
                                value={variantsData?.warrenty}
                                onChange={(e) => handleChangeVariants(e, id)}
                            ></Input>
                        </div>
                    </div>
                    <div className='flex justify-between gap-3 mt-3'>
                        <div className="flex-1 relative">
                            <select
                                name="discount_type"
                                value={variantsData?.discount_type}
                                onChange={(e) => handleChangeVariants(e, id)}
                                className="select w-full text-[#102048] font-normal placeholder:text-[#91919F] bg-transparent outline-none pl-[15px]  text-sm rounded-[10px] border border-[#C1CFEF] focus:outline-none"
                                style={{ maxHeight: '300px', overflowY: 'scroll' }}
                            >
                                <option disabled=""> Select Discount Type</option>
                                {discountType.map((item, index) => (
                                  <option key={index} value={item}>
                                    {item}
                                  </option>
                                ))}

                            </select>
                            <label className="absolute font-lato test-xs text-[#102048] -top-[14px] left-[12px] bg-[#F3F6FD] font-semibold">
                                Discount Type
                            </label>
                        </div>
                        <div className='flex-1'>
                            <Input
                                name={"discount"}
                                label="Discount"
                                placeholder={"0.00"}
                                value={variantsData?.discount}
                                onChange={(e) => handleChangeVariants(e, id)}
                            ></Input>
                        </div>

                    </div>

                    <div className='mt-3'>
                        <TextArea
                            label={"Description & Features"}
                            name={"description"}
                            placeholder={"Product Description & Features..."}
                            value={variantsData?.description}
                            onChange={(e) => handleChangeVariants(e, id)}
                        ></TextArea>
                    </div>


                </div>
            </div>
        </div>
    );
};

export default ProductVariation;