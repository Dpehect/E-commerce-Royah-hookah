import React, { useContext, useState, useMemo } from 'react';
import { AppContext } from '../../context/AppContext';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import styles from './Home.module.css';

const Home = () => {
  const { t, products, getPrice, currency, addToCart } = useContext(AppContext);
  const [activeBrand, setActiveBrand] = useState('All');
  const [activeAroma, setActiveAroma] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Extract unique properties
  const brands = ['All', ...new Set(products.map(p => p.brand))];
  const aromas = ['All', ...new Set(products.map(p => p.aroma))];

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesBrand = activeBrand === 'All' || product.brand === activeBrand;
      const matchesAroma = activeAroma === 'All' || product.aroma === activeAroma;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesBrand && matchesAroma && matchesSearch;
    });
  }, [products, activeBrand, activeAroma, searchQuery]);

  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>{t('heroTitle')}</h1>
          <p className={styles.heroSubtitle}>
            {t('heroSubtitle')}
          </p>
          <button className={styles.ctaButton}>{t('products')}</button>
        </div>
      </section>

      <div className={styles.container}>
        {/* Filter Section */}
        <section className={styles.filtersWrapper}>
          
          <div className={styles.filterGroup}>
            <div className={styles.selectWrapper}>
              <label>{t('brandLabel')}</label>
              <select 
                className={styles.dropdown}
                value={activeBrand} 
                onChange={(e) => setActiveBrand(e.target.value)}
              >
                {brands.map((b) => (
                  <option key={b} value={b}>{b === 'All' ? t('allCategories') || 'Tüm Markalar' : b}</option>
                ))}
              </select>
            </div>

            <div className={styles.selectWrapper}>
              <label>{t('aromaLabel')}</label>
              <select 
                className={styles.dropdown}
                value={activeAroma} 
                onChange={(e) => setActiveAroma(e.target.value)}
              >
                {aromas.map((a) => (
                  <option key={a} value={a}>{a === 'All' ? t('allCategories') || 'Tüm Aromalar' : a}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className={styles.searchBar}>
            <Search size={18} className={styles.searchIcon} />
            <input 
              type="text" 
              placeholder={t('searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
          </div>
        </section>

        {/* Product Grid */}
        <section className={styles.grid}>
          {filteredProducts.map(product => (
            <Link to={`/product/${product.id}`} key={product.id} className={styles.productCard}>
              <div className={styles.imageWrapper}>
                <img src={product.image} alt={product.name} className={styles.image} />
                <div className={styles.categoryBadge}>{product.brand} - {product.aroma}</div>
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.productName}>{product.name}</h3>
                <div className={styles.priceRow}>
                  <span className={styles.price}>
                    {(getPrice(product) || 0).toLocaleString()} {t('currencySymbol')}
                  </span>
                  <button 
                    className={styles.buyBtn}
                    onClick={(e) => {
                      e.preventDefault();
                      addToCart(product);
                    }}
                  >
                    {t('buyNow')}
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </section>
        
        {filteredProducts.length === 0 && (
          <div className={styles.noResults}>
            <p>{t('noResults')}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
