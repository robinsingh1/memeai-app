import { StyleSheet, ScrollView, View, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { getTrendingTemplates } from '@/data/memeTemplates';

export default function TrendingScreen() {
  const trendingTemplates = getTrendingTemplates();

  const handleTemplatePress = (templateId: string) => {
    router.push({
      pathname: '/editor',
      params: { templateId }
    });
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <ThemedText type="title" style={styles.header}>🔥 Trending Memes</ThemedText>
        <ThemedText style={styles.subtitle}>The hottest meme templates right now</ThemedText>
        
        <View style={styles.grid}>
          {trendingTemplates.map((template, index) => (
            <TouchableOpacity
              key={template.id}
              style={[styles.templateCard, index < 3 && styles.topThree]}
              onPress={() => handleTemplatePress(template.id)}
            >
              {index < 3 && (
                <View style={styles.rankBadge}>
                  <ThemedText style={styles.rankText}>#{index + 1}</ThemedText>
                </View>
              )}
              <Image source={{ uri: template.imageUrl }} style={styles.templateImage} />
              <View style={styles.cardContent}>
                <ThemedText style={styles.templateName}>{template.name}</ThemedText>
                <ThemedText style={styles.categoryText}>{template.category}</ThemedText>
              </View>
              <View style={styles.trendingIndicator}>
                <ThemedText style={styles.fireEmoji}>🔥</ThemedText>
              </View>
            </TouchableOpacity>
          ))}
        </View>
        
        <View style={styles.aiSection}>
          <ThemedText type="subtitle" style={styles.aiTitle}>✨ AI Meme Generator</ThemedText>
          <ThemedText style={styles.aiSubtitle}>Coming Soon!</ThemedText>
          <TouchableOpacity style={styles.aiCard} disabled>
            <ThemedText style={styles.aiText}>Generate memes with AI</ThemedText>
            <ThemedText style={styles.aiDescription}>
              Describe your meme idea and let AI create it for you
            </ThemedText>
          </TouchableOpacity>
        </View>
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
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    opacity: 0.7,
    marginBottom: 32,
    fontSize: 16,
  },
  grid: {
    gap: 16,
    marginBottom: 40,
  },
  templateCard: {
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
    flexDirection: 'row',
    padding: 12,
  },
  topThree: {
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    borderWidth: 2,
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  rankBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#FFD700',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    zIndex: 1,
  },
  rankText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#000',
  },
  templateImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 16,
  },
  cardContent: {
    flex: 1,
    justifyContent: 'center',
  },
  templateName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  categoryText: {
    fontSize: 14,
    opacity: 0.7,
    textTransform: 'capitalize',
  },
  trendingIndicator: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  fireEmoji: {
    fontSize: 24,
  },
  aiSection: {
    marginTop: 20,
  },
  aiTitle: {
    textAlign: 'center',
    marginBottom: 8,
  },
  aiSubtitle: {
    textAlign: 'center',
    opacity: 0.7,
    marginBottom: 16,
  },
  aiCard: {
    backgroundColor: 'rgba(138, 43, 226, 0.1)',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    opacity: 0.6,
  },
  aiText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  aiDescription: {
    textAlign: 'center',
    opacity: 0.8,
    fontSize: 14,
  },
});
