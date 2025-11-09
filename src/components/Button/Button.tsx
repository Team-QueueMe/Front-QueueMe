import React, { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary';
}

const Button = ({ variant = 'primary', ...props }: ButtonProps) => {
  return (
    <button type="button" {...props}>
      {props.children}
    </button>
  );
};

export default Button;
