import type { Meta, StoryObj } from '@storybook/react-vite'
import MainButton from './mainButton'

const meta = {
    title: 'Components/Button',
    component: MainButton,
    argTypes: {
        variant: {
            control: 'select',
            options: ['primary', 'secondary', 'success', 'danger'],
        },
    },
} satisfies Meta<typeof MainButton>

export default meta

type Story = StoryObj<typeof meta>

export const Primary: Story = {
    args: {
        children: 'Salvar',
        variant: 'primary',
    },
}

export const Secondary: Story = {
    args: {
        children: 'Ação secundária',
        variant: 'secondary',
    },
}

export const Success: Story = {
    args: {
        children: 'Concluído',
        variant: 'success',
    },
}

export const Danger: Story = {
    args: {
        children: 'Excluir',
        variant: 'danger',
    },
}