import React, { useContext, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { CreditCard, MapPin, CheckCircle, Package } from 'lucide-react';
import styles from './Checkout.module.css';

const Checkout = () => {
  const { cart, getPrice, currency, t, clearCart } = useContext(AppContext);
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (getPrice(item.product) * item.quantity), 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSuccess(true);
    clearCart();
    // Redirect home after some time
    setTimeout(() => {
      navigate('/');
    }, 4000);
  };

  if (isSuccess) {
    return (
      <div className={styles.checkoutPage}>
        <div className={styles.successContainer}>
          <CheckCircle size={64} className={styles.successIcon} />
          <h1 className={styles.title}>Order Confirmed!</h1>
          <p className={styles.subtitle}>
            Your luxurious hookah experience is being prepared. We have sent a confirmation email to your address.
          </p>
          <p className={styles.redirectText}>Redirecting to homepage...</p>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className={styles.checkoutPage}>
        <div className={styles.emptyContainer}>
          <Package size={48} className={styles.iconMuted} />
          <h2>Your cart is empty.</h2>
          <button className={styles.submitBtn} onClick={() => navigate('/')}>Return to Shop</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.checkoutPage}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Secure Checkout</h1>
          <p className={styles.subtitle}>Complete your purchase of our premium collection.</p>
        </div>

        <form className={styles.grid} onSubmit={handleSubmit}>
          {/* Left Column: Forms */}
          <div className={styles.formSection}>
            
            {/* Shipping Address */}
            <div className={styles.card}>
              <h2 className={styles.sectionTitle}>
                <MapPin size={24} className={styles.sectionIcon} />
                Shipping Address
              </h2>
              <div className={styles.formGrid}>
                <div className={styles.inputGroup}>
                  <label htmlFor="firstName">First Name</label>
                  <input type="text" id="firstName" required placeholder="John" />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="lastName">Last Name</label>
                  <input type="text" id="lastName" required placeholder="Doe" />
                </div>
                <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                  <label htmlFor="address">Address</label>
                  <input type="text" id="address" required placeholder="123 Luxury Ave, Apt 4B" />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="city">City</label>
                  <input type="text" id="city" required placeholder="Istanbul" />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="postalCode">Postal Code</label>
                  <input type="text" id="postalCode" required placeholder="34000" />
                </div>
              </div>
            </div>

            {/* Payment Details */}
            <div className={styles.card}>
              <h2 className={styles.sectionTitle}>
                <CreditCard size={24} className={styles.sectionIcon} />
                Payment Details
              </h2>
              <div className={styles.formGrid}>
                <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                  <label htmlFor="cardName">Name on Card</label>
                  <input type="text" id="cardName" required placeholder="JOHN DOE" />
                </div>
                <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                  <label htmlFor="cardNumber">Card Number</label>
                  <input type="text" id="cardNumber" maxLength="19" required placeholder="0000 0000 0000 0000" />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="expiry">Expiry (MM/YY)</label>
                  <input type="text" id="expiry" maxLength="5" required placeholder="12/26" />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="cvc">CVC</label>
                  <input type="text" id="cvc" maxLength="4" required placeholder="123" />
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Order Summary */}
          <div className={styles.summarySection}>
            <div className={styles.cardSticky}>
              <h2 className={styles.sectionTitle}>Order Summary</h2>
              
              <div className={styles.summaryItems}>
                {cart.map(item => (
                  <div key={item.product.id} className={styles.summaryItem}>
                    <img src={item.product.image} alt={item.product.name} />
                    <div className={styles.itemInfo}>
                      <span className={styles.itemName}>{item.product.name}</span>
                      <span className={styles.itemQty}>Qty: {item.quantity}</span>
                    </div>
                    <span className={styles.itemPrice}>
                      {(getPrice(item.product) * item.quantity).toLocaleString()} {t('currencySymbol')}
                    </span>
                  </div>
                ))}
              </div>

              <div className={styles.totals}>
                <div className={styles.totalsRow}>
                  <span>Subtotal</span>
                  <span>{getCartTotal().toLocaleString()} {t('currencySymbol')}</span>
                </div>
                <div className={styles.totalsRow}>
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className={`${styles.totalsRow} ${styles.grandTotal}`}>
                  <span>Total</span>
                  <span>{getCartTotal().toLocaleString()} {t('currencySymbol')}</span>
                </div>
              </div>

              <button type="submit" className={styles.submitBtn}>
                Place Order
              </button>
            </div>
          </div>
        </form>

      </div>
    </div>
  );
};

export default Checkout;
