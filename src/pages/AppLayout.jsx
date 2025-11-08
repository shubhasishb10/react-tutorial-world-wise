// import AppNav from '../components/appnav/AppNav';
// import { Outlet } from 'react-router-dom';
import Map from '../components/map/Map';
import Sidebar from '../components/sidebar/Sidebar';

import styles from './AppLayout.module.css';

function AppLayout() {
  return (
    <div className={styles.app}>
      <Sidebar />
      {/* <Outlet /> */}
      <Map />
    </div>
  );
}

export default AppLayout;
