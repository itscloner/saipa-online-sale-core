import { ReactSVG } from "react-svg";

interface IProps {
  type?: "svg";
  className?: string;
  text: string;
  btnType?: "submit" | "button" | "reset";
  svgUrl?: string | any;
  onClick?: () => void;
}

const Button = ({
  type,
  className,
  text,
  btnType,
  svgUrl,
  onClick,
}: IProps) => {
  return (
    <button type={btnType} className={`btn ${className}`} onClick={onClick}>
      {type === "svg" ? <ReactSVG src={svgUrl} /> : text}
    </button>
  );
};

export default Button;
