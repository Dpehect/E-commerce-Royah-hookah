import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import RegionOverlay from '../RegionOverlay/RegionOverlay';
import Footer from '../Footer/Footer';
import Cart from '../Cart/Cart';
import styles from './Layout.module.css';

const Layout = () => {
  return (
    <div className={styles.layout}>
      <RegionOverlay />
      <Cart />
      <Navbar />
      <main className={styles.mainContent}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
