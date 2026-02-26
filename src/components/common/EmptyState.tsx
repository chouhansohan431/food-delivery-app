import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Theme} from '../../constants/theme';

interface EmptyStateProps {
  title: string;
  subtitle: string;
}

export const EmptyState = React.memo(({title, subtitle}: EmptyStateProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    padding: Theme.spacing.xxxl,
    alignItems: 'center',
  },
  title: {
    fontSize: Theme.typography.h3,
    fontWeight: '700',
    color: Theme.colors.textPrimary,
  },
  subtitle: {
    marginTop: Theme.spacing.sm,
    textAlign: 'center',
    color: Theme.colors.textSecondary,
  },
});
