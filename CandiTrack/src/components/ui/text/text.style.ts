import type { CSSProperties } from 'react';
import styled from 'styled-components';
import { theme } from '@/theme/theme';

export type TextElement = 'p' | 'span' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
export type TextSize = keyof typeof theme.typography.size;
export type TextWeight = keyof typeof theme.typography.weight;
export type TextColor =
    | 'textPrimary'
    | 'textSecondary'
    | 'textMuted'
    | 'textLink'
    | 'brandPrimary'
    | 'statusInfoText'
    | 'statusSuccessText'
    | 'statusWarningText'
    | 'statusProposalText'
    | 'statusErrorText';

type StyledTextProps = {
    $size: TextSize;
    $weight: TextWeight;
    $color: TextColor;
    $align?: CSSProperties['textAlign'];
};

const StyledText = styled.p<StyledTextProps>`
    margin: 0;
    font-family: ${theme.typography.family};
    font-size: ${({ $size }) => theme.typography.size[$size]};
    line-height: ${({ $size }) => theme.typography.lineHeight[$size]};
    font-weight: ${({ $weight }) => theme.typography.weight[$weight]};
    color: ${({ $color }) => theme.colors[$color]};
    text-align: ${({ $align }) => $align ?? 'inherit'};
`;

export default StyledText;