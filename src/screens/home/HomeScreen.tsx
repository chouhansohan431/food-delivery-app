import React, {useCallback, useMemo, useState} from 'react';
import {FlatList, Pressable, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {BANNERS} from '../../data/banners';
import {LOCATIONS} from '../../data/locations';
import {CategoryChips} from '../../components/home/CategoryChips';
import {BannerSlider} from '../../components/home/BannerSlider';
import {ProductCard} from '../../components/home/ProductCard';
import {SearchBar} from '../../components/home/SearchBar';
import {Theme} from '../../constants/theme';
import {useDebounce} from '../../hooks/useDebounce';
import {useAppDispatch, useAppSelector} from '../../redux/hooks';
import {setLocation} from '../../redux/slices/appSlice';
import {setSearchText, setSelectedCategory, selectFilteredProducts, selectCategories} from '../../redux/slices/productsSlice';
import {CategoryType} from '../../types/models';
import {HomeStackParamList} from '../../types/navigation';

type Props = NativeStackScreenProps<HomeStackParamList, 'Home'>;

export const HomeScreen = ({navigation}: Props) => {
  const dispatch = useAppDispatch();
  const selectedCategory = useAppSelector(state => state.products.selectedCategory);
  const rawSearch = useAppSelector(state => state.products.searchText);
  const locationId = useAppSelector(state => state.app.selectedLocationId);
  const products = useAppSelector(selectFilteredProducts);
  const categories = useMemo(() => selectCategories(), []);
  const debouncedSearch = useDebounce(rawSearch);

  const locationName = useMemo(
    () => LOCATIONS.find(item => item.id === locationId)?.name ?? 'Downtown',
    [locationId],
  );

  const [locationDropdownVisible, setLocationDropdownVisible] = useState(false);

  const onChangeSearch = useCallback(
    (text: string) => {
      dispatch(setSearchText(text));
    },
    [dispatch],
  );

  const onCategorySelect = useCallback(
    (category: string) => {
      dispatch(setSelectedCategory(category as CategoryType | 'All'));
    },
    [dispatch],
  );

  const goToDetails = useCallback(
    (productId: string) => {
      navigation.navigate('ProductDetails', {productId});
    },
    [navigation],
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <FlatList
          data={products}
          keyExtractor={item => item.id}
          numColumns={2}
          removeClippedSubviews
          maxToRenderPerBatch={8}
          windowSize={5}
          initialNumToRender={8}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={styles.column}
          ListHeaderComponent={
            <View>
              <View style={styles.topRow}>
                <View style={styles.locationInfo}>
                  <Text style={styles.locationLabel}>Current Location</Text>
                  <Pressable
                    style={styles.locationTitleRow}
                    onPress={() => setLocationDropdownVisible(prev => !prev)}>
                    <Ionicons
                      name="location-outline"
                      size={18}
                      color={Theme.colors.primary}
                      style={styles.locationIcon}
                    />
                    <Text style={styles.locationTitle}>{locationName}</Text>
                    <Ionicons
                      name={locationDropdownVisible ? 'chevron-up' : 'chevron-down'}
                      size={16}
                      color={Theme.colors.textSecondary}
                    />
                  </Pressable>
                  <Text style={styles.locationSubtitle}>Delivering fresh groceries to you</Text>
                </View>
                <Pressable style={styles.profileButton}>
                  <Feather name="user" size={20} color={Theme.colors.surface} />
                </Pressable>
              </View>

                {locationDropdownVisible && (
                  <View style={styles.locationDropdown}>
                    {LOCATIONS.map(item => {
                      const isActive = item.id === locationId;
                      return (
                        <Pressable
                          key={item.id}
                          style={[
                            styles.locationDropdownItem,
                            isActive && styles.locationDropdownItemActive,
                          ]}
                          onPress={() => {
                            dispatch(setLocation(item.id));
                            setLocationDropdownVisible(false);
                          }}>
                          <Ionicons
                            name="location-outline"
                            size={16}
                            color={
                              isActive ? Theme.colors.primaryDark : Theme.colors.textSecondary
                            }
                            style={styles.locationDropdownIcon}
                          />
                          <Text
                            style={[
                              styles.locationDropdownText,
                              isActive && styles.locationDropdownTextActive,
                            ]}>
                            {item.name}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                )}

              <SearchBar value={rawSearch} onChangeText={onChangeSearch} />

              <CategoryChips
                categories={categories}
                selectedCategory={selectedCategory}
                onSelect={onCategorySelect}
              />

              <BannerSlider banners={BANNERS} />

              <View style={styles.productsHeaderRow}>
                <Text style={styles.resultTitle}>Recommended for you</Text>
                <Text style={styles.resultCount}>{products.length} items</Text>
              </View>
            </View>
          }
          renderItem={({item}) => <ProductCard product={item} onPress={goToDetails} />}
          ListEmptyComponent={
            <View style={styles.emptyWrap}>
              <Text style={styles.emptyText}>No products found for "{debouncedSearch}".</Text>
            </View>
          }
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
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Theme.spacing.md,
  },
  locationInfo: {
    flex: 1,
    paddingRight: Theme.spacing.md,
  },
  locationLabel: {
    fontSize: Theme.typography.small,
    color: Theme.colors.textSecondary,
  },
  locationTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Theme.spacing.xs,
  },
  locationIcon: {
    marginRight: 4,
  },
  locationTitle: {
    fontSize: Theme.typography.h2,
    fontWeight: '800',
    color: Theme.colors.textPrimary,
    marginRight: Theme.spacing.xs,
  },
  locationSubtitle: {
    marginTop: 2,
    fontSize: Theme.typography.small,
    color: Theme.colors.textSecondary,
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationDropdown: {
    marginTop: Theme.spacing.sm,
    marginBottom: Theme.spacing.sm,
    borderRadius: Theme.radius.lg,
    backgroundColor: Theme.colors.surface,
    paddingVertical: Theme.spacing.xs,
    shadowColor: Theme.colors.shadow,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  locationChip: {
    marginRight: Theme.spacing.sm,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: Theme.radius.pill,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.xs,
    backgroundColor: Theme.colors.surface,
  },
  locationChipActive: {
    borderColor: Theme.colors.primary,
    backgroundColor: Theme.colors.primary,
  },
  locationText: {
    color: Theme.colors.textPrimary,
    fontWeight: '600',
  },
  locationTextActive: {
    color: Theme.colors.surface,
  },
  currentLocation: {
    marginTop: Theme.spacing.xs,
    color: Theme.colors.textSecondary,
    marginBottom: Theme.spacing.sm,
  },
  resultTitle: {
    fontSize: Theme.typography.h3,
    fontWeight: '700',
    marginBottom: Theme.spacing.sm,
    color: Theme.colors.textPrimary,
  },
  productsHeaderRow: {
    marginTop: Theme.spacing.md,
    marginBottom: Theme.spacing.sm,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  resultCount: {
    color: Theme.colors.textSecondary,
    fontSize: Theme.typography.small,
  },
  locationDropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Theme.spacing.sm,
    paddingHorizontal: Theme.spacing.lg,
  },
  locationDropdownItemActive: {
    backgroundColor: '#ECFDF3',
  },
  locationDropdownIcon: {
    marginRight: Theme.spacing.sm,
  },
  locationDropdownText: {
    color: Theme.colors.textPrimary,
    fontWeight: '500',
  },
  locationDropdownTextActive: {
    color: Theme.colors.primaryDark,
    fontWeight: '700',
  },
  listContent: {
    paddingBottom: 80,
  },
  column: {
    justifyContent: 'space-between',
  },
  emptyWrap: {
    alignItems: 'center',
    paddingVertical: Theme.spacing.xxxl,
  },
  emptyText: {
    color: Theme.colors.textSecondary,
  },
});
