import "./Button.css";

const Button = ({ caption = "Shared Button" }: { caption: string }) => {
  return <button className="shared-btn">{caption}</button>;
};

export default Button;
