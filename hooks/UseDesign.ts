// hooks/useDesign.ts
import { designSystem, getThemeClasses, combineClasses } from '@/styles/design-system'
import { cn } from '@/lib/utils'

export const useDesign = () => {
    const ds = designSystem

    // Helper functions for common patterns
    const theme = {
        // Card variants
        card: (variant: 'base' | 'elevated' | 'interactive' | 'dark' = 'base') =>
            ds.components.card[variant],

        // Button variants
        button: (variant: 'primary' | 'secondary' | 'ghost' | 'accent' | 'danger' = 'primary') =>
            ds.components.button[variant],

        // Text variants
        text: (variant: 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'bodySecondary' | 'caption' | 'inverse' = 'body') =>
            ds.components.text[variant],

        // Badge variants
        badge: (variant: 'default' | 'primary' | 'success' | 'warning' | 'error' | 'accent' = 'default') =>
            ds.components.badge[variant],

        // Navigation variants
        nav: (variant: 'item' | 'itemActive' | 'itemInactive' = 'item') =>
            ds.components.nav[variant],

        // Layout helpers
        layout: {
            page: ds.components.layout.page,
            container: ds.components.layout.container,
            sidebar: ds.components.layout.sidebar,
            main: ds.components.layout.main,
        },

        // Form elements
        input: (hasError: boolean = false) =>
            hasError ? ds.components.input.error : ds.components.input.base,

        // Responsive grid
        grid: (mobile = true, tablet = true, desktop = true, wide = false) => {
            const classes = ['grid gap-4']
            if (mobile) classes.push(ds.responsive.grid.mobile)
            if (tablet) classes.push(ds.responsive.grid.tablet)
            if (desktop) classes.push(ds.responsive.grid.desktop)
            if (wide) classes.push(ds.responsive.grid.wide)
            return classes.join(' ')
        },

        // Color helpers
        colors: {
            bgSecondary: ds.colors.neutral.bgSecondary,
            border: ds.colors.neutral.border,
            surface: ds.colors.neutral.surface,
            surfaceDark: ds.colors.neutral.surfaceDark,
            textPrimary: ds.colors.neutral.textPrimary,
            textSecondary: ds.colors.neutral.textSecondary,
            textMuted: ds.colors.neutral.textMuted,
            textInverse: ds.colors.neutral.textInverse,
            primary: ds.colors.primary[600],
            accent: ds.colors.accent.gradient,
            success: ds.colors.success[600],
            warning: ds.colors.warning[600],
            error: ds.colors.error[600],
        },

        // State helpers
        state: {
            loading: ds.components.loading,
            disabled: ds.components.disabled,
            focus: ds.components.focus,
        },

        // Animation helpers
        animate: {
            fadeIn: ds.animations.fadeIn,
            slideIn: ds.animations.slideIn,
            scaleIn: ds.animations.scaleIn,
            pulse: ds.animations.pulse,
            spin: ds.animations.spin,
        },

        // Spacing helpers
        spacing: {
            section: ds.spacing.section,
            stack: ds.spacing.stack,
            inline: ds.spacing.inline,
            grid: ds.spacing.grid,
        }
    }

    // Advanced composition helpers
    const compose = {
        // Activity card styling
        activityCard: (type: string) => {
            const baseCard = theme.card('interactive')
            const typeColors = {
                commit: 'border-l-4 border-green-500 bg-green-50',
                note_created: 'border-l-4 border-blue-500 bg-blue-50',
                note_updated: 'border-l-4 border-blue-500 bg-blue-50',
                note_summarize: 'border-l-4 border-purple-500 bg-purple-50',
                note_enhance: 'border-l-4 border-purple-500 bg-purple-50',
                default: 'border-l-4 border-gray-500 bg-gray-50'
            }
            return cn(baseCard, typeColors[type as keyof typeof typeColors] || typeColors.default)
        },

        // Note card styling
        noteCard: () => cn(
            theme.card('interactive'),
            'h-full backdrop-blur-lg bg-white/90 border-0 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group'
        ),

        // Sidebar item styling
        sidebarItem: (isActive: boolean) => cn(
            'w-full flex transition-colors px-3 py-2 rounded-md text-sm font-medium',
            isActive
                ? 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
        ),

        // Dashboard stat card
        statCard: (gradient: string) => cn(
            theme.card('elevated'),
            'relative overflow-hidden p-6 group hover:scale-105 transition-transform'
        ),

        // Form field with label
        formField: (hasError: boolean = false) => ({
            container: 'space-y-2',
            label: cn(theme.text('bodySecondary'), 'font-medium'),
            input: theme.input(hasError),
            error: hasError ? cn(theme.text('caption'), theme.colors.error) : '',
            help: cn(theme.text('caption'), theme.colors.textMuted)
        }),

        // Loading state
        loadingPage: () => cn(
            theme.layout.page,
            'flex items-center justify-center'
        ),

        // Error state
        errorState: () => cn(
            theme.layout.container,
            'py-12 text-center'
        ),

        // Empty state
        emptyState: () => cn(
            'flex flex-col items-center justify-center py-12 text-center'
        )
    }

    return {
        theme,
        compose,
        ds: designSystem,
        cn,
        combineClasses
    }
}

// Export specific theme utilities for common use
export const { theme, compose } = {
    theme: {} as ReturnType<typeof useDesign>['theme'],
    compose: {} as ReturnType<typeof useDesign>['compose']
}