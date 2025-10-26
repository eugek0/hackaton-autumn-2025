// src/components/Layout/Layout.tsx
import React from 'react';
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import { Main } from '../Main/Main';
import { useAppSelector } from '@/core/hooks';
import styles from './styles.module.scss';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const isAuth = useAppSelector(state => !!state.auth.profile); // ✅ исправлено

  // Если не авторизован, показываем простой layout без Main/Sidebar
  if (!isAuth) {
    return (
      <div className={styles.container}>
        <Header />
        <div className={styles.content}>
          {children}
        </div>
        <Footer />
      </div>
    );
  }

  // Если авторизован, показываем полный layout с Main/Sidebar
  return (
    <div className={styles.container}>
      <Header />
      <Main>{children}</Main>
      <Footer />
    </div>
  );
};

export default Layout;
