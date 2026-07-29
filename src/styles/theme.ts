import { ThemeMode } from '../types';

export const colors = {
  light: {
    background: '#F5F7FB',
    surface: '#FFFFFF',
    text: '#1B1D22',
    muted: '#68707D',
    primary: '#1F8A70',
    border: '#DEE3EA',
    danger: '#D84A4A',
  },
  dark: {
    background: '#0F141A',
    surface: '#18212B',
    text: '#F5F8FF',
    muted: '#9AA8BA',
    primary: '#38B093',
    border: '#2A3747',
    danger: '#F06A6A',
  },
};

export const getTheme = (mode: ThemeMode) => colors[mode];
