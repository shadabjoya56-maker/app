import { useColorScheme } from 'react-native';
import colors from '@/constants/colors';

type ColorScheme = keyof typeof colors extends infer K
  ? K extends 'radius'
    ? never
    : K
  : never;

export function useColors() {
  const scheme = useColorScheme();
  const key: ColorScheme = (scheme === 'dark' && 'dark' in colors
    ? 'dark'
    : 'light') as ColorScheme;
  const palette = (colors as any)[key] ?? colors.light;
  return { ...palette, radius: colors.radius } as typeof colors.light & {
    radius: number;
  };
}
