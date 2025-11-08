import { Outlet } from 'react-router-dom';
import AppNav from '../appnav/AppNav';
import Logo from '../Logo/Logo';
import styles from './Sidebar.module.css';

function Sidebar() {
  return (
    <div className={styles.sidebar}>
      <Logo />
      <AppNav />
      <Outlet />
      <footer className={styles.footer}>
        <p className={styles.copyright}>
          &copy; Copyright {new Date().getFullYear()} by DtS
        </p>
      </footer>
    </div>
  );
}

export default Sidebar;
