import React from 'react';
import styles from '../Footer/styles.module.scss';


const Footer: React.FC = () => {
    return (
        <footer className={styles["footer"]}>
            <div className={styles["container"]}>
                <div className={styles["footer-top"]}>
                    <div className={styles["footer-left"]}>
                        <p className={styles["copyright"]}>
                            © 2025 ПАО «Ростелеком» 18+
                        </p>
                    </div>
                    <div className={styles["footer-center"]}>
                        <p className={styles["company"]}>
                            Продолжая использовать наш сайт, вы даете согласие на обработку файлов Cookies и
                            других пользовательских данных, в соответствии с Политикой
                            конфидициальности и Пользовательским соглашением 
                        </p>
                    </div>
                    <div className={styles["footer-right"]}>
                        <p className={styles["footer-right-text"]}>Служба поддержки</p>
                        <p className={styles["footer-right-number"]}>8 800 100 0 800</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}; 
export default Footer;