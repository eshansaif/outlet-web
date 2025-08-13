
import React, { useEffect, useState } from 'react';

const ExporterProductReportList = React.forwardRef((props, ref) => {
  const { data, filters } = props;
  const { exporter_name, carrier_name, start_date, end_date, stock_type, customer_name } = filters;
  const formattedStartDate = start_date ? new Date(start_date).toLocaleDateString() : 'N/A';
  const formattedEndDate = end_date ? new Date(end_date).toLocaleDateString() : 'N/A';
  const [userData, setUserData] = useState(null);
  useEffect(() => {
    const storedUserData = JSON.parse(localStorage.getItem('user'));
    if (storedUserData) {
      setUserData(storedUserData);
    }
  }, []);
  {console.log("filtered: ", data)}
  let serialNumber = 1;
  const priceLabel = stock_type === 'stock_in' ? 'Purchase Price' : 'Sale Price';

  return (
  <div ref={ref}>
      {userData && (
        <div style={styles.userInfo}>
          <table>
            <tbody>
              <tr>
                <td style={styles.box}><strong>Outlet Name:</strong> {userData.outlet_name || 'N/A'}</td>
              </tr>
              <tr>
                <td style={styles.box}><strong>Address:</strong> {userData.address || 'N/A'}</td>
              </tr>
              <tr>
                <td style={styles.box}><strong>Phone:</strong> {userData.phone || 'N/A'}</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {Object.keys(data).map((brandName) => {
        const showExporterOnTop = stock_type === 'stock_in' && exporter_name;
        const showCarrierOnTop = stock_type === 'stock_in' && carrier_name;
        const showBothOnTop = stock_type === 'stock_in' && exporter_name && carrier_name;
        const showCustomerOnTop = stock_type === 'stock_out' && customer_name;

        return (
          <div key={brandName}>
            <div style={styles.userInfo}>
              {showBothOnTop && (
                <>
                  <p style={styles.p}><strong>Exporter Name:</strong> {exporter_name}</p>
                  <p style={styles.p}><strong>Carrier Name:</strong> {carrier_name}</p>
                </>
              )}

              {!showBothOnTop && showExporterOnTop && (
                <p style={styles.p}><strong>Exporter Name:</strong> {exporter_name}</p>
              )}

              {!showBothOnTop && showCarrierOnTop && (
                <p style={styles.p}><strong>Carrier Name:</strong> {carrier_name}</p>
              )}

              {showCustomerOnTop && (
                <p style={styles.p}><strong>Customer Name:</strong> {customer_name}</p>
              )}

              <p style={styles.p}><strong>Product Name:</strong> {brandName}</p>
            </div>

            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={{ ...styles.th, ...styles.printTh }}>SL No.</th>
                  <th style={{ ...styles.th, ...styles.printTh }}>Transaction Date</th>
                  <th style={{ ...styles.th, ...styles.printTh }}>IMEI</th>
                  <th style={{ ...styles.th, ...styles.printTh }}>{priceLabel}</th>

                  {stock_type === 'stock_in' && !showBothOnTop && (
                    <>
                      <th style={{ ...styles.th, ...styles.printTh }}>Purchase Invoice</th>
                      {!showExporterOnTop && (
                        <th style={{ ...styles.th, ...styles.printTh }}>Exporter</th>
                      )}
                      {!showCarrierOnTop && (
                        <th style={{ ...styles.th, ...styles.printTh }}>Carrier</th>
                      )}
                    </>
                  )}

                  {stock_type === 'stock_in' && showBothOnTop && (
                    <th style={{ ...styles.th, ...styles.printTh }}>Purchase Invoice</th>
                  )}

                  {stock_type === 'stock_out' && !showCustomerOnTop && (
                    <>
                      <th style={{ ...styles.th, ...styles.printTh }}>Sale Invoice</th>
                      <th style={{ ...styles.th, ...styles.printTh }}>Customer</th>
                    </>
                  )}
                  {stock_type === 'stock_out' && showCustomerOnTop && (
                    <>
                      <th style={{ ...styles.th, ...styles.printTh }}>Sale Invoice</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody>
                {data[brandName].map((product, index) => (
                  <tr key={index}>
                    <td style={styles.td}>{serialNumber++}</td>
                    <td style={styles.tdTransactionDate}>{product.date}</td>
                    <td style={styles.td}>{product.imei}</td>
                    <td style={styles.td}>
                      {stock_type === 'stock_in' ? product.purchase_price : product.sale_price}
                    </td>

                    {stock_type === 'stock_in' && !showBothOnTop && (
                      <>
                        <td style={styles.td}>{product.purchase_invoice || 'N/A'}</td>
                        {!showExporterOnTop && (
                          <td style={styles.td}>{product.exporter_name || 'N/A'}</td>
                        )}
                        {!showCarrierOnTop && (
                          <td style={styles.td}>{product.carrier_name || 'N/A'}</td>
                        )}
                      </>
                    )}

                    {stock_type === 'stock_in' && showBothOnTop && (
                      <td style={styles.td}>{product.purchase_invoice || 'N/A'}</td>
                    )}

                    {stock_type === 'stock_out' && !showCustomerOnTop && (
                      <>
                        <td style={styles.td}>{product.sale_invoice || 'N/A'}</td>
                        <td style={styles.td}>{product.customer_name || 'N/A'}</td>
                      </>
                    )}
                    {stock_type === 'stock_out' && showCustomerOnTop && (
                      <>
                        <td style={styles.td}>{product.sale_invoice || 'N/A'}</td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
});

const styles = {
  box: {
    border: '1px solid black',
    padding: '2px',
    fontSize: '12px',
  },
  p: {
    padding: '1px',
    fontSize: '12px',
    display: 'block',
    margin: '0',
  },
  th: {
    border: '1px solid black',
    padding: '5px',
    textAlign: 'center',
    backgroundColor: 'deepskyblue',
    color: 'white',
    fontSize: '12px',
    fontFamily: 'sans-serif',
  },
  td: {
    border: '1px solid black',
    padding: '1px 2px',
    fontSize: '12px',
    textAlign: 'center',
  },
  h2: {
    fontSize: '12px',
  },
  filterInfo: {
    marginBottom: '20px',
    marginTop: '10px',
    fontSize: '12px',
    border: '1px solid black',
    padding: '2px',
    display: 'inline-block',
  },
  tdTransactionDate: {
    border: '1px solid black',
    padding: '1px 2px',
    fontSize: '14px',
    color: '#407BFF',
    margin: '0',
    textAlign: 'center',
    fontWeight: 'bold'
  },
  printTh: {
    backgroundColor: '#407BFF',
    color: 'white',
    WebkitPrintColorAdjust: 'exact',
  },
  table: {
    marginBottom: '30px',
  },
  userInfo: {
    fontSize: '5px',
    border: '1px solid black',
    padding: '2px',
    marginBottom: '20px',
    display: 'inline-block',
  },
};

export default ExporterProductReportList;