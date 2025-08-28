import React, { use, useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "./ProductItem";
import Title from "./Title";
import { useParams } from "react-router-dom";

const RelatatedProduct = ({ category, subCategory }) => {
  const { products } = useContext(ShopContext);
  const [relatated, setRelatated] = useState([]);
  const loacation = useParams();

  useEffect(() => {
    if (products.length > 0) {
      let productCopy = products.slice();

      productCopy = productCopy.filter((elem) => elem.category === category);
      productCopy = productCopy.filter(
        (elem) => elem.subCategory === subCategory
      );

      setRelatated(productCopy.slice(0, 5));
    }
  }, [products]);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [loacation]);

  return (
    <div className="my-24">
      <div className="text-center text-3xl py-2">
        <Title text1={"RELATED"} text2={"PRODUCTS"} />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3  md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
        {relatated.map((elem, index) => (
          <ProductItem
            key={index}
            id={elem._id}
            image={elem.image}
            name={elem.name}
            price={elem.price}
          />
        ))}
      </div>
    </div>
  );
};

export default RelatatedProduct;
