import React from 'react';
import { Link } from 'react-router-dom';
import logo from '/img/rostelecom-logo-rus.svg';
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
        </div>
      </div>
    </header>
  );
};

export default Header;