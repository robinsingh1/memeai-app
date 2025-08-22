import { StyleSheet, ScrollView, TouchableOpacity, View } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { memeTemplates, getTemplatesByCategory } from '@/data/memeTemplates';

export default function TemplatesScreen() {
  const categories = ['classics', 'trending', 'reaction', 'decision'];

  const handleTemplatePress = (templateId: string) => {
    router.push({
      pathname: '/editor',
      params: { templateId }
    });
  };

  const renderTemplateGrid = (templates: typeof memeTemplates) => (
    <View style={styles.grid}>
      {templates.map((template) => (
        <TouchableOpacity
          key={template.id}
          style={styles.templateCard}
          onPress={() => handleTemplatePress(template.id)}
        >
          <Image source={{ uri: template.imageUrl }} style={styles.templateImage} />
          <ThemedText style={styles.templateName}>{template.name}</ThemedText>
          {template.trending && (
            <View style={styles.trendingBadge}>
              <ThemedText style={styles.trendingText}>🔥</ThemedText>
            </View>
          )}
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <ThemedText type="title" style={styles.header}>Meme Templates</ThemedText>
        
        {categories.map((category) => {
          const categoryTemplates = getTemplatesByCategory(category);
          if (categoryTemplates.length === 0) return null;
          
          return (
            <View key={category} style={styles.categorySection}>
              <ThemedText type="subtitle" style={styles.categoryTitle}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </ThemedText>
              {renderTemplateGrid(categoryTemplates)}
            </View>
          );
        })}
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    textAlign: 'center',
    marginBottom: 24,
  },
  categorySection: {
    marginBottom: 32,
  },
  categoryTitle: {
    marginBottom: 16,
    paddingLeft: 4,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  templateCard: {
    width: '48%',
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  templateImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  templateName: {
    padding: 12,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  trendingBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(255, 69, 0, 0.9)',
    borderRadius: 12,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  trendingText: {
    fontSize: 12,
    color: 'white',
  },
});
