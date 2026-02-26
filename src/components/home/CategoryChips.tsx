import React from 'react';
import {FlatList, Pressable, StyleSheet, Text} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Theme} from '../../constants/theme';
import {Category} from '../../types/models';

interface CategoryChipsProps {
  categories: Category[];
  selectedCategory: string;
  onSelect: (category: string) => void;
}

const AllCategory = {id: 'cat-0', name: 'All'};

const getCategoryIcon = (name: string) => {
  switch (name) {
    case 'Milk':
      return 'water-outline';
    case 'Fruits':
      return 'nutrition-outline';
    case 'Vegetables':
      return 'leaf-outline';
    case 'Bakery':
      return 'basket-outline';
    default:
      return 'pricetag-outline';
  }
};

export const CategoryChips = React.memo(
  ({categories, selectedCategory, onSelect}: CategoryChipsProps) => {
    const data = [AllCategory, ...categories];

    return (
      <FlatList
        data={data}
        horizontal
        keyExtractor={item => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({item}) => {
          const active = selectedCategory === item.name;
          return (
            <Pressable
              onPress={() => onSelect(item.name)}
              style={[styles.chip, active && styles.activeChip]}>
              <Ionicons
                name={getCategoryIcon(item.name)}
                size={16}
                color={active ? Theme.colors.surface : Theme.colors.textSecondary}
                style={styles.icon}
              />
              <Text style={[styles.label, active && styles.activeLabel]}>{item.name}</Text>
            </Pressable>
          );
        }}
      />
    );
  },
);

const styles = StyleSheet.create({
  list: {
    paddingBottom: Theme.spacing.md,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.radius.pill,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    backgroundColor: Theme.colors.surface,
    marginRight: Theme.spacing.sm,
    shadowColor: Theme.colors.shadow,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  activeChip: {
    backgroundColor: Theme.colors.primary,
    borderColor: Theme.colors.primary,
  },
  icon: {
    marginRight: Theme.spacing.xs,
  },
  label: {
    fontWeight: '600',
    color: Theme.colors.textPrimary,
  },
  activeLabel: {
    color: Theme.colors.surface,
  },
});
