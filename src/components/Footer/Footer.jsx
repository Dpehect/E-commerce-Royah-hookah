import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import styles from './Footer.module.css';

const Footer = () => {
  const { t } = useContext(AppContext);

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.brandSection}>
            <h2 className={styles.brand}>ROYAL HOOKAH</h2>
            <p className={styles.desc}>
              {t('footerDesc')}
            </p>
          </div>
          <div className={styles.linkSection}>
            <h3 className={styles.title}>{t('explore')}</h3>
            <ul className={styles.list}>
              <li><Link to="/">{t('home')}</Link></li>
              <li><Link to="/">{t('products')}</Link></li>
              <li><Link to="/about">{t('about')}</Link></li>
            </ul>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>{t('footerText')}</p>
          <p style={{ marginTop: '8px', color: 'var(--text-muted)' }} dangerouslySetInnerHTML={{ __html: t('developerText') }}></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
