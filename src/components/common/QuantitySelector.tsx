import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {Theme} from '../../constants/theme';

interface QuantitySelectorProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

export const QuantitySelector = React.memo(
  ({quantity, onIncrease, onDecrease}: QuantitySelectorProps) => {
    return (
      <View style={styles.wrapper}>
        <Pressable onPress={onDecrease} style={styles.button}>
          <Text style={styles.symbol}>-</Text>
        </Pressable>
        <Text style={styles.quantity}>{quantity}</Text>
        <Pressable onPress={onIncrease} style={styles.button}>
          <Text style={styles.symbol}>+</Text>
        </Pressable>
      </View>
    );
  },
);

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: Theme.radius.md,
    alignSelf: 'flex-start',
    backgroundColor: Theme.colors.surface,
  },
  button: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  symbol: {
    color: Theme.colors.textPrimary,
    fontSize: Theme.typography.h3,
    fontWeight: '700',
  },
  quantity: {
    minWidth: 34,
    textAlign: 'center',
    fontSize: Theme.typography.body,
    fontWeight: '600',
    color: Theme.colors.textPrimary,
  },
});
