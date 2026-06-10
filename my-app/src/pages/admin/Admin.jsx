import { useProduct } from "../../context/MainContext";
import scss from "./Admin.module.scss";

import React, { useState } from "react";

const Admin = () => {
  const { addProduct } = useProduct();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  const hundlClick = () => {
    const obj = {
      name: name,
      price: price,
      image: image,
      id: Date.now(),
    };
    addProduct(obj);
    setName("");
    setPrice("");
    setImage("");
  };

  return (
    <div id={scss.admin}>
      <div className="container">
        <div className={scss.admin_tema}>
          <h1>CREATE PRODUCT</h1>
        </div>
        <div className={scss.admin}>
          <input
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="name"
          />
          <input
            onChange={(e) => setPrice(e.target.value)}
            type="text"
            placeholder="price"
          />
          <input
            onChange={(e) => setImage(e.target.value)}
            type="text"
            placeholder="URL"
          />
          <button onClick={hundlClick}>CREATE</button>
        </div>
      </div>
    </div>
  );
};

export default Admin;
