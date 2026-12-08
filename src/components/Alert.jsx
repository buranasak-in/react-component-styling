/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

function Alert({ type = "info", icon, children }) {
  const baseStyle = css`
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 18px 24px;
    border-radius: 10px;
    font-size: 16px;
    font-weight: 700;
    color: #3a3a3a;
    width: 100%;
    box-sizing: border-box;
  `;

  const typeStyles = {
    error: css`
      background-color: #f9c7c8;
    `,
    warning: css`
      background-color: #f9d8c7;
    `,
    info: css`
      background-color: #f9ecc7;
    `,
    success: css`
      background-color: #d2f9cb;
    `,
  };

  const iconStyle = css`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    flex-shrink: 0;

    img,
    svg {
      width: 100%;
      height: 100%;
    }
  `;

  return (
    <div css={[baseStyle, typeStyles[type]]}>
      {icon && <span css={iconStyle}>{icon}</span>}
      <span>{children}</span>
    </div>
  );
}

export default Alert;