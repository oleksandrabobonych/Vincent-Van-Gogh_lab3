
import React from 'react';
import styles from "./Button.module.css";

const Button = ({ children, onClick, variant = 'primary' }) => {

  const btnClass = styles[variant] || styles.primary;

  return (
    <button className={btnClass} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;