import { useEffect, useState } from "react";

const useFetchData = (API_LINK, ...args) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async (API_LINK) => {
    setIsLoading(true);
    setError(null);
    try {
      const readableStream = await fetch(API_LINK);
      if (!readableStream.ok) {
        throw new Error(`Got error status code : ${readableStream.status}`);
      }
      const data = await readableStream.json();
      setData(data);
    } catch (error) {
      console.log(error);
      setError(error);
    } finally {
      setIsLoading((prevValue) => false);
    }
  };

  useEffect(() => {
    fetchData(API_LINK);
  }, [...args]);

  return { data, isLoading, error };
};

export default useFetchData;
