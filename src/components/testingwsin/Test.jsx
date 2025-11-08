import { useEffect, useState } from 'react';

function Test() {

  const [data1, setData1] = useState({});

  useEffect(() => {
    setData1({value: "value"})
  }, []);

  return <div>Value</div>
}

export default Test;