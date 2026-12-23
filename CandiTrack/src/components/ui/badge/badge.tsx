import { BadgeContainer } from './badge.style';
import type { BadgeVariant } from './badge.style';

interface IBadgeProps {
    children?: React.ReactNode;
    $variant?: BadgeVariant;
}

const TypedBadgeContainer = BadgeContainer as React.ComponentType<IBadgeProps>;

const Badge = ({ children, $variant }: IBadgeProps) => {
    return (
        <TypedBadgeContainer $variant={$variant}>
            {children}
        </TypedBadgeContainer>
    );
};

export { Badge };