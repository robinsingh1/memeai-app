import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  PanResponder,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import * as Sharing from 'expo-sharing';
import * as FileSystem from 'expo-file-system';
import { captureRef } from 'react-native-view-shot';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { getTemplateById, type TextArea } from '@/data/memeTemplates';

const { width: screenWidth } = Dimensions.get('window');
const MEME_WIDTH = screenWidth - 40;
const MEME_HEIGHT = MEME_WIDTH;

interface MemeText extends TextArea {
  text: string;
}

export default function EditorScreen() {
  const { templateId, imageUri } = useLocalSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const memeRef = useRef<View>(null);
  
  const template = typeof templateId === 'string' ? getTemplateById(templateId) : null;
  const sourceImageUri = typeof imageUri === 'string' ? imageUri : template?.imageUrl;
  
  const [memeTexts, setMemeTexts] = useState<MemeText[]>(() => {
    if (template) {
      return template.textAreas.map(area => ({
        ...area,
        text: area.defaultText
      }));
    }
    return [
      {
        id: 'top',
        text: 'TOP TEXT',
        x: 50,
        y: 10,
        width: 80,
        height: 20,
        fontSize: 32,
        color: '#FFFFFF',
        fontFamily: 'System',
        textAlign: 'center' as const,
        strokeColor: '#000000',
        strokeWidth: 2,
        defaultText: 'TOP TEXT'
      },
      {
        id: 'bottom',
        text: 'BOTTOM TEXT',
        x: 50,
        y: 80,
        width: 80,
        height: 20,
        fontSize: 32,
        color: '#FFFFFF',
        fontFamily: 'System',
        textAlign: 'center' as const,
        strokeColor: '#000000',
        strokeWidth: 2,
        defaultText: 'BOTTOM TEXT'
      }
    ];
  });

  const [selectedTextId, setSelectedTextId] = useState<string | null>(null);
  const [selectedText, setSelectedText] = useState<MemeText | null>(null);

  const updateMemeText = (id: string, updates: Partial<MemeText>) => {
    setMemeTexts(prev => prev.map(item => 
      item.id === id ? { ...item, ...updates } : item
    ));
    
    if (selectedTextId === id) {
      setSelectedText(prev => prev ? { ...prev, ...updates } : null);
    }
  };

  const createPanResponder = (textId: string) => {
    return PanResponder.create({
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        const textItem = memeTexts.find(t => t.id === textId);
        setSelectedTextId(textId);
        setSelectedText(textItem || null);
      },
      onPanResponderMove: (_, gestureState) => {
        const newX = Math.max(0, Math.min(100, (gestureState.dx / MEME_WIDTH) * 100 + 
          (memeTexts.find(t => t.id === textId)?.x || 0)));
        const newY = Math.max(0, Math.min(100, (gestureState.dy / MEME_HEIGHT) * 100 + 
          (memeTexts.find(t => t.id === textId)?.y || 0)));
        
        updateMemeText(textId, { x: newX, y: newY });
      },
    });
  };

  const saveMeme = async () => {
    if (!memeRef.current) return;
    
    setIsLoading(true);
    try {
      const uri = await captureRef(memeRef.current, {
        format: 'png',
        quality: 1,
      });
      
      const fileName = `meme_${Date.now()}.png`;
      const newUri = FileSystem.documentDirectory + fileName;
      await FileSystem.copyAsync({ from: uri, to: newUri });
      
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(newUri);
      } else {
        Alert.alert('Success', 'Meme saved to device!');
      }
    } catch {
      Alert.alert('Error', 'Failed to save meme');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.memeContainer}>
          <View ref={memeRef} style={styles.memeCanvas}>
            {sourceImageUri && (
              <Image source={{ uri: sourceImageUri }} style={styles.memeImage} />
            )}
            
            {memeTexts.map((textItem) => {
              const panResponder = createPanResponder(textItem.id);
              return (
                <View
                  key={textItem.id}
                  {...panResponder.panHandlers}
                  style={[
                    styles.textContainer,
                    {
                      left: `${textItem.x - textItem.width / 2}%`,
                      top: `${textItem.y - textItem.height / 2}%`,
                      width: `${textItem.width}%`,
                      height: `${textItem.height}%`,
                    },
                    selectedTextId === textItem.id && styles.selectedText,
                  ]}
                >
                  <ThemedText
                    style={[
                      styles.memeText,
                      {
                        fontSize: textItem.fontSize,
                        color: textItem.color,
                        textAlign: textItem.textAlign,
                        textShadowColor: textItem.strokeColor,
                        textShadowOffset: { width: textItem.strokeWidth, height: textItem.strokeWidth },
                        textShadowRadius: textItem.strokeWidth,
                      },
                    ]}
                  >
                    {textItem.text}
                  </ThemedText>
                </View>
              );
            })}
          </View>
        </View>

        {selectedText && (
          <View style={styles.editPanel}>
            <ThemedText style={styles.panelTitle}>Edit Text</ThemedText>
            
            <TextInput
              style={styles.textInput}
              value={selectedText.text}
              onChangeText={(text) => updateMemeText(selectedText.id, { text })}
              placeholder="Enter meme text"
              multiline
            />
            
            <View style={styles.controlsRow}>
              <TouchableOpacity 
                style={styles.controlButton}
                onPress={() => updateMemeText(selectedText.id, { 
                  fontSize: Math.max(12, selectedText.fontSize - 4) 
                })}
              >
                <ThemedText>A-</ThemedText>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.controlButton}
                onPress={() => updateMemeText(selectedText.id, { 
                  fontSize: Math.min(48, selectedText.fontSize + 4) 
                })}
              >
                <ThemedText>A+</ThemedText>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.controlButton, { backgroundColor: selectedText.color }]}
                onPress={() => {
                  const colors = ['#FFFFFF', '#000000', '#FF0000', '#00FF00', '#0000FF', '#FFFF00'];
                  const currentIndex = colors.indexOf(selectedText.color);
                  const nextColor = colors[(currentIndex + 1) % colors.length];
                  updateMemeText(selectedText.id, { color: nextColor });
                }}
              >
                <ThemedText style={{ color: selectedText.color === '#FFFFFF' ? '#000' : '#FFF' }}>
                  Color
                </ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity 
          style={styles.actionButton} 
          onPress={() => router.back()}
        >
          <IconSymbol size={24} name="xmark" color="#FF3B30" />
          <ThemedText>Cancel</ThemedText>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.actionButton, styles.saveButton]} 
          onPress={saveMeme}
          disabled={isLoading}
        >
          <IconSymbol size={24} name="square.and.arrow.up" color="#007AFF" />
          <ThemedText style={styles.saveText}>
            {isLoading ? 'Saving...' : 'Save & Share'}
          </ThemedText>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  memeContainer: {
    alignItems: 'center',
    padding: 20,
  },
  memeCanvas: {
    width: MEME_WIDTH,
    height: MEME_HEIGHT,
    backgroundColor: '#f0f0f0',
    position: 'relative',
    overflow: 'hidden',
    borderRadius: 8,
  },
  memeImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  textContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  selectedText: {
    borderColor: '#007AFF',
    borderStyle: 'dashed',
  },
  memeText: {
    fontWeight: 'bold',
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  editPanel: {
    margin: 20,
    padding: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    borderRadius: 12,
  },
  panelTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  textInput: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
    minHeight: 44,
    textAlignVertical: 'top',
  },
  controlsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  controlButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  saveButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
  },
  saveText: {
    color: '#fff',
    fontWeight: '600',
  },
});