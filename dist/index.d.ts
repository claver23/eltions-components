import * as react_jsx_runtime from 'react/jsx-runtime';
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary';
}
declare const Button: ({ variant, className, ...props }: ButtonProps) => react_jsx_runtime.JSX.Element;

export { Button };
