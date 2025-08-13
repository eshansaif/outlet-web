// import React from "react";
// import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

// // Define styles
// const styles = StyleSheet.create({
//   page: {
//     paddingVertical: 20,
//     paddingHorizontal: 20,
//     position: "relative",
//   },
//   header: {
//     // marginBottom: 10,
//     marginBottom: 0, // Remove any extra space after header
//     textAlign: "center",
//   },
//   title: {
//     fontSize: 14,
//     fontWeight: "bold",
//     marginBottom: 4,
//   },
//   shopInfo: {
//     fontSize: 10,
//     marginBottom: 10,
//   },
//   divider: {
//     borderBottomWidth: 1,
//     borderBottomColor: "#000",
//     marginVertical: 1,
//     width: "100%",
//   },
//   thickDivider: {
//     borderBottomWidth: 2,
//     borderBottomColor: "#000",
//     marginVertical: 2,
//     width: "100%",
//   },
//   reportTitle: {
//     fontSize: 12,
//     fontWeight: "bold",
//     marginTop: 2,
//     marginBottom: 4,
//   },
//   table: {
//     display: "table",
//     width: "100%",
//     // marginVertical: 10,
//     marginTop: 2, // Ensure table starts immediately after header
//   },
//   tableRow: {
//     flexDirection: "row",
//   },
//   tableColHeader: {
//     paddingVertical: 5,
//     paddingHorizontal: 3,
//     color: "#000232",
//     textAlign: "center",
//     fontSize: 12,
//     fontWeight: "bold",
//     borderWidth: 0.5,
//     borderColor: "#000",
//     backgroundColor: "#E7EBF4",
//   },
//   tableColSl: {
//     flex: 0.2, // Reduced width for SL column
//     paddingVertical: 5,
//     paddingHorizontal: 3,
//     textAlign: "center",
//     fontSize: 10,
//   },
//   tableColDate: {
//     flex: 1,
//     paddingVertical: 5,
//     paddingHorizontal: 3,
//     textAlign: "center",
//     fontSize: 10,
//   },
//   tableColName: {
//     flex: 2.5, // Larger width for Product Name
//     padding: 5,
//     textAlign: "left", // Left-aligned text
//     fontSize: 10,
//   },
//   tableColProduct: {
//     flex: 2.2, // Larger width for Product Name
//     padding: 5,
//     textAlign: "left", // Left-aligned text
//     fontSize: 10,
//   },
//   tableColInvoice: {
//     flex: 0.6, // Smaller width for Invoice column
//     padding: 5,
//     textAlign: "left",
//     fontSize: 10,
//   },
//   tableColImei: {
//     flex: 1, // Smaller width for Customer Name
//     padding: 5,
//     textAlign: "left", // Left-aligned text
//     fontSize: 10,
//   },
//   tableColCustomer: {
//     flex: 1.4, // Reduced width for sales amount
//     padding: 5,
//     textAlign: "left",
//     fontSize: 10,
//   },
//   tableColSalesAmount: {
//     flex: 0.6, // Reduced width for sales amount
//     padding: 5,
//     textAlign: "right",
//     fontSize: 10,
//   },
//   tableRowAlternate: {
//     backgroundColor: "#F5F5F5",
//   },
//   grandTotalRow: {
//     backgroundColor: "#E7EBF4",
//     fontWeight: "bold",
//   },
//   footer: {
//     position: "absolute",
//     bottom: 15,
//     left: 0,
//     right: 0,
//     flexDirection: "row",
//     justifyContent: "space-around",
//     fontSize: 10,
//   },
// });

// // PDF document component
// const MonthlySalesDayCountPDFDocument = ({
//   reports,
//   user,
//   startDate,
//   endDate,
//   dayCount,
//   grandTotal,
//   profitTotal,
// }) => (
//   <Document>
//     <Page style={styles.page} size="A4" orientation="landscape">
//       {/* Header */}
//       <View style={styles.header}>
//         {/* <Text style={styles.title}>
//           {user?.invoice_settings?.shop_name || "N/A"}
//         </Text>
//         <Text style={styles.shopInfo}>{user?.address}</Text> */}
//         {/* <Text style={styles.shopInfo}>Mobile: {user?.phone || "N/A"}</Text> */}

//         <Text style={styles.reportTitle}>
//           Monthly Sales Day Counting Report
//         </Text>
//         <Text style={styles.shopInfo}>
//           ({startDate} to {endDate})
//         </Text>

//         {/* Horizontal Lines */}
//         {/* <View style={styles.thickDivider} /> */}
//         {/* <View style={styles.divider} />
//         <View style={styles.thickDivider} /> */}

//       </View>

//       {/* Table */}
//       <View style={styles.table}>
//         {/* Table Header */}
//         <View style={styles.tableRow}>
//           <Text style={[styles.tableColHeader, styles.tableColSl]}>Sl.</Text>
//           <Text style={[styles.tableColHeader, styles.tableColDate]}>Date</Text>
//           <Text style={[styles.tableColHeader, styles.tableColInvoice]}>Invoice</Text>
//           <Text style={[styles.tableColHeader, styles.tableColCustomer]}>Customer Name</Text>
//           <Text style={[styles.tableColHeader, styles.tableColProduct]}>Product Name</Text>
//           <Text style={[styles.tableColHeader, styles.tableColImei]}>IMEI/Serial</Text>
//           <Text style={[styles.tableColHeader, styles.tableColSalesAmount]}>Amount (BDT)</Text>
//           <Text style={[styles.tableColHeader, styles.tableColSalesAmount]}>Profit (BDT)</Text>
//         </View>

//         {/* Table Body */}
//         {reports.map((report, index) => (
//           <View
//             key={index}
//             style={[
//               styles.tableRow,
//               index % 2 === 0 && styles.tableRowAlternate,
//             ]}
//           >
//             <Text style={styles.tableColSl}>{index + 1}</Text>
//             <Text style={styles.tableColDate}>{report?.date || "N/A"}</Text>
//             <Text style={styles.tableColInvoice}>
//               {report?.invoice_id?.split("-").pop() || "N/A"}
//             </Text>
//             <Text style={styles.tableColCustomer}>
//               {report?.customer_name || "N/A"}
//             </Text>
//             <Text style={styles.tableColName}>{report?.product_name}</Text>
//             <Text style={styles.tableColImei}>{report?.imei || "N/A"}</Text>
//             <Text style={styles.tableColSalesAmount}>{report?.price || 0}</Text>
//             <Text style={styles.tableColSalesAmount}>{(report?.price || 0) - (report?.purchase_price || 0)}</Text>
//           </View>
//         ))}

//         {/* Grand Total Row */}
//         <View style={[styles.tableRow, styles.grandTotalRow]}>
//           <Text style={styles.tableColSl}></Text>
//           <Text style={styles.tableColDate}>{dayCount || 0} Day(s)</Text>
//           <Text style={styles.tableColName}>Grand Total</Text>
//           <Text style={styles.tableColInvoice}></Text>
//           <Text style={styles.tableColCustomer}></Text>
//           <Text style={styles.tableColCustomer}></Text>
//           <Text style={styles.tableColSalesAmount}>{grandTotal || 0}</Text>
//           <Text style={styles.tableColSalesAmount}>{profitTotal || 0}</Text>
//         </View>
//       </View>

//       {/* Footer */}
//       <View style={styles.footer}>
//         <Text>Prepared by</Text>
//         <Text>Checked/Recommended by</Text>
//         <Text>Authorized by</Text>
//       </View>
//     </Page>
//   </Document>
// );

// export default MonthlySalesDayCountPDFDocument;

// import React from "react";
// import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

// // Define styles
// const styles = StyleSheet.create({
//   page: {
//     paddingVertical: 20,
//     paddingHorizontal: 20,
//     position: "relative",
//   },
//   header: {
//     marginBottom: 0,
//     textAlign: "center",
//   },
//     divider: {
//     borderBottomWidth: 1,
//     borderBottomColor: "#000",
//     marginVertical: 1,
//     width: "100%",
//   },
//     title: {
//     fontSize: 14,
//     fontWeight: "bold",
//     marginBottom: 4,
//   },
//   shopInfo: {
//     fontSize: 10,
//     // marginBottom: 10,
//   },
//   thickDivider: {
//     borderBottomWidth: 2,
//     borderBottomColor: "#000",
//     marginVertical: 2,
//     width: "100%",
//   },
//   reportTitle: {
//     fontSize: 12,
//     fontWeight: "bold",
//     marginTop: 2,
//     marginBottom: 4,
//   },

//   table: {
//     display: "table",
//     width: "100%",
//     marginTop: 2,
//     borderWidth: 1,
//     borderColor: "#000",
//   },
//   tableRow: {
//     flexDirection: "row",
//     borderBottomWidth: 0.5,
//     borderColor: "#000",
//   },
//   tableColHeader: {
//     paddingVertical: 5,
//     paddingHorizontal: 3,
//     color: "#000232",
//     textAlign: "center",
//     fontSize: 10,
//     fontWeight: "bold",
//     // borderWidth: 1,
//     // borderColor: "#000",
//     backgroundColor: "#E7EBF4",
//   },
//   tableCol: {
//     padding: 5,
//     textAlign: "center",
//     fontSize: 10,
//     borderWidth: 0.5,
//     borderColor: "#000",
//   },
//   tableColSl: { flex: 0.8 },
//   tableColDate: { flex: 1.5 },
//   tableColInvoice: { flex: 1 },
//   tableColGrandTotal: { flex: 4.8 },
//   tableColCustomer: { flex: 2 },
//   tableColProduct: { flex: 2.5 },
//   tableColImei: { flex: 1.8 },
//   tableColSalesAmount: { flex: 1 },
//   tableRowAlternate: {
//     backgroundColor: "#F5F5F5",
//   },
//   grandTotalRow: {
//     backgroundColor: "#E7EBF4",
//     fontWeight: "bold",
//   },
//   footer: {
//     position: "absolute",
//     bottom: 15,
//     left: 0,
//     right: 0,
//     flexDirection: "row",
//     justifyContent: "space-around",
//     fontSize: 10,
//   },
// });

// // PDF document component
// const MonthlySalesDayCountPDFDocument = ({ reports, startDate, endDate, dayCount, grandTotal, profitTotal }) => (
//   <Document>
//     <Page style={styles.page} size="A4" orientation="landscape">
//       {/* Header */}
//       <View style={styles.header}>
//         <Text style={styles.reportTitle}>Monthly Sales Day Counting Report</Text>
//         <Text style={styles.shopInfo}>({startDate} to {endDate})</Text>
//       </View>

//            {/* Horizontal Lines */}
//         {/* <View style={styles.thickDivider} />
//          <View style={styles.divider} /> */}
//         {/* <View style={styles.thickDivider} /> */}

//       {/* Table */}
//       <View style={styles.table}>
//         {/* Table Header */}
//         <View style={styles.tableRow}>
//           <Text style={[styles.tableColHeader, styles.tableColSl]}>Sl.</Text>
//           <Text style={[styles.tableColHeader, styles.tableColDate]}>Date</Text>
//           <Text style={[styles.tableColHeader, styles.tableColInvoice]}>Invoice</Text>
//           <Text style={[styles.tableColHeader, styles.tableColCustomer]}>Customer Name</Text>
//           <Text style={[styles.tableColHeader, styles.tableColProduct]}>Product Name</Text>
//           <Text style={[styles.tableColHeader, styles.tableColImei]}>IMEI/Serial</Text>
//           <Text style={[styles.tableColHeader, styles.tableColSalesAmount]}>Amount</Text>
//           <Text style={[styles.tableColHeader, styles.tableColSalesAmount]}>Profit</Text>
//         </View>

//         {/* Table Body */}
//         {reports.map((report, index) => (
//           <View key={index} style={[styles.tableRow, index % 2 === 0 && styles.tableRowAlternate]}>
//             <Text style={[styles.tableCol, styles.tableColSl]}>{index + 1}</Text>
//             <Text style={[styles.tableCol, styles.tableColDate]}>{report?.date || "N/A"}</Text>
//             <Text style={[styles.tableCol, styles.tableColInvoice]}>{report?.invoice_id?.split("-").pop() || "N/A"}</Text>
//             <Text style={[styles.tableCol, styles.tableColCustomer]}>{report?.customer_name || "N/A"}</Text>
//             <Text style={[styles.tableCol, styles.tableColProduct]}>{report?.product_name || "N/A"}</Text>
//             <Text style={[styles.tableCol, styles.tableColImei]}>{report?.imei || "N/A"}</Text>
//             <Text style={[styles.tableCol, styles.tableColSalesAmount]}>{report?.price || 0}</Text>
//             <Text style={[styles.tableCol, styles.tableColSalesAmount]}>{(report?.price || 0) - (report?.purchase_price || 0)}</Text>
//           </View>
//         ))}

//         {/* Grand Total Row */}
//         <View style={[styles.tableRow, styles.grandTotalRow]}>
//           <Text style={[styles.tableCol, styles.tableColSl]}></Text>
//           <Text style={[styles.tableCol, styles.tableColDate]}>{dayCount || 0} Day(s)</Text>
//           <Text style={[styles.tableCol, styles.tableColProduct]}>Grand Total</Text>
//           <Text style={[styles.tableCol, styles.tableColGrandTotal]}></Text>
//           {/* <Text style={[styles.tableCol, styles.tableColCustomerGrandTotal]}></Text>
//           <Text style={[styles.tableCol, styles.tableColImeiGrandTotal]}></Text> */}
//           <Text style={[styles.tableCol, styles.tableColSalesAmount]}>{grandTotal || 0}</Text>
//           <Text style={[styles.tableCol, styles.tableColSalesAmount]}>{profitTotal || 0}</Text>
//         </View>
//       </View>

//       {/* Footer */}
//       <View style={styles.footer}>
//         <Text>Prepared by</Text>
//         <Text>Checked/Recommended by</Text>
//         <Text>Authorized by</Text>
//       </View>
//     </Page>
//   </Document>
// );

// export default MonthlySalesDayCountPDFDocument;

import React from "react";
import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: { paddingVertical: 20, paddingHorizontal: 20, position: "relative" },
  header: { marginBottom: 0, textAlign: "center" },
  reportTitle: { fontSize: 12, fontWeight: "bold", marginTop: 2, marginBottom: 4 },
  shopInfo: { fontSize: 10 },
  table: { display: "table", width: "100%", marginTop: 2, borderWidth: 1, borderColor: "#000" },
  tableRow: { flexDirection: "row", borderBottomWidth: 0.5, borderColor: "#000" },
  tableColHeader: {
    paddingVertical: 5,
    paddingHorizontal: 3,
    color: "#000232",
    textAlign: "center",
    fontSize: 10,
    fontWeight: "bold",
    backgroundColor: "#E7EBF4",
  },
  tableCol: { padding: 5, textAlign: "center", fontSize: 10, borderWidth: 0.5, borderColor: "#000" },
  tableColGrandTotal: { padding: 5, textAlign: "center", fontSize: 10 },
  tableColSl: { flex: 0.3 },
  tableColDate: { flex: 1 },
  tableColInvoice: { flex: 0.8 },
  tableColCustomer: { flex: 2 },
  tableColProduct: { flex: 2.5 },
  tableColImei: { flex: 1.6 },
  tableColSalesAmount: { flex: 1 },
  tableRowAlternate: { backgroundColor: "#F5F5F5" },
  grandTotalRow: { backgroundColor: "#E7EBF4", fontWeight: "bold" },
  footer: {
    position: "absolute",
    bottom: 15,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-around",
    fontSize: 10,
  },
});

const ROWS_PER_PAGE = 30; // ✅ adjust based on layout

const TableHeader = () => (
  <View style={styles.tableRow}>
    <Text style={[styles.tableColHeader, styles.tableColSl]}>Sl.</Text>
    <Text style={[styles.tableColHeader, styles.tableColDate]}>Date</Text>
    <Text style={[styles.tableColHeader, styles.tableColInvoice]}>Invoice</Text>
    <Text style={[styles.tableColHeader, styles.tableColCustomer]}>Customer Name</Text>
    <Text style={[styles.tableColHeader, styles.tableColCustomer]}>Order Type</Text>
    <Text style={[styles.tableColHeader, styles.tableColProduct]}>Product Name</Text>
    <Text style={[styles.tableColHeader, styles.tableColImei]}>IMEI/Serial</Text>
    <Text style={[styles.tableColHeader, styles.tableColSalesAmount]}>Amount (BDT)</Text>
    <Text style={[styles.tableColHeader, styles.tableColSalesAmount]}>Profit (BDT)</Text>
  </View>
);

const MonthlySalesDayCountPDFDocument = ({
  reports,
  startDate,
  endDate,
  dayCount,
  grandTotal,
  profitTotal,
}) => {
  const totalPages = Math.ceil(reports.length / ROWS_PER_PAGE);

  return (
    <Document>
      {Array.from({ length: totalPages }).map((_, pageIndex) => {
        const pageData = reports.slice(
          pageIndex * ROWS_PER_PAGE,
          (pageIndex + 1) * ROWS_PER_PAGE
        );

        return (
          <Page key={pageIndex} style={styles.page} size="A4" orientation="landscape">
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.reportTitle}>Monthly Sales Day Counting Report</Text>
              <Text style={styles.shopInfo}>({startDate} to {endDate})</Text>
              <Text>Page {pageIndex + 1} of {totalPages}</Text>
            </View>

            {/* Table */}
            <View style={styles.table}>
              <TableHeader />

              {pageData.map((report, index) => (
                <View
                  key={index}
                  style={[styles.tableRow, index % 2 === 0 && styles.tableRowAlternate]}
                >
                  <Text style={[styles.tableCol, styles.tableColSl]}>
                    {pageIndex * ROWS_PER_PAGE + index + 1}
                  </Text>
                  <Text style={[styles.tableCol, styles.tableColDate]}>
                    {report?.date || "N/A"}
                  </Text>
                  <Text style={[styles.tableCol, styles.tableColInvoice]}>
                    {report?.invoice_id?.split("-").pop() || "N/A"}
                  </Text>
                  <Text style={[styles.tableCol, styles.tableColCustomer]}>
                    {report?.customer_name || "N/A"}
                  </Text>
                  <Text style={[styles.tableCol, styles.tableColCustomer]}>
                    {report?.order_type === 1 ? "Shop" : "Online"}
                  </Text>
                  <Text style={[styles.tableCol, styles.tableColProduct]}>
                    {report?.product_name || "N/A"}
                  </Text>
                  <Text style={[styles.tableCol, styles.tableColImei]}>
                    {report?.imei || "N/A"}
                  </Text>
                  <Text style={[styles.tableCol, styles.tableColSalesAmount]}>
                    {Number(report?.price || 0).toFixed(2)}
                  </Text>
                  <Text style={[styles.tableCol, styles.tableColSalesAmount]}>
                    {Number(
                      ((report?.price || 0) - (report?.purchase_price || 0)) *
                        (report?.qty || 0)
                    ).toFixed(2)}
                  </Text>
                </View>
              ))}

              {/* Show Grand Total only on Last Page */}
              {pageIndex === totalPages - 1 && (
                <View style={[styles.tableRow, styles.grandTotalRow]}>
                  <Text style={[styles.tableColGrandTotal, styles.tableColSl]}></Text>
                  <Text style={[styles.tableCol, styles.tableColDate]}>
                    {dayCount || 0} Day(s)
                  </Text>
                  <Text style={[styles.tableColGrandTotal, styles.tableColProduct]}>
                    Grand Total
                  </Text>
                  <Text style={[styles.tableColGrandTotal, styles.tableColInvoice]}></Text>
                  <Text style={[styles.tableColGrandTotal, styles.tableColCustomer]}></Text>
                  <Text style={[styles.tableColGrandTotal, styles.tableColImei]}></Text>
                  <Text style={[styles.tableColGrandTotal, styles.tableColSalesAmount]}>
                    {grandTotal || 0}
                  </Text>
                  <Text style={[styles.tableColGrandTotal, styles.tableColSalesAmount]}>
                    {profitTotal || 0}
                  </Text>
                </View>
              )}
            </View>

            {/* Footer */}
            <View style={styles.footer}>
              <Text>Prepared by</Text>
              <Text>Checked/Recommended by</Text>
              <Text>Authorized by</Text>
            </View>
          </Page>
        );
      })}
    </Document>
  );
};

export default MonthlySalesDayCountPDFDocument;
