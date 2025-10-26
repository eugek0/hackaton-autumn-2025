import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '/img/rostelecom-logo-rus.svg';
import styles from '../Header/styles.module.scss';
import { Button } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { useAppDispatch, useAppSelector } from '@/core/hooks';
import { isAuthenticatedSelector } from '@/containers/Auth/selectors';
import { LOGIN_ROUTE } from '@/utils/routes';
import { setProfileNull } from '@/containers/Auth/slice';

const Header: React.FC = () => {
  const isAuth = useAppSelector(isAuthenticatedSelector)
  const navigate = useNavigate()
  const dispatch = useAppDispatch()

  const handleLogout = () => {
    localStorage.setItem('accessToken', '')
    localStorage.setItem('refreshToken', '')
    dispatch(setProfileNull(null))
    navigate(LOGIN_ROUTE)
  }
  return (
    <header className={styles["header"]}>
      <div className={styles["container"]}>
        <div className={styles["header-container"]}>
          
          <Link to="/" className={styles["logo"]}>
            <img src={logo} alt="Ростелеком" className={styles["logo-img"]} />
          </Link>
         {isAuth ?  <Button onClick={handleLogout} icon={<UserOutlined />}>Выйти</Button> : null}
        </div>
      </div>
    </header>
  );
};

export default Header;