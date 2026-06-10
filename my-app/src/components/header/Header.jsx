import { NavLink } from "react-router-dom";
import scss from "../header/Header.module.scss";

const Header = () => {
  return (
    <div id={scss.header}>
      <div className={scss.container}>
        <div className={scss.header}>
          <h3>Logo</h3>
          <nav>
            <NavLink to="/">
              <p>home</p>
            </NavLink>
            <NavLink to="/admin">
              <p>admin</p>
            </NavLink>
            <NavLink to="/order">
              <p>order</p>
            </NavLink>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default Header;
