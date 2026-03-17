import React, { useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { X, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react';
import styles from './Cart.module.css';

const Cart = () => {
  const { 
    cart, 
    isCartOpen, 
    setIsCartOpen, 
    removeFromCart, 
    updateQuantity, 
    getPrice, 
    currency, 
    t 
  } = useContext(AppContext);
  
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (getPrice(item.product) * item.quantity), 0);
  };

  return (
    <div className={styles.cartOverlay}>
      <div className={styles.cartBackdrop} onClick={() => setIsCartOpen(false)}></div>
      <div className={styles.cartSidebar}>
        
        <div className={styles.cartHeader}>
          <h3><ShoppingBag size={20} className={styles.titleIcon} /> Shopping Cart</h3>
          <button className={styles.closeBtn} onClick={() => setIsCartOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <div className={styles.cartItems}>
          {cart.length === 0 ? (
            <div className={styles.emptyCart}>
              <ShoppingBag size={48} className={styles.emptyIcon} />
              <p>Your cart is empty.</p>
              <button className={styles.continueBtn} onClick={() => setIsCartOpen(false)}>
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.product.id} className={styles.cartItem}>
                <img src={item.product.image} alt={item.product.name} className={styles.itemImage} />
                
                <div className={styles.itemDetails}>
                  <h4 className={styles.itemName}>{item.product.name}</h4>
                  <p className={styles.itemPrice}>
                    {(getPrice(item.product) * item.quantity).toLocaleString()} {t('currencySymbol')}
                  </p>
                  
                  <div className={styles.quantityControls}>
                    <button onClick={() => updateQuantity(item.product.id, -1)} className={styles.qtyBtn} disabled={item.quantity <= 1}>
                      <Minus size={14} />
                    </button>
                    <span className={styles.qtyValue}>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.product.id, 1)} className={styles.qtyBtn}>
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <button className={styles.removeBtn} onClick={() => removeFromCart(item.product.id)}>
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className={styles.cartFooter}>
            <div className={styles.totalRow}>
              <span>Total</span>
              <span className={styles.totalPrice}>
                {getCartTotal().toLocaleString()} {t('currencySymbol')}
              </span>
            </div>
            <button 
              className={styles.checkoutBtn}
              onClick={() => {
                setIsCartOpen(false);
                navigate('/checkout');
              }}
            >
              Proceed to Checkout
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default Cart;
