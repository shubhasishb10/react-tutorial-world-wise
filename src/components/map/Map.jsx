import styles from './Map.module.css';
import { useNavigate, useSearchParams } from 'react-router-dom';

function Map() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const lat = searchParams.get('lat');
  const lng = searchParams.get('lng');

  console.log(typeof searchParams);

  const isCitySelected = !!(lat && lng);

  return (
    <div className={styles.mapContainer} onClick={() => navigate('form')}>
      {!isCitySelected && <h1>Map</h1>}
      {isCitySelected && (
        <>
          <h1>Map</h1>
          <h1>
            Position: {lat}, {lng}
          </h1>
        </>
      )}
      <button
        onClick={() =>
          setSearchParams({
            lat: 0.123,
            lng: 123.9,
          })
        }
      >
        Change Co-ordinates
      </button>
    </div>
  );
}

export default Map;
