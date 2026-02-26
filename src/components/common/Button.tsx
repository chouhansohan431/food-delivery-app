import React from 'react';
import {ActivityIndicator, Pressable, StyleSheet, Text} from 'react-native';
import {Theme} from '../../constants/theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'outline';
}

export const Button = React.memo(
  ({title, onPress, disabled, loading, variant = 'primary'}: ButtonProps) => {
    const isOutline = variant === 'outline';

    return (
      <Pressable
        disabled={disabled || loading}
        onPress={onPress}
        style={({pressed}) => [
          styles.button,
          isOutline ? styles.outlineButton : styles.primaryButton,
          (disabled || loading) && styles.disabled,
          pressed && styles.pressed,
        ]}>
        {loading ? (
          <ActivityIndicator color={isOutline ? Theme.colors.primary : Theme.colors.surface} />
        ) : (
          <Text style={[styles.title, isOutline ? styles.outlineTitle : styles.primaryTitle]}>
            {title}
          </Text>
        )}
      </Pressable>
    );
  },
);

const styles = StyleSheet.create({
  button: {
    height: 48,
    borderRadius: Theme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: Theme.spacing.sm,
  },
  primaryButton: {
    backgroundColor: Theme.colors.primary,
  },
  outlineButton: {
    borderWidth: 1,
    borderColor: Theme.colors.primary,
    backgroundColor: Theme.colors.surface,
  },
  title: {
    fontSize: Theme.typography.body,
    fontWeight: '700',
  },
  primaryTitle: {
    color: Theme.colors.surface,
  },
  outlineTitle: {
    color: Theme.colors.primary,
  },
  disabled: {
    opacity: 0.55,
  },
  pressed: {
    transform: [{scale: 0.99}],
  },
});
