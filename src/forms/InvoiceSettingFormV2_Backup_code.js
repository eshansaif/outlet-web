// {/* __________________________________________NOt NEEDED_________________________________________________ */}
// <div className="flex flex-col sm:flex-row gap-3 mb-3">
// <div className="flex-1">
//   <Field name="name_authority">
//     {({ input, meta }) => (
//       <>
//         <input
//           {...input}
//           type="text"
//           placeholder="Name Authority"
//           className="w-full h-[50px] rounded-[16px] px-3 focus:outline-none bg-[#FFF] text-[#91919F] placeholder:text-[#91919F]"
//         />
//         {meta.touched && meta.error && (
//           <div className="warning-message">{meta.error}</div>
//         )}
//       </>
//     )}
//   </Field>
// </div>

// <div className="flex-1">
//   {/* Select Field */}
//   <Field
//     name="currency_id"
//     component="select"
//     className="w-full bg-[#FFF] rounded-[16px] px-3 py-[14px] focus:outline-none customSelect"
//   >
//     <option className="text-blue-500" disabled value="">
//       Select Currency
//     </option>
//     {currency.map((item, index) => (
//       <option
//         className="text-blue-500"
//         key={index}
//         value={item.id}
//       >
//         {item.name}
//       </option>
//     ))}
//   </Field>
// </div>
// </div>

// <div className="flex flex-col sm:flex-row gap-3 mb-3">
// <div className="flex-1">
//   <Field
//     name="watermark_type"
//     component="select"
//     //onChange={handleSelectChange}
//     parse={(value) => {
//       // Do something with the selected value if needed
//       handleSelectChange({ target: { value } });
//       return value;
//     }}
//     initialValue={selectedValue}
//     className="w-full bg-[#FFF] rounded-[16px] px-3 py-[14px] focus:outline-none customSelect"
//   >
//     {/* <option className='text-blue-500' disabled value="">
//       Select Watermark Type
//     </option> */}
//     <option
//       className="text-blue-500 text-[14px]"
//       value="text"
//     >
//       Watermark Text
//     </option>
//     {/* <option className="text-blue-500 text-[14px]" value="Logo">
//       Watermark Image
//     </option> */}
//   </Field>
// </div>

// <div className="flex-1">
//   <Field name="watermark_text">
//     {({ input, meta }) => (
//       <>
//         {/* {selectedValue !== 'Logo' && ( */}
//         <div id="inputText">
//           <input
//             {...input}
//             type="text"
//             placeholder="Text Watermark"
//             className="w-full h-[50px] rounded-[16px] px-3 focus:outline-none bg-[#FFF] text-[#91919F] placeholder:text-[#91919F]"
//           />
//           {/* {meta.touched && meta.error && (
//               <div className="warning-message">
//                 {meta.error}
//               </div>

//             )} */}
//         </div>
//         {/* )} */}
//         {/* {selectedValue === 'Logo' && (
//           <div id="imageUploader2" className="mb-3">
//             <ImageUploader2
//               name={"watermark_text"}
//               isBig={true}
//               //onChange={(files) => handleWatermarkImageChange("image_path", files)}
//               onChange={handleWatermarkImageChange}
//               image={watermarkFile ? watermarkFile : null}
//             />
//           </div>
//         )} */}
//       </>
//     )}
//   </Field>
// </div>
// </div>
// <div className="flex flex-col sm:flex-row gap-3 mb-3">
// <div className="flex-1">
//   <Field name="vat">
//     {({ input, meta }) => (
//       <>
//         <input
//           {...input}
//           type="number"
//           placeholder="Vat In Parcentage"
//           className="w-full h-[50px] rounded-[16px] px-3 focus:outline-none bg-[#FFF] text-[#91919F] placeholder:text-[#91919F]"
//         />
//       </>
//     )}
//   </Field>
// </div>
// <div className="flex-1">
//   <Field name="tax">
//     {({ input, meta }) => (
//       <>
//         <input
//           {...input}
//           type="number"
//           placeholder="Tax In Parcentage"
//           className="w-full h-[50px] rounded-[16px] px-3 focus:outline-none bg-[#FFF] text-[#91919F] placeholder:text-[#91919F]"
//         />
//       </>
//     )}
//   </Field>
// </div>
// </div>
// {/* mobile number */}
// <div className="flex mb-3">
// <Field name="mobile_number">
//   {({ input, meta }) => (
//     <>
//       <input
//         {...input}
//         type="text"
//         placeholder="Mobile Number"
//         className="w-full h-[50px] rounded-[16px] px-3 focus:outline-none bg-[#FFF] text-[#91919F] placeholder:text-[#91919F]"
//       />
//     </>
//   )}
// </Field>
// </div>
// {/* social link,website */}
// <div className="flex flex-col sm:flex-row gap-3 mb-3">
// <div className="flex-1">
//   <Field name="social_link">
//     {({ input, meta }) => (
//       <>
//         <input
//           {...input}
//           type="text"
//           placeholder="Social Link"
//           className="w-full h-[50px] rounded-[16px] px-3 focus:outline-none bg-[#FFF] text-[#91919F] placeholder:text-[#91919F]"
//         />
//       </>
//     )}
//   </Field>
// </div>

// <div className="flex-1">
//   <Field name="web_address">
//     {({ input, meta }) => (
//       <>
//         <input
//           {...input}
//           type="text"
//           placeholder="Web Address"
//           className="w-full h-[50px] rounded-[16px] px-3 focus:outline-none bg-[#FFF] text-[#91919F] placeholder:text-[#91919F]"
//         />
//       </>
//     )}
//   </Field>
// </div>
// </div>

// {/* sale condition */}
// <div className="mb-2">
// <p className="font-nunito text-[14px] text-[#102048]    px-3 py-1 font-semibold">
//   Sale Condition
// </p>
// <div className="">
//   {/* Other form fields */}
//   <Field
//     name="sale_condition"
//     initialValue={
//       props.initialValues?.invoiceSetting?.sale_condition
//     }
//     render={({ input, meta }) => (
//       <TextArea
//         name={input.name}
//         value={input.value}
//         onChange={input.onChange}
//         placeholder="Sale Condition"
//         label={false}
//         className="w-full rounded-[16px] min-h-[120px] px-3 py-2 focus:outline-none bg-[#FFF] text-[#91919F] placeholder:text-[#91919F]"
//       />
//     )}
//   />
// </div>
// </div>

// {/* purchase condition */}
// <div className="mb-2">
// <p className="font-nunito text-[14px] text-[#102048]    px-3 py-1 font-semibold">
//   Purchase Condition
// </p>
// <div className="">
//   {/* Other form fields */}
//   <Field
//     name="purchase_condition"
//     initialValue={
//       props.initialValues?.invoiceSetting?.purchase_condition
//     }
//     render={({ input, meta }) => (
//       <TextArea
//         name={input.name}
//         value={input.value}
//         onChange={input.onChange}
//         placeholder="Purchase Condition"
//         label={false}
//         className="w-full rounded-[16px] min-h-[120px] px-3 py-2 focus:outline-none bg-[#FFF] text-[#91919F] placeholder:text-[#91919F]"
//       />
//     )}
//   />
// </div>
// </div>

// {/* wholsesale condition */}
// <div className="mb-3">
// <p className="font-nunito text-[14px] text-[#102048]    px-3 py-1 font-semibold">
//   Wholesale Condition
// </p>
// <div className="">
//   {/* Other form fields */}
//   <Field
//     name="wholesale_condition"
//     initialValue={
//       props.initialValues?.invoiceSetting?.wholesale_condition
//     }
//     render={({ input, meta }) => (
//       <TextArea
//         name={input.name}
//         value={input.value}
//         onChange={input.onChange}
//         placeholder="Wholesale Condition"
//         label={false}
//         className="w-full rounded-[16px] min-h-[120px] px-3 py-2 focus:outline-none bg-[#FFF] text-[#91919F] placeholder:text-[#91919F]"
//       />
//     )}
//   />
// </div>
// </div>