import React from "react";
import { PayPalButtons, usePayPalScriptReducer } from "@paypal/react-paypal-js";
import './Payment.css';

const Payment = () => {
  const [{ isPending, isRejected }] = usePayPalScriptReducer();

  const saved = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('bms_booking_summary') || 'null') : null;
  const amountValue = (saved && (saved.total || saved.totalAmount)) ? String(saved.total || saved.totalAmount) : '100.00';

  if (isPending) {
    return (
      <div className="payment-page">
        <div style={{padding:'48px 0', textAlign:'center'}}>
          <h2 style={{fontSize:22,fontWeight:700}}>BookMyShow Payment</h2>
          <p style={{color:'#64748b'}}>Loading PayPal gateway...</p>
        </div>
      </div>
    );
  }

  if (isRejected) {
    return (
      <div className="payment-page">
        <div style={{padding:'48px 0', textAlign:'center'}}>
          <h2 style={{fontSize:22,fontWeight:700}}>BookMyShow Payment</h2>
          <p style={{color:'#dc2626'}}>PayPal could not be loaded. Please try again in a moment.</p>
        </div>
      </div>
    );
  } 

  return (
    <div className="payment-page">
      <h2 style={{fontSize:24,fontWeight:800,marginBottom:12}}>BookMyShow Payment</h2>

      <div className="payment-card">
        <div className="payment-left">
          <div style={{marginBottom:12,fontSize:14,color:'#64748b'}}>Pay with</div>
          <div style={{background:'#fff',padding:18,borderRadius:10,border:'1px solid #e6edf3'}}>
            <PayPalButtons
              style={{ layout: "vertical", color: "blue", shape: "rect", label: "paypal" }}
              createOrder={(data, actions) => {
                return actions.order.create({
                  purchase_units: [
                    {
                      amount: {
                        value: amountValue,
                        currency_code: "USD",
                      },
                    },
                  ],
                });
              }}
              onApprove={(data, actions) => {
                return actions.order.capture().then((details) => {
                  alert(`Payment Successful! Thank you ${details.payer.name.given_name}`);
                  console.log(details);
                });
              }}
              onError={(err) => {
                console.error(err);
                alert("Payment Failed");
              }}
            />
          </div>
        </div>

        <aside className="payment-right">
          <div className="payment-summary-title">Order Summary</div>
          <div className="payment-summary-amount">₹{amountValue}</div>
          <div className="payment-meta">{saved?.movie?.title || 'Movie'} • {saved?.show?.showTime || ''}</div>
          <div className="payment-meta">Seats: {saved?.seats ? saved.seats.join(', ') : '—'}</div>
          <div className="payment-cta-note">You will be redirected to PayPal to complete the payment.</div>
        </aside>
      </div>
    </div>
  );
};

export default Payment;