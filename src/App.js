import logo from "./logo.svg";
import "./App.css";
import { useEffect, useState, useRef } from "react";
import useFetchData from "./hooks/useFetchData";
import { PRODUCTS_API_LINK } from "./utils/constants";

function App() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const timerRef = useRef(null);

  const {
    data: apiProductsData,
    isLoading,
    error,
  } = useFetchData(
    PRODUCTS_API_LINK + `?limit=${10}&skip=${(page - 1) * 10}`,
    page
  );

  useEffect(() => {
    if (apiProductsData) {
      setProducts((prevApiProductsData) => [
        ...prevApiProductsData,
        ...apiProductsData?.products,
      ]);
    }
  }, [apiProductsData]);

  console.log("isLoading is", isLoading);

  const myThrottle = (cb, d) => {
    let flag = true;
    return (...args) => {
      if (flag) {
        flag = false;
        timerRef.current = setTimeout(() => {
          flag = true;
        }, d);
        cb(...args);
      }
    };
  };

  const handleScroll = myThrottle((e) => {
    if (
      window.innerHeight + document.documentElement.scrollTop + 500 >=
        document.documentElement.offsetHeight &&
      !isLoading
      // && products?.limit < total
    ) {
      setPage((prevPage) => prevPage + 1);
    }
  }, 2000);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timerRef.current);
    };
  }, []);

  if (isLoading && products?.length === 0) {
    return <div>Loading more data</div>;
  }

  if (error) {
    return <div>Some error occured {error.message}</div>;
  }

  return (
    <div className="App">
      <h1>Infinte Scrolling</h1>
      <div className="products">
        {products?.length > 0 &&
          products?.map((product) => {
            return (
              <div key={product?.id} className="products__single">
                <img src={product?.thumbnail} alt={product?.title} />
                <div>{product?.title}</div>
              </div>
            );
          })}
        {isLoading ? <div>Loading</div> : <></>}
      </div>
    </div>
  );
}

export default App;
