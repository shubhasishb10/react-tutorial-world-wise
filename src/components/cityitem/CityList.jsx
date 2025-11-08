import Spinner from '../spinner/Spinner';
import CityItem from './CityItem';
import Message from '../message/Message';

import styles from './CityList.module.css';

function CityList({ isLoading, cities }) {
  if (!cities.length) {
    return <Message message="Add your first city" />;
  }

  return (
    <ul className={styles.cityList}>
      {isLoading && <Spinner />}
      {!isLoading && cities?.map((c) => <CityItem key={c.cityName} city={c} />)}
    </ul>
  );
}

export default CityList;
