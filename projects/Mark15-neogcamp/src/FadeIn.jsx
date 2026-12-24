import "./FadeIn.css";
import { Children } from "react";

export default function FadeIn({ children, className, transitionDuration = 400 }) {
  return (
    <div className={className}>
      {Children.map(children, (child, index) => (
        <div className="fade-in-child" style={{
          animationDelay: `${index * 50}ms`,
          animationDuration: `${transitionDuration}ms`,
        }}>{child}</div>
      ))}
    </div>
  );
}
