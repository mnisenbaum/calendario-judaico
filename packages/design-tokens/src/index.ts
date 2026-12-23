export const colors = {
  light: {
    bgPrimary: '#F5F2EB',
    bgSecondary: '#E5DED1',
    bgSurface: '#FAF8F4',
    bgSurfaceElevated: '#FFFFFF',
    borderSubtle: '#DDD5C7',
    primary: '#4F6D7A',
    primaryHover: '#3F5A66',
    primarySoft: '#E4ECEF',
    accent: '#DDA15E',
    accentHover: '#C98B45',
    accentSoft: '#F8ECD9',
    textPrimary: '#2E3335',
    textSecondary: '#5E6467',
    textMuted: '#7D8487',
    success: '#4B7B5C',
    warning: '#B57428',
  },
  dark: {
    bgPrimary: '#161B1E',
    bgSecondary: '#1F262A',
    bgSurface: '#222A2F',
    bgSurfaceElevated: '#2A343A',
    borderSubtle: '#344047',
    primary: '#86AAB8',
    primaryHover: '#9BBAC6',
    primarySoft: '#25353C',
    accent: '#E3AD6D',
    accentHover: '#EDBE85',
    accentSoft: '#3A2E20',
    textPrimary: '#F0ECE4',
    textSecondary: '#B5BDBF',
    textMuted: '#889296',
    success: '#6FA382',
    warning: '#E3AD6D',
  },
} as const;

export const typography = {
  fontSerif: "'Lora', Georgia, 'Times New Roman', serif",
  fontSans: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  fontHebrewSerif: "'Frank Ruhl Libre', 'SBL Hebrew', 'Times New Roman', serif",
  fontHebrewSans: "'Heebo', 'Assistant', Arial, sans-serif",
} as const;

export type ThemeMode = 'light' | 'dark' | 'system';
