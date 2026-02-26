import React from 'react';
import {StyleSheet, TextInput, View} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Theme} from '../../constants/theme';
import {moderateScale} from '../../utils/responsive';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
}

export const SearchBar = React.memo(({value, onChangeText}: SearchBarProps) => {
  return (
    <View style={styles.container}>
      <Ionicons
        name="search-outline"
        size={20}
        color={Theme.colors.textSecondary}
        style={styles.icon}
      />
      <TextInput
        placeholder="Search for milk, bread, fruits..."
        placeholderTextColor={Theme.colors.textSecondary}
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Theme.radius.pill,
    backgroundColor: Theme.colors.surface,
    paddingHorizontal: Theme.spacing.md,
    marginBottom: Theme.spacing.lg,
    // Soft shadow / elevation
    shadowColor: Theme.colors.shadow,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.06,
    shadowRadius: 10,
    marginTop: Theme.spacing.lg,
    elevation: 3,
  },
  icon: {
    marginRight: Theme.spacing.sm,
  },
  input: {
    flex: 1,
    height: moderateScale(44),
    color: Theme.colors.textPrimary,
  },
});
