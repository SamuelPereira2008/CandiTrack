import type { ButtonHTMLAttributes } from 'react'
import { Button, type ButtonVariant } from './button.style.tsx'

type MainButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant
}

function MainButton({
    variant = 'primary',
    children,
    ...props
}: MainButtonProps) {
    return (
        <Button $variant={variant} {...props}>
            {children}
        </Button>
    )
}

export default MainButton