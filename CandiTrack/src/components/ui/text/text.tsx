import type { HTMLAttributes } from 'react';
import StyledText, {
    type TextColor,
    type TextElement,
    type TextSize,
    type TextWeight,
} from '@/components/ui/text/text.style';

export type TextProps = Omit<HTMLAttributes<HTMLElement>, 'color'> & {
    as?: TextElement;
    size?: TextSize;
    weight?: TextWeight;
    color?: TextColor;
};

const defaultSizeByElement: Record<TextElement, TextSize> = {
    p: 'body',
    span: 'body',
    h1: 'title',
    h2: 'section',
    h3: 'body',
    h4: 'support',
    h5: 'label',
    h6: 'label',
};

function Text({
    as: element = 'p',
    size,
    weight,
    color = 'textPrimary',
    ...props
}: TextProps) {
    const defaultWeight: TextWeight = element.startsWith('h')
        ? 'semibold'
        : 'regular';

    return (
        <StyledText
            as={element}
            $size={size ?? defaultSizeByElement[element]}
            $weight={weight ?? defaultWeight}
            $color={color}
            {...props}
        />
    );
}

export { Text };
export default Text;