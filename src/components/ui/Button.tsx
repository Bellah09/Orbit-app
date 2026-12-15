import { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { colors, fonts, radius } from '@/src/theme/tokens';
import { Text } from './Text';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
type Props = {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  small?: boolean;
  icon?: ReactNode;
  disabled?: boolean;
};

const bg: Record<Variant, string> = {
  primary: colors.primary,
  secondary: colors.secondary,
  outline: 'transparent',
  ghost: 'transparent',
  destructive: colors.danger,
};
const fg: Record<Variant, string> = {
  primary: colors.primaryText,
  secondary: colors.text,
  outline: colors.text,
  ghost: colors.text,
  destructive: '#FFFFFF',
};

export function Button({ label, onPress, variant = 'primary', small, icon, disabled }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        {
          height: small ? 36 : 48,
          backgroundColor: bg[variant],
          borderColor: variant === 'outline' ? colors.outline : 'transparent',
          opacity: disabled ? 0.5 : pressed ? 0.85 : 1,
        },
      ]}
    >
      {icon ? <View style={{ marginRight: 8 }}>{icon}</View> : null}
      <Text style={{ fontFamily: fonts.semibold, fontSize: small ? 13 : 15, color: fg[variant] }}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    borderRadius: radius.md,
    borderWidth: 1,
  },
});
