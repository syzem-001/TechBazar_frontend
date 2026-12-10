import React, { useState, useEffect } from "react";
import { useContext } from "react";
import { ProductCards } from "../components/ProductCards";
import { getProducts} from "../api";
import { UserContext } from "../context/UserContext";

export const Products = () => {
  const [products, setProducts] = useState(null);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  

  products && console.log(products);

  return (
    <div className="flex flex-wrap justify-center items-center gap-4 p-4">
      {products &&
        products.map((obj) => (
          <ProductCards key={obj.id} data={obj} />
        ))}
    </div>
  );
};
