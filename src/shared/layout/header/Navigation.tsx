import { useState } from "react";
import { Link } from "react-router";
import { ReactSVG } from "react-svg";

import Button from "../../components/Button";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <nav className="navigation">
      <Button
        text=""
        type="svg"
        svgUrl={"/svg/menu.svg"}
        className="btn__oranged navigation__btn"
        onClick={() => setIsOpen(!isOpen)}
      />
      <ul
        className={` navigation__lists ${isOpen ? "navigation__lists--active" : ""} `}
      >
        <li className="navigation__list">
          <Link to={"#"} className="navigation__link">
            <ReactSVG src="/svg/home.svg" className="navigation__icon" />
            <div className="navigation__text">خانه</div>
          </Link>
        </li>
        <li className="navigation__list">
          <Link to={"#"} className="navigation__link">
            <ReactSVG src="/svg/note.svg" className="navigation__icon" />
            <div className="navigation__text">درباره سایپا</div>
          </Link>
        </li>
        <li className="navigation__list">
          <Link to={"#"} className="navigation__link">
            <ReactSVG
              src="/svg/call-calling.svg"
              className="navigation__icon"
            />
            <div className="navigation__text">تماس با ما</div>
          </Link>
        </li>
        <li className="navigation__list">
          <Link to={"#"} className="navigation__link">
            <ReactSVG
              src="/svg/clipboard-tick.svg"
              className="navigation__icon"
            />
            <div className="navigation__text">قوانین و مقررات</div>
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;
