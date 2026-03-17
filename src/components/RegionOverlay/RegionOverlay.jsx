import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../../context/AppContext';
import { Globe } from 'lucide-react';
import styles from './RegionOverlay.module.css';

const RegionOverlay = () => {
  const { setRegion } = useContext(AppContext);
  const [isVisible, setIsVisible] = useState(false);
  const [selected, setSelected] = useState('');

  useEffect(() => {
    // Check local storage directly to avoid initial flash if it exists
    const storedRegion = localStorage.getItem('selectedRegion');
    if (!storedRegion) {
      setIsVisible(true);
    }
  }, []);

  const handleConfirm = () => {
    if (selected) {
      setRegion(selected);
      setIsVisible(false);
    }
  };

  if (!isVisible) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.iconWrapper}>
          <Globe size={48} className={styles.icon} />
        </div>
        
        <h2 className={styles.title}>Welcome to Royal Hookah</h2>
        <p className={styles.subtitle}>Please select your region to continue</p>
        
        <div className={styles.options}>
          <label className={`${styles.option} ${selected === 'TR' ? styles.selected : ''}`}>
            <input 
              type="radio" 
              name="region" 
              value="TR" 
              onChange={() => setSelected('TR')} 
            />
            <span className={styles.country}>Türkiye</span>
            <span className={styles.currency}>(TL)</span>
          </label>
          
          <label className={`${styles.option} ${selected === 'EU' ? styles.selected : ''}`}>
            <input 
              type="radio" 
              name="region" 
              value="EU" 
              onChange={() => setSelected('EU')} 
            />
            <span className={styles.country}>Europe</span>
            <span className={styles.currency}>(EUR)</span>
          </label>
          
          <label className={`${styles.option} ${selected === 'RU' ? styles.selected : ''}`}>
            <input 
              type="radio" 
              name="region" 
              value="RU" 
              onChange={() => setSelected('RU')} 
            />
            <span className={styles.country}>Russia</span>
            <span className={styles.currency}>(RUB)</span>
          </label>

          <label className={`${styles.option} ${selected === 'US' ? styles.selected : ''}`}>
            <input 
              type="radio" 
              name="region" 
              value="US" 
              onChange={() => setSelected('US')} 
            />
            <span className={styles.country}>USA</span>
            <span className={styles.currency}>(USD)</span>
          </label>
        </div>
        
        <button 
          className={styles.button} 
          onClick={handleConfirm}
          disabled={!selected}
        >
          Enter Boutique
        </button>
      </div>
    </div>
  );
};

export default RegionOverlay;
