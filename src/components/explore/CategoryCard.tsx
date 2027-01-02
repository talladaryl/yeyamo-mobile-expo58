import { TouchableOpacity, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Icon } from '@/components/ui/Icon';
import type { Category } from '@/features/explore/types';
import { useThemeStore } from '@/features/theme/theme.store';
import { useAppLanguage } from '@/features/language/useT';
import { categoryLabel } from '@/features/places/place-cover';

type CategoryCardProps = {
  category: Category;
  onPress: () => void;
};

// Photos réelles déjà référencées dans l'application. Une catégorie inconnue garde son icône serveur.
const CATEGORY_PHOTOS: Record<string, string> = {
  restaurant: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=360',
  restaurants: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=360',
  hotel: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=360',
  hotels: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=360',
  culture: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=360',
  loisir: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=360',
  experiences: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=360',
  nature: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=360',
  attractions: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=360',
  commerce: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=360',
  events: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=360',
  artworks: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=360',
  artisans: 'https://images.unsplash.com/photo-1606722590583-6951b5ea92ad?w=360',
};

export function CategoryCard({ category, onPress }: CategoryCardProps) {
  const language = useAppLanguage();
  const colors = useThemeStore((state) => state.colors);
  const label = categoryLabel(category, language);
  const photo = CATEGORY_PHOTOS[category.id.trim().toLowerCase()];
  return (
    <TouchableOpacity
      onPress={onPress}
      className="overflow-hidden rounded-2xl"
      style={{ width: 112, height: 112, backgroundColor: colors.elevated }}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <View style={{ width: 112, height: 112, alignItems: 'center', justifyContent: 'center' }}>
        {photo ? <Image source={{ uri: photo }} style={{ position: 'absolute', width: 112, height: 112 }} contentFit="cover" transition={180} /> : <Icon library={category.iconLibrary} name={category.icon} size={30} color={colors.primary} />}
        {photo ? <LinearGradient colors={['rgba(5, 10, 20, 0)', 'rgba(5, 10, 20, 0.82)']} style={{ position: 'absolute', width: 112, height: 112 }} /> : null}
        <Text className="absolute bottom-2 left-2 right-2 text-center text-xs font-extrabold text-white" style={photo ? undefined : { color: colors.text }} numberOfLines={2}>{label}</Text>
      </View>
    </TouchableOpacity>
  );
}
