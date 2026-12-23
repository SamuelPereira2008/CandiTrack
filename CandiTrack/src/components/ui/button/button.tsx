import type { ButtonHTMLAttributes, ReactNode } from 'react';

import { AppIcon, type AppIconName } from '@/components/ui/AppIcon';
import { ButtonContainer } from '@/components/ui/button/button.style';
import type { ButtonVariant } from '@/components/ui/button/button.style';

type ButtonBaseProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
    variant?: ButtonVariant;
};

interface IButtonWithTextProps extends ButtonBaseProps {
    children: ReactNode;
    icon?: AppIconName;
    iconPosition?: 'start' | 'end';
    iconOnly?: false;
}

interface IIconOnlyButtonProps extends ButtonBaseProps {
    'aria-label': string;
    children?: never;
    icon: AppIconName;
    iconOnly: true;
    iconPosition?: never;
}

type ButtonProps = IButtonWithTextProps | IIconOnlyButtonProps;

const Button = ({
    variant = 'primary',
    icon,
    iconPosition = 'start',
    iconOnly = false,
    children,
    ...props
}: ButtonProps) => {
    return (
        <ButtonContainer $variant={variant} $iconOnly={iconOnly} {...props}>
            {icon && iconPosition === 'start' && <AppIcon name={icon} />}
            {children}
            {icon && iconPosition === 'end' && <AppIcon name={icon} />}
        </ButtonContainer>
    );
};

export { Button };
export type { ButtonProps };