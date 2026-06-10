import { useProduct } from "../../context/MainContext";
import scss from "./Order.module.scss";
import React, { useEffect, useState } from "react";

const Order = () => {
  const [count, setcount] = useState(0);
  useEffect(() => {
    readOrder();
  }, []);
  const { readOrder, deleteOrder, order } = useProduct();
  return (
    <div id={scss.order}>
      <div className="container">
        <div className={scss.order_tema}>
          <h1>MY ORDERS</h1>
          <div className={scss.order}>
            {order.map((item, index) => (
              <div className={scss.list}>
                <div key={index} className={scss.ord}>
                  <img src={item.image} alt="" />
                  <div className={scss.name_price}>
                    <h3>{item.name}</h3>
                    <h4>{item.price}</h4>
                  </div>
                  <div className={scss.btn}>
                    <button onClick={() => deleteOrder(item.id)}>delete</button>
                    <div className={scss.count}>
                      <button
                        onClick={() =>
                          setcount(count === 0 ? count : count - 1)
                        }
                      >
                        -
                      </button>
                      <h5>{count}x</h5>
                      <button onClick={() => setcount(count + 1)}>+</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Order;
