import Spinner from '../spinner/Spinner';
import CountryItem from './CountryItem';
import Message from '../message/Message';

import styles from './CountryList.module.css';

function CountryList({ isLoading, cities }) {
  const countries = cities.reduce((arr, city) => {
    if (!arr.map((c) => c.country).includes(city.country)) {
      return [...arr, { country: city.country, emoji: city.emoji }];
    } else {
      return arr;
    }
  }, []);

  if (isLoading) return <Spinner />;

  if (!cities.length) {
    return <Message message="Add your first city" />;
  }

  return (
    <ul className={styles.countryList}>
      {countries.map((c) => (
        <CountryItem country={c} key={c.country} />
      ))}
    </ul>
  );
}

export default CountryList;
