import styled from 'styled-components';

type ButtonVariant = 'primary' | 'secondary';

interface IButtonContainerProps {
    $variant: ButtonVariant;
    $iconOnly: boolean;
}

const ButtonContainer = styled.button<IButtonContainerProps>`
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: ${({ theme }) => theme.spacing[8]};
    min-height: ${({ theme }) => theme.controls.heightDesktop};
    padding: ${({ theme }) => `${theme.spacing[8]} ${theme.spacing[16]}`};
    border: 1px solid;
    border-radius: ${({ theme }) => theme.radius.sm};
    font-family: ${({ theme }) => theme.typography.family};
    font-size: ${({ theme }) => theme.typography.size.body};
    font-weight: ${({ theme }) => theme.typography.weight.medium};
    cursor: pointer;
    transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease;

    ${({ $iconOnly, theme }) => $iconOnly && `
        width: ${theme.controls.minTouchTarget};
        min-width: ${theme.controls.minTouchTarget};
        height: ${theme.controls.minTouchTarget};
        min-height: ${theme.controls.minTouchTarget};
        padding: 0;
    `}

    ${({ $variant, theme }) => $variant === 'primary' ? `
        background-color: ${theme.colors.brandPrimary};
        border-color: ${theme.colors.brandPrimary};
        color: ${theme.colors.brandOnPrimary};

        &:hover:not(:disabled) {
            background-color: ${theme.colors.brandPrimaryHover};
            border-color: ${theme.colors.brandPrimaryHover};
        }
    ` : `
        background-color: ${theme.colors.surfaceDefault};
        border-color: ${theme.colors.borderSubtle};
        color: ${theme.colors.textPrimary};

        &:hover:not(:disabled) {
            background-color: ${theme.colors.surfaceElevated};
            border-color: ${theme.colors.borderField};
        }
    `}

    &:focus-visible {
        outline: 2px solid ${({ theme }) => theme.colors.brandFocusRing};
        outline-offset: 2px;
    }

    &:disabled {
        cursor: not-allowed;
        opacity: 0.6;
    }
`;

export { ButtonContainer };
export type { ButtonVariant };