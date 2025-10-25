import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import styles from './styles.module.scss'

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className={styles.container}>
      <Header />
      <div className={styles.content}>{children}</div>
      <Footer />
    </div>
  );
};

export default Layout;
