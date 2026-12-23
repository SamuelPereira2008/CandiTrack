import { createElement } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './badge';

const meta = {
    title: 'ui/Badge',
    component: Badge,
    tags: ['autodocs'],
    argTypes: {
        $variant: {
            control: 'inline-radio',
            options: ['neutral', 'info', 'proposal', 'success', 'warning', 'error'],
        },
    },
    args: {
        children: 'Badge',
        $variant: 'neutral',
    },
    render: (args) => createElement(Badge, args),
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};

export const Info: Story = {
    args: {
        $variant: 'info',
    },
};

export const Proposal: Story = {
    args: {
        $variant: 'proposal',
    },
};

export const Success: Story = {
    args: {
        $variant: 'success',
    },
};

export const Warning: Story = {
    args: {
        $variant: 'warning',
    },
};

export const Error: Story = {
    args: {
        $variant: 'error',
    },
};