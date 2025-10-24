import React from 'react';
import styles from '../Footer/styles.module.scss';


const Footer: React.FC = () => {
    return (
        <footer className={styles["footer"]}>
            <div className={styles["container"]}>
                <div className={styles["footer-top"]}>
                    <div className={styles["footer-left"]}>
                        <p className={styles["copyright"]}>
                            © 2025 ПАО «Ростелеком»<br />
                            Все права защищены<br />
                            (18+)
                        </p>
                    </div>
                    <div className={styles["footer-center"]}>
                        <p className={styles["company"]}>
                            ПАО «Ростелеком» — крупнейший в России провайдер цифровых услуг и решений. 
                            Официальный корпоративный информационный сайт ПАО «Ростелеком».
                        </p>
                        <p className={styles["privacy"]}>
                            ПАО «Ростелеком» обрабатывает пользовательские данные при работе сайта
                             в соответствии с Политикой 
                             конфиденциальности. Также Вы можете ознакомиться с
                              Политикой обработки персональных данных.
                        </p>
                    </div>
                    <div className={styles["footer-right"]}>
                        <p className={styles["footer-right-text"]}>Ростелеком</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}; 
export default Footer;