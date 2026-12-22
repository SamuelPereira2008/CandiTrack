/// <reference path="./assets.d.ts" />
import { definePreview } from '@storybook/react-vite';

import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';

import {
  useLayoutEffect,
  type PropsWithChildren,
} from 'react';

import {
  ThemeProvider as StyledThemeProvider,
} from 'styled-components';

import { theme as appTheme } from '../src/theme/theme';

import '../src/styles/tokens.css';


type PreviewTheme = 'light' | 'dark';

interface ThemeFrameProps extends PropsWithChildren {
  mode: PreviewTheme;
}


function ThemeFrame({ mode, children }: ThemeFrameProps) {

  useLayoutEffect(() => {
    const root = document.documentElement;

    root.dataset.theme = mode;
    root.style.colorScheme = mode;
  }, [mode]);

  return (
    <StyledThemeProvider theme={appTheme}>
      <div
        style={{
          boxSizing: 'border-box',
          minHeight: '100vh',
          padding: '24px',
          background: 'var(--color-background-page)',
          color: 'var(--color-text-primary)',
          fontFamily: 'var(--font-family)',
        }}
      >
        {children}
      </div>
    </StyledThemeProvider>
  );
}


export default definePreview({

  addons: [
    addonA11y(),
    addonDocs(),
  ],

  globalTypes: {
    theme: {
      description: 'Tema visual dos componentes',

      toolbar: {
        title: 'Tema',
        icon: 'circlehollow',

        items: [
          { value: 'light', title: 'Claro' },
          { value: 'dark', title: 'Escuro' },
        ],

        dynamicTitle: true,
      },
    },
  },

  initialGlobals: {
    theme: 'light',
  },

  decorators: [
    (Story, context) => {

      const mode: PreviewTheme =
        context.globals.theme === 'dark' ? 'dark' : 'light';

      return (
        <ThemeFrame mode={mode}>
          <Story />
        </ThemeFrame>
      );
    },
  ],

  parameters: {
    layout: 'fullscreen',

    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
});