import { useEffect } from "react";
import { useProduct } from "../../context/MainContext";
import scss from "./Home.module.scss";

const Home = () => {
  const { product, readProduct, deletePrroduct, addOrder } = useProduct();

  useEffect(() => {
    readProduct();
  }, []);

  return (
    <div id={scss.home}>
      <div className="container">
        <div className={scss.home_tema}>
          <h1>MENU</h1>
        </div>
        <div className={scss.home}>
          {product.map((item, index) => (
            <div className={scss.list}>
              <div key={index}>
                <img src={item.image} alt="" />
                <h3>{item.name}</h3>
                <h4>{item.price}$</h4>
                <div className={scss.btndel}>
                  <div className={scss.order}>
                    <button onClick={() => deletePrroduct(item.id)}>
                      delete
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      addOrder({ ...item });
                    }}
                  >
                    To order
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
