/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

function Button({ variant = "primary", children }) {
  const baseStyle = css`
    padding: 10px 20px;
    border-radius: 6px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    border: none;
    transition: opacity 0.2s;

    &:hover {
      opacity: 0.9;
    }
  `;

  const variantStyles = {
    primary: css`
      background-color:rgb(240, 64, 28);
      color: #ffffff;
    `,
    secondary: css`
      background-color:rgb(11, 215, 137);
      color: #ffffff;
    `,
  };

  return (
    <button css={[baseStyle, variantStyles[variant]]}>
      {children}
    </button>
  );
}

export default Button;