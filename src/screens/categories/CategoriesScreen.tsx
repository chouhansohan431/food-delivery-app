import React from 'react';
import {FlatList, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Theme} from '../../constants/theme';
import {CATEGORIES} from '../../data/categories';

export const CategoriesScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Browse by category</Text>
        <Text style={styles.subtitle}>Shop milk, fruits, vegetables, bakery and more</Text>

        <FlatList
          data={CATEGORIES}
          numColumns={2}
          keyExtractor={item => item.id}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          renderItem={({item}) => (
            <View style={styles.card}>
              <View style={styles.iconCircle}>
                <Ionicons
                  name={
                    item.name === 'Milk'
                      ? 'water-outline'
                      : item.name === 'Fruits'
                      ? 'nutrition-outline'
                      : item.name === 'Vegetables'
                      ? 'leaf-outline'
                      : 'basket-outline'
                  }
                  size={24}
                  color={Theme.colors.primary}
                />
              </View>
              <Text style={styles.cardLabel}>{item.name}</Text>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: Theme.spacing.lg,
    paddingTop: Theme.spacing.md,
  },
  title: {
    fontSize: Theme.typography.h2,
    fontWeight: '800',
    color: Theme.colors.textPrimary,
  },
  subtitle: {
    marginTop: Theme.spacing.xs,
    marginBottom: Theme.spacing.lg,
    color: Theme.colors.textSecondary,
  },
  listContent: {
    paddingBottom: Theme.spacing.xxxl,
  },
  row: {
    justifyContent: 'space-between',
  },
  card: {
    flex: 1,
    marginBottom: Theme.spacing.md,
    marginHorizontal: Theme.spacing.xs,
    borderRadius: Theme.radius.lg,
    backgroundColor: Theme.colors.surface,
    paddingVertical: Theme.spacing.xl,
    alignItems: 'center',
    shadowColor: Theme.colors.shadow,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#ECFDF3',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Theme.spacing.sm,
  },
  cardLabel: {
    fontWeight: '700',
    color: Theme.colors.textPrimary,
  },
});

