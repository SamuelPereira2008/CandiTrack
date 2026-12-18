import styled, { css } from 'styled-components'

export type ButtonVariant = 'primary' | 'secondary' | 'success' | 'danger'

const variants = {
    primary: css`
        background-color: #4caf50;
        color: white;

        &:hover {
            background-color: #45a049;
        }
    `,
    secondary: css`
        background-color: #e5e7eb;
        color: #111827;

        &:hover {
            background-color: #d1d5db;
        }
    `,
    success: css`
        background-color: #16a34a;
        color: white;

        &:hover {
            background-color: #15803d;
        }
    `,
    danger: css`
        background-color: #dc2626;
        color: white;

        &:hover {
            background-color: #b91c1c;
        }
    `,
}

export const Button = styled.button<{ $variant: ButtonVariant }>`
    border: none;
    padding: 15px 32px;
    font-size: 16px;
    cursor: pointer;

    ${({ $variant }) => variants[$variant]}
`