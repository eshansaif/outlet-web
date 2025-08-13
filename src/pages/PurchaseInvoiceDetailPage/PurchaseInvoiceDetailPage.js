import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from 'react-router-dom';
import { AppContext } from "../../context/context";
import ContentLayout from '../../layout/ContentLayout';
import { post } from "../../services/apiService";
import PurchaseInvoiceDetail from './PurchaseInvoiceDetail';
import { scrollUp } from "../../utils/Common";


const PurchaseInvoiceDetailPage = () => {
  const { id } = useParams(); // Get the id parameter from the URL
  const {
      state
  } = useContext(AppContext);
  const { invoiceSetting } = state;
  const currentUser = state.currentUser
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const invoice = {
    logo: "https://example.com/logo.png",
    name: "Acme Corporation",
    number: "INV-12345",
    date: "2023-10-04",
    created_at: "2023-10-04",
    invoice_id: "INV-12345",
    customer_name: "John Doe",
    customer_phone: "123213123",
    purchase_details: [
      {
        id: 1,
        name: "Widget A",
        qty: 2,
        price: 10,
        total: 20,
        product_info: {
          name: "Widget A",
          price: 10
        },
        product_imei: {
          imei: 12344
        }
      },
      {
        id: 2,
        name: "Widget B",
        qty: 1,
        price: 50,
        total: 50,
        product_info: {
          name: "Widget B",
          price: 50
        },
        product_imei: {
          imei: 12344
        }
      },
      {
        id: 3,
        name: "Widget C",
        qty: 1,
        price: 100,
        total: 100,
        product_info: {
          name: "Widget C",
          price: 100
        },
        product_imei: {
          imei: 12344
        }
      }
    ],
    sub_total: 170,
    tax: 25.5,
    paid_amount: 195.5,
    vat: 15
  };
  const [invoiceData, setInvoiceData] = useState(invoice);

  useEffect(() => {
      // Fetch invoice data based on the ID and populate
      fetchInvoiceData(id);
  }, [id]);

  const fetchInvoiceData = (invoiceId) => {
    // Make an API request to fetch product data by ID
    // Once data is retrieved, update the form fields with the data
    post("purchase-invoice-details", { 'invoice_id': invoiceId }, token)
      .then((response) => {
        const invoiceData = response.data; // Replace with your API response data
        console.log(response.data);

        setInvoiceData(invoiceData);
      })
      .catch((error) => {
        console.log(error);
        if (error?.response?.status === 401) {
          localStorage.clear();
          localStorage.setItem('token', false);
          // Clear session and local storage
          localStorage.setItem('isPinVerify', false);

          navigate('/login');
          // Navigate to the '/login' route
        }
      });
  };

//scroll up
useEffect(()=>{
  scrollUp()
},[])
  return (
    <>
      <ContentLayout>
        <div className="main-content">
          <div className="RecentOrdersTable-container flex flex-col w-full">
            {/* {console.log("invoice Setting", invoiceSetting, "invoicedata", invoiceData, "purchase_id", invoiceData.purchase_id)} */}
            { invoiceSetting && invoiceData && invoiceData.invoice_id && (
              <PurchaseInvoiceDetail currentUser={currentUser} invoice={invoiceData} invoiceSetting={invoiceSetting} />
            )}

          </div>
        </div>
      </ContentLayout>
    </>
  );
};


export default PurchaseInvoiceDetailPage