import { styled } from 'styled-components';

type BadgeVariant = 'neutral' | 'info' | 'proposal' | 'success' | 'warning' | 'error';

interface IBadgeContainerProps {
    $variant?: BadgeVariant;
}

const BadgeContainer = styled.div<IBadgeContainerProps>`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    ${({ theme }) => theme.typography.family};
    border-radius: ${({ theme }) => theme.radius.md};
    padding: ${({ theme }) => theme.spacing[4]} ${({ theme }) => theme.spacing[12]};
    font-size: ${({ theme }) => theme.typography.size.label};
    font-weight: ${({ theme }) => theme.typography.weight.semibold};
    line-height: ${({ theme }) => theme.typography.lineHeight.label};

    ${({ $variant, theme }) => {
        switch ($variant) {
            case 'success':
                return `
                    color: ${theme.colors.statusSuccessText};
                    background-color: ${theme.colors.statusSuccessBackground};
                `;
            case 'warning':
                return `
                    color: ${theme.colors.statusWarningText};
                    background-color: ${theme.colors.statusWarningBackground};
                `;
            case 'error':
                return `
                    color: ${theme.colors.statusErrorText};
                    background-color: ${theme.colors.statusErrorBackground};
                `;
            case 'info':
                return `
                    color: ${theme.colors.statusInfoText};
                    background-color: ${theme.colors.statusInfoBackground};
                `;
            case 'proposal':
                return `
                    color: ${theme.colors.statusProposalText};
                    background-color: ${theme.colors.statusProposalBackground};
                `;
            default:
                return `
                    color: ${theme.colors.badgeNeutralText};
                    background-color: ${theme.colors.badgeNeutralBackground};
                `;
        }
    }};
`;

export type { BadgeVariant };
export { BadgeContainer };