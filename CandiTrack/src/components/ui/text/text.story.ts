import { createElement, Fragment } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import Text from '@/components/ui/text/text';

const meta = {
    title: 'ui/Text',
    component: Text,
    tags: ['autodocs'],
    args: {
        children: 'Exemplo de texto',
    },
    argTypes: {
        as: {
            control: 'select',
            options: ['p', 'span', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
        },
        size: {
            control: 'select',
            options: ['label', 'support', 'body', 'section', 'title'],
        },
        weight: {
            control: 'select',
            options: ['regular', 'medium', 'semibold'],
        },
        color: {
            control: 'select',
            options: [
                'textPrimary',
                'textSecondary',
                'textMuted',
                'textLink',
                'brandPrimary',
                'statusInfoText',
                'statusSuccessText',
                'statusWarningText',
                'statusProposalText',
                'statusErrorText',
            ],
        },
    },
    render: (args) => createElement(Text, args),
} satisfies Meta<typeof Text>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const HierarquiaDeTitulos: Story = {
    render: () => createElement(
        Fragment,
        null,
        createElement(Text, { as: 'h1' }, 'Título H1'),
        createElement(Text, { as: 'h2' }, 'Título H2'),
        createElement(Text, { as: 'h3' }, 'Título H3'),
        createElement(Text, { as: 'h4' }, 'Título H4'),
        createElement(Text, { as: 'h5' }, 'Título H5'),
        createElement(Text, { as: 'h6' }, 'Título H6'),
        createElement(Text, { as: 'p' }, 'Texto de parágrafo'),
    ),
    args: { color: 'textMuted' },
};