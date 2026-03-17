import React, { useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import styles from './About.module.css';

const About = () => {
  const { t } = useContext(AppContext);

  return (
    <div className={styles.aboutPage}>
      <div className={styles.heroBanner}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>Royal Hookah Heritage</h1>
          <p className={styles.subtitle}>Dünyanın En Seçkin Tütünleri, Gümrük Sınırlarını Aşan Ayrıcalıkla.</p>
        </div>
      </div>

      <div className={styles.container}>
        <section className={styles.contentSection}>
          <div className={styles.textContent}>
            <h2 className={styles.heading}>Sınır Tanımayan Bir Deneyim</h2>
            <p className={styles.paragraph}>
              Royal Hookah olarak temel misyonumuz, tütün sanatının en nadide örneklerini gümrük vergisi ve
              bürokratik engeller olmaksızın doğrudan kapınıza ulaştırmaktır. Dünyanın en prestijli tütün
              üreticileriyle kurduğumuz özel ağ sayesinde, **Nikaragua'dan Rusya'ya kadar** uzanan en taze ve
              en kaliteli ithal ürünleri gümrüksüz fiyat avantajıyla sunuyoruz.
            </p>
            <p className={styles.paragraph}>
              Koleksiyonumuzda yer alan her gram tütün, sadece bir ürün değil; yüzyıllık bir geleneğin ve
              ustalıkla harmanlanmış aromaların bir yansımasıdır. WTO, Musthave ve Darkside gibi devlerin
              en taze batch'lerini, yerel piyasada bulunması imkansız olan gümrüksüz ithalat hızıyla sizlere sunuyoruz.
            </p>
          </div>
          <div className={styles.imageBlock}>
            <img src="/images/about-tobacco.jpg" alt="Premium Tobacco Blend" className={styles.image} />
          </div>
        </section>

        <div className={styles.featureGrid}>
          <div className={styles.featureCard}>
            <h3>Global İthalat</h3>
            <p>Dünyanın dört bir yanındaki ana üreticilerden doğrudan tedarik edilen %100 orijinal ürünler.</p>
          </div>
          <div className={styles.featureCard}>
            <h3>Gümrüksüz Avantaj</h3>
            <p>Vergisiz ithalat politikamız sayesinde, premium tütünlere global piyasa fiyatlarıyla erişim imkanı.</p>
          </div>
          <div className={styles.featureCard}>
            <h3>Özel Paketleme</h3>
            <p>Tütünlerin nemini ve aromasını ilk günkü tazeliğinde koruyan özel iklimlendirmeli sevkiyat süreci.</p>
          </div>
        </div>

        <section className={styles.developerSection}>
          <div className={styles.devContent}>
            <h2 className={styles.devHeading}>Digital Excellence</h2>
            <p className={styles.paragraph}>
              Bu lüks platformun arkasındaki dijital güç, bir **SoftBridge Solutions** mühendisliği eseridir.
              Modern e-ticaret teknolojilerini, nargile sanatının zarafetiyle birleştiren SoftBridge Solutions,
              size pürüzsüz ve güvenli bir alışveriş deneyimi sunmak için bu arayüzü titizlikle tasarlamıştır.
            </p>
            <div className={styles.brandStamp}>
              A <strong>SoftBridge Solutions</strong> Production
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;