import { createElement } from 'react';
import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '@/components/common/button/button';
import { iconMap } from '@/components/ui/AppIcon/IconMap';

const meta = {
    title: 'Common/Button',
    component: Button,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'inline-radio',
            options: ['primary', 'secondary'],
        },
        icon: {
            control: 'select',
            options: Object.keys(iconMap),
        },
        iconPosition: {
            control: 'inline-radio',
            options: ['start', 'end'],
        },
        iconOnly: {
            control: 'boolean',
        },
    },
    args: {
        children: 'Continuar',
        variant: 'primary',
    },
    render: (args) => createElement(Button, args),
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const StandardWhite: Story = {
    args: {
        children: 'Cancelar',
        variant: 'secondary',
    },
};

export const WithIcon: Story = {
    args: {
        children: 'Adicionar item',
        icon: 'add',
    },
};

export const WithIconAtEnd: Story = {
    args: {
        children: 'Próximo',
        icon: 'next',
        iconPosition: 'end',
    },
};

function CalendarNavigationExample() {
    const [date, setDate] = useState(() => new Date());

    const changeDay = (offset: number) => {
        setDate((currentDate) => new Date(
            currentDate.getFullYear(),
            currentDate.getMonth(),
            currentDate.getDate() + offset,
        ));
    };

    return createElement(
        'div',
        {
            style: {
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
            },
        },
        createElement(Button, {
            'aria-label': 'Dia anterior',
            icon: 'previous',
            iconOnly: true,
            variant: 'secondary',
            onClick: () => changeDay(-1),
        }),
        createElement('span', null, date.toLocaleDateString('pt-BR')),
        createElement(Button, {
            'aria-label': 'Próximo dia',
            icon: 'next',
            iconOnly: true,
            variant: 'secondary',
            onClick: () => changeDay(1),
        }),
    );
}

export const IconOnly: Story = {
    args: {},
    render: () => createElement(CalendarNavigationExample),
};

export const Disabled: Story = {
    args: {
        children: 'Indisponível',
        disabled: true,
    },
};