import React, { useContext, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import { ArrowLeft, ExternalLink, PlayCircle } from 'lucide-react';
import styles from './ProductDetail.module.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, getPrice, currency, t, language, addToCart } = useContext(AppContext);
  const [product, setProduct] = useState(null);
  const [activeTab, setActiveTab] = useState('desc');

  useEffect(() => {
    const found = products.find(p => p.id === id);
    if (found) {
      setProduct(found);
    } else {
      navigate('/'); // Redirect if not found
    }
  }, [id, products, navigate]);

  if (!product) return null;

  return (
    <div className={styles.detailPage}>
      <div className={styles.container}>
        <button onClick={() => navigate(-1)} className={styles.backBtn}>
          <ArrowLeft size={20} />
          <span>{t('backToCollection')}</span>
        </button>

        <div className={styles.mainContent}>
          {/* Image Section */}
          <div className={styles.imageGallery}>
            <div className={styles.mainImageWrapper}>
              <img src={product.image} alt={product.name} className={styles.mainImage} />
            </div>
          </div>

          {/* Info Section */}
          <div className={styles.productInfo}>
            <div className={styles.badge}>{product.brand} - {product.aroma}</div>

            <h1 className={styles.title}>{product.name}</h1>

       <div className={styles.priceContainer}>
        <span className={styles.price}>
    {/* toLocaleString, dile göre binlik ayracı (nokta/virgül) ekler */}
    {getPrice(product).toLocaleString(language === 'TR' ? 'tr-TR' : 'en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })} 
    {" "}
    {/* Dinamik Sembol Karşılaması */}
    {currency === 'TR' ? '₺' : currency === 'EU' ? '€' : currency === 'RU' ? '₽' : currency === 'USD' ? '$' : '$'}
  </span>
</div>
            <div className={styles.actions}>
              <button className={styles.addToCartBtn} onClick={() => addToCart(product)}>
                {t('addToCart')}
              </button>

              <a
                href={product.referenceLink}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.referenceLink}
              >
                <ExternalLink size={18} />
                <span>{t('buyExternally')}</span>
              </a>
            </div>

            {/* Tabs Navigation */}
            <div className={styles.tabsNav}>
              <button
                className={`${styles.tabBtn} ${activeTab === 'desc' ? styles.activeTab : ''}`}
                onClick={() => setActiveTab('desc')}
              >
                {t('descriptionTab')}
              </button>
              <button
                className={`${styles.tabBtn} ${activeTab === 'specs' ? styles.activeTab : ''}`}
                onClick={() => setActiveTab('specs')}
              >
                {t('specificationsTab')}
              </button>
              <button
                className={`${styles.tabBtn} ${activeTab === 'includes' ? styles.activeTab : ''}`}
                onClick={() => setActiveTab('includes')}
              >
                {t('includesTab')}
              </button>
            </div>

            {/* Tab Content */}
            <div className={styles.tabContent}>
              {activeTab === 'desc' && (
                <div className={styles.descTab}>
                  <p className={styles.description}>
                    {product.description[language] || product.description['EN']}
                  </p>

                  {/* Video Section */}
                  {product.youtubeId && (
                    <div className={styles.videoSection}>
                      <h3 className={styles.videoTitle}>
                        <PlayCircle size={20} />
                        {t('watchVideo')}
                      </h3>
                      <div className={styles.videoWrapper}>
                        <iframe
                          src={`https://www.youtube.com/embed/${product.youtubeId}?autoplay=0&mute=0`}
                          title="YouTube video player"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className={styles.iframe}
                        ></iframe>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'specs' && product.specs && (
                <div className={styles.specsTab}>
                  <ul className={styles.specsList}>
                    <li>
                      <span className={styles.specLabel}>{t('height')}:</span>
                      <span className={styles.specValue}>{product.specs.height}</span>
                    </li>
                    <li>
                      <span className={styles.specLabel}>{t('material')}:</span>
                      <span className={styles.specValue}>{product.specs.material}</span>
                    </li>
                    <li>
                      <span className={styles.specLabel}>{t('weight')}:</span>
                      <span className={styles.specValue}>{product.specs.weight}</span>
                    </li>
                    <li>
                      <span className={styles.specLabel}>{t('bowlType')}:</span>
                      <span className={styles.specValue}>{product.specs.bowlType}</span>
                    </li>
                  </ul>
                </div>
              )}

              {activeTab === 'includes' && product.includes && (
                <div className={styles.includesTab}>
                  <ul className={styles.includesList}>
                    {product.includes.map((item, idx) => (
                      <li key={idx} className={styles.includeItem}>✓ {item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
