import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import { Globe, ShoppingBag, Menu, Moon, Sun } from 'lucide-react';
import styles from './Navbar.module.css';

const Navbar = () => {
  const { t, region, setRegion, language, setLanguage, theme, toggleTheme, cart, setIsCartOpen } = useContext(AppContext);
  
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <Link to="/">ROYAL HOOKAH</Link>
        </div>

        <div className={styles.menuLinks}>
          <Link to="/" className={styles.link}>{t('home')}</Link>
          <Link to="/" className={styles.link}>{t('products')}</Link>
          <Link to="/about" className={styles.link}>{t('about')}</Link>
        </div>

        <div className={styles.actions}>
          <div className={styles.regionSelector}>
            <Globe size={18} />
            <select 
              className={styles.select} 
              value={region || 'TR'} 
              onChange={(e) => setRegion(e.target.value)}
            >
              <option value="TR">TR</option>
              <option value="EU">EU</option>
              <option value="RU">RU</option>
              <option value="US">US</option>
            </select>
          </div>
          
          <div className={styles.languageSelector}>
            <select 
              className={styles.select} 
              value={language} 
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="TR">TR</option>
              <option value="EN">EN</option>
              <option value="RU">RU</option>
            </select>
          </div>
          
          <button className={styles.iconBtn} onClick={toggleTheme} aria-label="Toggle Theme">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button className={styles.iconBtn} onClick={() => setIsCartOpen(true)} aria-label="Open Cart">
            <ShoppingBag size={20} />
            {cartItemCount > 0 && <span className={styles.cartBadge}>{cartItemCount}</span>}
          </button>
          
          <button className={styles.mobileMenu}>
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
