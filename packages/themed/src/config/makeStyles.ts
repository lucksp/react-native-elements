import { useMemo } from 'react';
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { useTheme } from './ThemeProvider';
import { Colors } from './colors';
import { Theme } from './theme';

type NamedStyles<T> = {
  [P in keyof T]: ViewStyle | TextStyle | ImageStyle;
};

export const makeStyles =
  <T extends NamedStyles<T> | NamedStyles<any>, V>(
    styles:
      | T
      | ((
          theme: {
            colors: Colors;
          } & Theme,
          props: V
        ) => T)
  ) =>
  (props?: V): T => {
    const { theme } = useTheme();

    return useMemo(() => {
      const css =
        typeof styles === 'function'
          ? styles(theme, props ?? ({} as any))
          : styles;
      return StyleSheet.create(css);
    }, [props, theme]);
  };
