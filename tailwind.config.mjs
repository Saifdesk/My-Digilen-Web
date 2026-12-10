import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: 'rgb(var(--color-primary) / <alpha-value>)',
        'on-primary': '#FFFFFF',
        'primary-container': 'rgb(var(--color-brand-container) / <alpha-value>)',
        'on-primary-container': '#FFFFFF',
        brand: 'rgb(var(--color-brand) / <alpha-value>)',
        'on-brand': '#FFFFFF',
        'brand-container': 'rgb(var(--color-brand-container) / <alpha-value>)',
        'on-brand-muted': 'rgb(var(--color-on-brand-muted) / <alpha-value>)',
        accent: 'rgb(var(--color-accent) / <alpha-value>)',
        'on-accent': '#FFFFFF',
        'accent-hover': 'rgb(var(--color-accent-hover) / <alpha-value>)',
        'accent-container': 'rgb(var(--color-accent-container) / <alpha-value>)',
        'on-accent-container': 'rgb(var(--color-on-accent-container) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
        'on-surface': 'rgb(var(--color-on-surface) / <alpha-value>)',
        'surface-container-low': 'rgb(var(--color-surface-low) / <alpha-value>)',
        'on-surface-container-low': 'rgb(var(--color-on-surface) / <alpha-value>)',
        'surface-container': 'rgb(var(--color-surface-container) / <alpha-value>)',
        'on-surface-variant': 'rgb(var(--color-on-surface-variant) / <alpha-value>)',
        outline: 'rgb(var(--color-outline) / <alpha-value>)',
        'outline-variant': 'rgb(var(--color-outline-variant) / <alpha-value>)',
        success: 'rgb(var(--color-success) / <alpha-value>)',
        'on-success': '#FFFFFF',
        'success-container': 'rgb(var(--color-success-container) / <alpha-value>)',
        'on-success-container': 'rgb(var(--color-on-success-container) / <alpha-value>)',
        error: 'rgb(var(--color-error) / <alpha-value>)',
        'on-error': '#FFFFFF',
        'error-container': 'rgb(var(--color-error-container) / <alpha-value>)',
        'on-error-container': 'rgb(var(--color-on-error-container) / <alpha-value>)',
      },
      borderRadius: {
        sm: '6px',
        DEFAULT: '8px',
        md: '12px',
        lg: '16px',
        full: '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        'section-mobile': '48px',
        'section-desktop': '80px',
        'page-margin-mobile': '20px',
        'page-margin-desktop': '32px',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Manrope"', 'sans-serif'],
        headline: ['"Plus Jakarta Sans"', '"Manrope"', 'sans-serif'],
        title: ['"Plus Jakarta Sans"', '"Manrope"', 'sans-serif'],
        body: ['"Manrope"', 'sans-serif'],
        label: ['"Manrope"', 'sans-serif'],
        mono: ['"Fragment Mono"', 'monospace'],
      },
      fontSize: {
        'display-lg': ['50px', { lineHeight: '58px', letterSpacing: '-0.03em', fontWeight: '800' }],
        'display-lg-mobile': ['33px', { lineHeight: '41px', letterSpacing: '-0.025em', fontWeight: '800' }],
        'headline-lg': [
          'clamp(1.875rem, 1.5rem + 1.15vw, 2.25rem)',
          { lineHeight: '1.24', letterSpacing: '-0.02em', fontWeight: '700' },
        ],
        'headline-lg-mobile': [
          'clamp(1.625rem, 1.45rem + 0.7vw, 1.875rem)',
          { lineHeight: '1.28', letterSpacing: '-0.018em', fontWeight: '700' },
        ],
        'headline-md': [
          'clamp(1.4375rem, 1.28rem + 0.5vw, 1.6875rem)',
          { lineHeight: '1.32', letterSpacing: '-0.015em', fontWeight: '700' },
        ],
        'headline-sm': [
          'clamp(1.25rem, 1.15rem + 0.35vw, 1.4375rem)',
          { lineHeight: '1.35', letterSpacing: '-0.01em', fontWeight: '600' },
        ],
        'title-md': [
          'clamp(1.0625rem, 1.02rem + 0.22vw, 1.1875rem)',
          { lineHeight: '1.42', letterSpacing: '0px', fontWeight: '600' },
        ],
        'body-lg': [
          'clamp(1.0625rem, 1.03rem + 0.22vw, 1.15625rem)',
          { lineHeight: '1.7', letterSpacing: '0px', fontWeight: '400' },
        ],
        'body-md': [
          'clamp(1rem, 0.98rem + 0.16vw, 1.09375rem)',
          { lineHeight: '1.68', letterSpacing: '0px', fontWeight: '400' },
        ],
        'body-sm': [
          'clamp(0.96875rem, 0.94rem + 0.14vw, 1.03125rem)',
          { lineHeight: '1.65', letterSpacing: '0px', fontWeight: '400' },
        ],
        'label-lg': [
          'clamp(0.9375rem, 0.91rem + 0.12vw, 1rem)',
          { lineHeight: '1.4', letterSpacing: '0px', fontWeight: '600' },
        ],
        'label-md': [
          'clamp(0.875rem, 0.85rem + 0.12vw, 0.9375rem)',
          { lineHeight: '1.4', letterSpacing: '0.005em', fontWeight: '600' },
        ],
        'label-sm': [
          'clamp(0.8125rem, 0.79rem + 0.1vw, 0.875rem)',
          { lineHeight: '1.4', letterSpacing: '0.02em', fontWeight: '600' },
        ],
        'mono-md': [
          'clamp(0.8125rem, 0.79rem + 0.1vw, 0.875rem)',
          { lineHeight: '1.45', letterSpacing: '0.03em', fontWeight: '400' },
        ],
      },
      transitionDuration: {
        'state-change': '150ms',
        'surface-enter': '220ms',
        'surface-exit': '150ms',
      },
      transitionDelay: {
        'state-change': '0ms',
        'surface-enter': '0ms',
        'surface-exit': '0ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
        'surface-exit': 'cubic-bezier(0.3, 0, 1, 1)',
      },
    },
  },
  plugins: [forms],
};
