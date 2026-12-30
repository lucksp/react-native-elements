import { useMemo } from 'react';
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native';

type NamedStyles<T> = {
  [P in keyof T]: ViewStyle | TextStyle | ImageStyle;
};

export const makeStyles =
  <P, T extends NamedStyles<T> | NamedStyles<any>>(
    styles: T | ((props: P) => T)
  ) =>
  (props?: P): T => {
    return useMemo(() => {
      return StyleSheet.create(
        typeof styles === 'function' ? styles(props) : styles
      );
    }, [props]);
  };
