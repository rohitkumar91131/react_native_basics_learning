import 'react-native-reanimated';

import "../../global.css";



import React from 'react';
import { Image, Linking, Text, TouchableOpacity, View } from 'react-native';

export default function App() {
  
  const openWebsite = (url: string) => {
    Linking.openURL(url);
  };

  return (
    // Container: flex-1, centered content, light gray background
    <View className="flex-1 bg-slate-100 items-center justify-center">
      
      {/* Profile Image: w-32 (128px), rounded-full, border */}
      <Image 
        source={{ uri: 'https://i1.sndcdn.com/artworks-z8knxYZmQBL39cXt-8uYuzA-t500x500.jpg' }} 
        className="w-32 h-32 rounded-full mb-5 border-2 border-slate-800"
      />

      {/* Name & Role */}
      <Text className="text-3xl font-bold text-slate-800 mb-1">John Doe</Text>
      <Text className="text-lg text-slate-500 mb-8">React Native Developer</Text>

      {/* Button Container: Row layout with gap */}
      <View className="flex-row gap-4">
        
        {/* LinkedIn Button (Blue) */}
        <TouchableOpacity 
          className="bg-blue-600 py-3 px-6 rounded-full shadow-lg" 
          onPress={() => openWebsite('https://linkedin.com')}
        >
          <Text className="text-white text-base font-semibold">LinkedIn</Text>
        </TouchableOpacity>

        {/* Twitter Button (Cyan) */}
        <TouchableOpacity 
          className="bg-cyan-500 py-3 px-6 rounded-full shadow-lg" 
          onPress={() => openWebsite('https://twitter.com')}
        >
          <Text className="text-white text-base font-semibold">Twitter</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}