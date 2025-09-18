// styles/design-system.ts
export const designSystem = {
    // Color Palette
    colors: {
        // Primary brand colors
        primary: {
            50: 'bg-blue-50 text-blue-900',
            100: 'bg-blue-100 text-blue-900',
            500: 'bg-blue-500 text-white',
            600: 'bg-blue-600 text-white',
            700: 'bg-blue-700 text-white',
        },

        // Accent colors
        accent: {
            purple: 'bg-purple-600 text-white',
            pink: 'bg-pink-600 text-white',
            gradient: 'bg-gradient-to-r from-purple-600 to-pink-600 text-white',
        },

        // Semantic colors
        success: {
            50: 'bg-green-50 text-green-800',
            100: 'bg-green-100 text-green-800',
            600: 'bg-green-600 text-white',
        },

        warning: {
            50: 'bg-yellow-50 text-yellow-800',
            100: 'bg-yellow-100 text-yellow-800',
            600: 'bg-yellow-600 text-white',
        },

        error: {
            50: 'bg-red-50 text-red-800',
            100: 'bg-red-100 text-red-800',
            600: 'bg-red-600 text-white',
        },

        // Neutral colors (main theme)
        neutral: {
            // Light surfaces
            surface: 'bg-white text-gray-900',
            surfaceHover: 'hover:bg-gray-50',

            // Dark surfaces
            surfaceDark: 'bg-gray-800 text-white',
            surfaceDarkHover: 'hover:bg-gray-700',

            // Text colors
            textPrimary: 'text-gray-900',
            textSecondary: 'text-gray-600',
            textMuted: 'text-gray-500',
            textInverse: 'text-white',

            // Borders
            border: 'border-gray-200',
            borderDark: 'border-gray-700',

            // Backgrounds
            bgPrimary: 'bg-white',
            bgSecondary: 'bg-gray-50',
            bgDark: 'bg-gray-900',
        }
    },

    // Component Variants
    components: {
        // Cards
        card: {
            base: 'bg-white border border-gray-200 rounded-lg shadow-sm',
            elevated: 'bg-white border border-gray-200 rounded-lg shadow-lg',
            interactive: 'bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer',
            dark: 'bg-gray-800 border border-gray-700 rounded-lg shadow-sm text-white',
        },

        // Buttons
        button: {
            primary: 'bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-md transition-colors',
            secondary: 'bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium px-4 py-2 rounded-md transition-colors',
            ghost: 'bg-transparent hover:bg-gray-100 text-gray-700 font-medium px-4 py-2 rounded-md transition-colors',
            accent: 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-medium px-4 py-2 rounded-md transition-all',
            danger: 'bg-red-600 hover:bg-red-700 text-white font-medium px-4 py-2 rounded-md transition-colors',
        },

        // Text
        text: {
            h1: 'text-3xl font-bold text-gray-900',
            h2: 'text-2xl font-bold text-gray-900',
            h3: 'text-xl font-semibold text-gray-900',
            h4: 'text-lg font-semibold text-gray-900',
            body: 'text-base text-gray-700',
            bodySecondary: 'text-sm text-gray-600',
            caption: 'text-xs text-gray-500',
            inverse: 'text-white',
        },

        // Form elements
        input: {
            base: 'w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
            error: 'w-full px-3 py-2 border border-red-300 rounded-md bg-white text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent',
        },

        // Badges/Pills
        badge: {
            default: 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800',
            primary: 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800',
            success: 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800',
            warning: 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800',
            error: 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800',
            accent: 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700',
        },

        // Layout
        layout: {
            container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
            page: 'min-h-screen bg-gray-50',
            sidebar: 'fixed left-0 top-0 z-40 h-screen w-64 bg-white border-r border-gray-200',
            main: 'flex-1 overflow-y-auto ml-0 md:ml-64',
        },

        // Navigation
        nav: {
            item: 'flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors',
            itemActive: 'flex items-center px-3 py-2 text-sm font-medium rounded-md bg-blue-50 text-blue-700 border-r-2 border-blue-600',
            itemInactive: 'flex items-center px-3 py-2 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50 hover:text-gray-900',
        },

        // States
        loading: 'animate-pulse bg-gray-200 rounded',
        disabled: 'opacity-50 cursor-not-allowed',
        focus: 'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
    },

    // Spacing
    spacing: {
        section: 'space-y-6',
        stack: 'space-y-4',
        inline: 'space-x-2',
        grid: 'grid gap-4',
    },

    // Animations
    animations: {
        fadeIn: 'animate-in fade-in duration-200',
        slideIn: 'animate-in slide-in-from-left duration-300',
        scaleIn: 'animate-in zoom-in duration-200',
        bounce: 'animate-bounce',
        pulse: 'animate-pulse',
        spin: 'animate-spin',
    },

    // Responsive
    responsive: {
        mobile: 'block md:hidden',
        desktop: 'hidden md:block',
        grid: {
            mobile: 'grid-cols-1',
            tablet: 'md:grid-cols-2',
            desktop: 'lg:grid-cols-3',
            wide: 'xl:grid-cols-4',
        }
    }
}

// Utility functions for dynamic styling
export const getThemeClasses = (variant: string, component: keyof typeof designSystem.components) => {
    return designSystem.components[component]?.[variant as keyof typeof designSystem.components[typeof component]] || '';
}

export const combineClasses = (...classes: string[]) => {
    return classes.filter(Boolean).join(' ');
}