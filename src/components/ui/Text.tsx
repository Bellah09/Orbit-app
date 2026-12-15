import { StyleSheet, Text as RNText, TextProps } from 'react-native';
import { colors, fonts } from '@/src/theme/tokens';

type Variant = 'display' | 'title' | 'heading' | 'body' | 'strong' | 'caption' | 'label';
type Props = TextProps & { variant?: Variant; muted?: boolean; color?: string };

export function Text({ variant = 'body', muted, color, style, ...rest }: Props) {
  return (
    <RNText
      {...rest}
      style={[styles[variant], muted ? { color: colors.muted } : null, color ? { color } : null, style]}
    />
  );
}

const styles = StyleSheet.create({
  display: { fontFamily: fonts.display, fontSize: 34, lineHeight: 36, letterSpacing: 0.6, color: colors.text },
  title: { fontFamily: fonts.display, fontSize: 28, lineHeight: 30, letterSpacing: 0.5, color: colors.text },
  heading: { fontFamily: fonts.semibold, fontSize: 16, color: colors.text },
  body: { fontFamily: fonts.body, fontSize: 14, lineHeight: 20, color: colors.text },
  strong: { fontFamily: fonts.semibold, fontSize: 14, color: colors.text },
  caption: { fontFamily: fonts.body, fontSize: 12, lineHeight: 16, color: colors.muted },
  label: {
    fontFamily: fonts.semibold,
    fontSize: 11,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: colors.muted,
  },
});
