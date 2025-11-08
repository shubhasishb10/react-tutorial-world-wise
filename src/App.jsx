import {
  BrowserRouter,
  Navigate,
  Route,
  Router,
  Routes,
  useParams,
} from 'react-router-dom';

import Homepage from './pages/Homepage';
import Product from './pages/Product';
import Pricing from './pages/Pricing';
import NotFound from './pages/NotFound';
import AppLayout from './pages/AppLayout';
import Login from './pages/Login';
import City from './components/city/City';
import CityList from './components/cityitem/CityList';
import { useEffect, useState } from 'react';
import CountryList from './components/country/CountryList';
import Form from './components/form/Form';

const CITY_FETCH_URL = 'http://localhost:8000/cities';

function App() {
  const [cities, setCities] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function fetchCities() {
      try {
        setIsLoading(true);
        const res = await fetch(CITY_FETCH_URL);
        const data = await res.json();
        setCities(data);
        setIsLoading(false);
      } catch (e) {
        console.error('Error fetching city data');
      } finally {
        setIsLoading(false);
      }
    }
    fetchCities();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Homepage />} />
        <Route path="product" element={<Product />} />
        <Route path="pricing" element={<Pricing />} />
        <Route path="app" element={<AppLayout />}>
          <Route index element={<Navigate replace to="cities" />} />
          <Route
            path="cities"
            element={<CityList isLoading={isLoading} cities={cities} />}
          />
          <Route
            path="countries"
            element={<CountryList cities={cities} isLoading={isLoading} />}
          />
          <Route path="cities/:id" element={<City />} />
          {/* <Route
            path="cities/:name/details/:details"
            element={<TestUseParamForMultiplePathParameters />}
          /> */}
          <Route path="form" element={<Form />} />
        </Route>
        <Route path="login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// function TestUseParamForMultiplePathParameters() {
//   const params = useParams();

//   console.log(params);

//   return (
//     <div>
//       <h1>Test UseParam hook for multiple path parameters</h1>
//     </div>
//   );
// }
