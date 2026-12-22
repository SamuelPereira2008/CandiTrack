export const theme = {
    colors: {
        backgroundPage: 'var(--color-background-page)',
        backgroundColumn: 'var(--color-background-column)',

        surfaceDefault: 'var(--color-surface-default)',
        surfaceElevated: 'var(--color-surface-elevated)',

        borderSubtle: 'var(--color-border-subtle)',
        borderField: 'var(--color-border-field)',

        textPrimary: 'var(--color-text-primary)',
        textSecondary: 'var(--color-text-secondary)',
        textMuted: 'var(--color-text-muted)',
        textLink: 'var(--color-text-link)',

        brandPrimary: 'var(--color-brand-primary)',
        brandPrimaryHover: 'var(--color-brand-primary-hover)',
        brandOnPrimary: 'var(--color-brand-on-primary)',
        brandSoftBackground: 'var(--color-brand-soft-background)',
        brandSoftText: 'var(--color-brand-soft-text)',
        brandFocusRing: 'var(--color-brand-focus-ring)',

        statusInfoText: 'var(--color-status-info-text)',
        statusInfoBackground: 'var(--color-status-info-background)',

        statusSuccessText: 'var(--color-status-success-text)',
        statusSuccessBackground: 'var(--color-status-success-background)',

        statusWarningText: 'var(--color-status-warning-text)',
        statusWarningBackground: 'var(--color-status-warning-background)',

        statusProposalText: 'var(--color-status-proposal-text)',
        statusProposalBackground: 'var(--color-status-proposal-background)',

        statusErrorText: 'var(--color-status-error-text)',
        statusErrorBackground: 'var(--color-status-error-background)',

        badgeNeutralBackground: 'var(--color-badge-neutral-background)',
        badgeNeutralText: 'var(--color-badge-neutral-text)',
    },

    spacing: {
        4: 'var(--space-4)',
        8: 'var(--space-8)',
        12: 'var(--space-12)',
        16: 'var(--space-16)',
        24: 'var(--space-24)',
        32: 'var(--space-32)',
        48: 'var(--space-48)',
        64: 'var(--space-64)',
    },

    layout: {
        cardPadding: 'var(--layout-card-padding)',
        desktopGap: 'var(--layout-desktop-gap)',
        mobileGap: 'var(--layout-mobile-gap)',
        sectionGap: 'var(--layout-section-gap)',
    },

    radius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        full: 'var(--radius-full)',
    },

    typography: {
        family: 'var(--font-family)',

        size: {
            label: 'var(--font-size-label)',
            support: 'var(--font-size-support)',
            body: 'var(--font-size-body)',
            section: 'var(--font-size-section)',
            title: 'var(--font-size-title)',
        },

        weight: {
            regular: 'var(--font-weight-regular)',
            medium: 'var(--font-weight-medium)',
            semibold: 'var(--font-weight-semibold)',
        },

        lineHeight: {
            label: 'var(--line-height-label)',
            support: 'var(--line-height-support)',
            body: 'var(--line-height-body)',
            section: 'var(--line-height-section)',
            title: 'var(--line-height-title)',
        },
    },

    controls: {
        heightDesktop: 'var(--control-height-desktop)',
        heightMobile: 'var(--control-height-mobile)',
        minTouchTarget: 'var(--control-min-touch-target)',
    },

    shadows: {
        popup: 'var(--shadow-popup)',
        dragged: 'var(--shadow-dragged)',
    },
} as const;