import { StyleSheet, View, TouchableOpacity, Alert } from 'react-native';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';

export default function CreateScreen() {
  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'We need camera roll permissions to select images.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      router.push({
        pathname: '/editor',
        params: { imageUri: result.assets[0].uri }
      });
    }
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'We need camera permissions to take photos.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      router.push({
        pathname: '/editor',
        params: { imageUri: result.assets[0].uri }
      });
    }
  };

  const useTemplate = () => {
    router.push('/');
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>Create Your Meme</ThemedText>
      
      <View style={styles.optionsContainer}>
        <TouchableOpacity style={styles.option} onPress={useTemplate}>
          <IconSymbol size={48} name="photo.fill" color="#007AFF" />
          <ThemedText style={styles.optionText}>Use Template</ThemedText>
          <ThemedText style={styles.optionSubtext}>Browse popular meme formats</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option} onPress={pickImage}>
          <IconSymbol size={48} name="photo.on.rectangle" color="#FF9500" />
          <ThemedText style={styles.optionText}>Upload Photo</ThemedText>
          <ThemedText style={styles.optionSubtext}>Choose from your gallery</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option} onPress={takePhoto}>
          <IconSymbol size={48} name="camera.fill" color="#34C759" />
          <ThemedText style={styles.optionText}>Take Photo</ThemedText>
          <ThemedText style={styles.optionSubtext}>Capture with camera</ThemedText>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: 40,
  },
  optionsContainer: {
    gap: 20,
  },
  option: {
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0, 122, 255, 0.2)',
  },
  optionText: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 12,
  },
  optionSubtext: {
    fontSize: 14,
    opacity: 0.7,
    marginTop: 4,
    textAlign: 'center',
  },
});