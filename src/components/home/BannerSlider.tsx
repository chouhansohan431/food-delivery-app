import React from 'react';
import {Dimensions, FlatList, StyleSheet, Text, View} from 'react-native';
import {Theme} from '../../constants/theme';
import {Banner} from '../../types/models';

const {width} = Dimensions.get('window');
const CARD_WIDTH = width * 0.86;

interface BannerSliderProps {
  banners: Banner[];
}

export const BannerSlider = React.memo(({banners}: BannerSliderProps) => {
  return (
    <FlatList
      data={banners}
      horizontal
      keyExtractor={item => item.id}
      showsHorizontalScrollIndicator={false}
      pagingEnabled
      contentContainerStyle={styles.list}
      renderItem={({item}) => (
        <View style={[styles.banner, {backgroundColor: item.backgroundColor}]}> 
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.subtitle}>{item.subtitle}</Text>
        </View>
      )}
    />
  );
});

const styles = StyleSheet.create({
  list: {
    paddingBottom: Theme.spacing.lg,
    paddingRight: Theme.spacing.lg,
  },
  banner: {
    width: CARD_WIDTH,
    borderRadius: Theme.radius.lg,
    padding: Theme.spacing.lg,
    marginRight: Theme.spacing.md,
    shadowColor: Theme.colors.shadow,
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  title: {
    fontSize: Theme.typography.h3,
    fontWeight: '700',
    color: Theme.colors.textPrimary,
  },
  subtitle: {
    marginTop: Theme.spacing.xs,
    color: Theme.colors.textSecondary,
    fontSize: Theme.typography.body,
  },
});
