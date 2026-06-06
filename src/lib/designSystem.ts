export const designSystem = {
  colors: {
    bg: '#050913',
    text: '#F4F3EF', 
    accent: '#1E5E7A',
    secondary: '#C1874A'
  },
  typography: {
    display: 'Cormorant Garamond',
    body: 'Space Grotesk'
  },
  spacing: {
    base: 4,
    steps: [16, 24, 40, 64],
    sectionPadding: {
      desktop: '80px 120px',
      mobile: '56px 80px'
    },
    maxWidth: '1040px',
    gutter: {
      desktop: '32px',
      mobile: '24px'
    }
  },
  iconography: {
    style: 'Minimal line-based',
    strokeWidth: '1.5'
  }
} as const;