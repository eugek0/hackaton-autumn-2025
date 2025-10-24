import React from 'react';
import { Link } from 'react-router-dom';
import logo from '/img/logo.svg';
import avatar from '/img/avatar-svgrepo-com.svg';
import styles from '../Header/styles.module.scss';

const Header: React.FC = () => {
  return (
    <header className={styles["header"]}>
      <div className={styles["container"]}>
        <div className={styles["header-container"]}>
          
          <Link to="/" className={styles["logo"]}>
            <img src={logo} alt="Ростелеком" className={styles["logo-img"]} />
          </Link>

          <nav className={styles["header-menu"]}>
            <Link to="/" className={styles["header-menu-item"]}>Главная</Link>
            <Link to="/task" className={styles["header-menu-item"]}>Постановка задачи</Link>

          </nav>

          <div className={styles["header-akk"]}>
            <div className={styles["user-avatar"]}>
              <img src={avatar} alt="A R Shakir" className={styles["avatar-img"]} />
              <span className={styles["user-status"]}></span>
            </div>
              <div className={styles["user-name"]}>A R Shakir</div>
              <div className={styles["user-email"]}>hi@rshakir.com</div>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;