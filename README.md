# MemeAI App

A mobile-first React Native/Expo app for creating, customizing, and sharing memes quickly.

## Features

### Core Features ✅
- **Meme Template Library**: Browse categorized meme templates (classics, trending, reaction, decision)
- **Custom Text Overlay**: Add and edit text with customizable fonts, colors, sizes, and positioning
- **Image Upload**: Choose photos from gallery or take new photos with camera
- **Drag & Drop Text**: Repositionable text elements with touch gestures
- **Export & Share**: Save memes as PNG images and share to social platforms
- **Trending Feed**: Discover popular meme templates with ranking system

### Advanced Features (Implemented)
- **Multi-panel Support**: Templates support multiple text areas (e.g., Drake format, Expanding Brain)
- **Text Customization**: Font size adjustment, color picker, stroke/outline effects
- **Real-time Preview**: Live preview while editing
- **Touch Controls**: Intuitive drag-and-drop interface for text positioning

### Future Features (Coming Soon)
- **AI Meme Generator**: Auto-generate memes from text prompts or images
- **Cloud Save & Drafts**: Save work in progress
- **More Export Formats**: Video memes (MP4) for animated templates
- **Advanced Text Effects**: More fonts, animations, stickers, and emojis

## Tech Stack

- **Framework**: React Native with Expo
- **Navigation**: Expo Router with file-based routing
- **Image Handling**: expo-image, expo-image-picker, expo-media-library
- **Sharing**: expo-sharing, expo-file-system
- **View Capture**: react-native-view-shot
- **UI Components**: Custom themed components with dark/light mode support

## Project Structure

```
app/
├── (tabs)/
│   ├── index.tsx          # Templates browser
│   ├── explore.tsx        # Trending memes
│   ├── create.tsx         # Creation options
│   └── _layout.tsx        # Tab navigation
├── editor.tsx             # Meme editor screen
└── _layout.tsx            # Root navigation

components/
├── MemeEditor.tsx         # Editor component
├── ThemedText.tsx         # Themed text components
├── ThemedView.tsx         # Themed view components
└── ui/                    # UI components

data/
└── memeTemplates.ts       # Meme template definitions
```

## Getting Started

### Prerequisites
- Node.js (v16 or later)
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (for iOS development)
- Android Studio/Emulator (for Android development)

### Installation

```bash
cd memeai-app
npm install
```

### Development

```bash
# Start the development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on web
npm run web
```

### Building

```bash
# For iOS
eas build --platform ios

# For Android
eas build --platform android
```

## Permissions

The app requires the following permissions:
- **Camera**: To take photos for memes
- **Photo Library**: To select images from device gallery
- **Storage**: To save created memes

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Roadmap

### Phase 1 ✅ (Current)
- Core meme editing functionality
- Template library with popular formats
- Image upload and camera integration
- Basic sharing capabilities

### Phase 2 (Next)
- AI-powered meme generation
- Advanced text effects and animations
- Video meme support
- User accounts and cloud sync

### Phase 3 (Future)
- Community features (meme sharing, voting)
- Meme marketplace
- Collaboration features
- Analytics and insights

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and feature requests, please open an issue in the repository.
