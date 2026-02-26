import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Theme} from '../../constants/theme';

interface HeaderProps {
  title: string;
  subtitle?: string;
  onBackPress?: () => void;
  rightActionText?: string;
  onRightActionPress?: () => void;
}

export const Header = React.memo(
  ({title, subtitle, onBackPress, rightActionText, onRightActionPress}: HeaderProps) => {
    return (
      <View style={styles.wrapper}>
        <View style={styles.row}>
          {onBackPress ? (
            <Pressable onPress={onBackPress} style={styles.backButton}>
              <Ionicons name="chevron-back" size={20} color={Theme.colors.textPrimary} />
            </Pressable>
          ) : (
            <View style={styles.backPlaceholder} />
          )}

          <View style={styles.centerContent}>
            <Text style={styles.title}>{title}</Text>
            {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
          </View>

          {rightActionText ? (
            <Pressable onPress={onRightActionPress} style={styles.rightButton}>
              <Text style={styles.rightText}>{rightActionText}</Text>
            </Pressable>
          ) : (
            <View style={styles.backPlaceholder} />
          )}
        </View>
      </View>
    );
  },
);

const styles = StyleSheet.create({
  wrapper: {
    paddingVertical: Theme.spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Theme.radius.md,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    backgroundColor: Theme.colors.surface,
  },
  backPlaceholder: {
    width: 40,
    height: 40,
  },
  backText: {
    fontSize: Theme.typography.h3,
    color: Theme.colors.textPrimary,
    fontWeight: '700',
  },
  centerContent: {
    flex: 1,
    paddingHorizontal: Theme.spacing.md,
  },
  title: {
    fontSize: Theme.typography.h3,
    color: Theme.colors.textPrimary,
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 2,
    fontSize: Theme.typography.small,
    color: Theme.colors.textSecondary,
    textAlign: 'center',
  },
  rightButton: {
    minWidth: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rightText: {
    color: Theme.colors.primary,
    fontWeight: '600',
  },
});
