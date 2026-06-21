import React, { useState, useEffect } from 'react';
import { View, Text, SafeAreaView, ActivityIndicator, TouchableOpacity, Alert } from 'react-native';
import { Sparkles, X } from 'lucide-react-native';
import { useTheme } from '../../context/ThemeContext';
import { useNavigation, useRoute } from '@react-navigation/native';

const TutorialGenerationScreen = () => {
  const { theme } = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);

  const messages = [
    "Pesquisando o melhor conteúdo...",
    "Buscando imagens e vídeos...",
    "Organizando seu passo a passo...",
    "Quase pronto!"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          // Simular finalização e ir para o tutorial
          // navigation.replace('TutorialDetail', { id: 'new_id' });
          return 100;
        }
        return prev + 1;
      });
    }, 300);

    const messageTimer = setInterval(() => {
      setMessageIndex(prev => (prev + 1) % messages.length);
    }, 4000);

    return () => {
      clearInterval(timer);
      clearInterval(messageTimer);
    };
  }, []);

  return (
    <SafeAreaView className={`flex-1 ${theme === 'dark' ? 'bg-background-dark' : 'bg-background-light'}`}>
      <View className="flex-1 items-center justify-center px-8">
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          className="absolute top-12 right-6 p-2 bg-gray-100 rounded-full"
        >
          <X size={24} color="#6B7280" />
        </TouchableOpacity>

        <View className="bg-primary/10 p-10 rounded-full mb-10">
          <Sparkles size={64} color="#6C63FF" />
        </View>

        <Text className={`font-poppins text-2xl text-center mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          Gerando seu Tutorial
        </Text>
        
        <Text className="font-inter text-gray-500 text-center mb-10 text-lg">
          {messages[messageIndex]}
        </Text>

        <View className="w-full h-3 bg-gray-200 rounded-full mb-4 overflow-hidden">
          <View 
            className="h-full bg-primary" 
            style={{ width: `${progress}%` }} 
          />
        </View>
        
        <View className="flex-row justify-between w-full">
          <Text className="text-gray-400 font-inter text-xs">Progresso: {progress}%</Text>
          <Text className="text-gray-400 font-inter text-xs">Aprox. 30 seg</Text>
        </View>

        <View className="mt-12 items-center">
          <ActivityIndicator color="#6C63FF" size="large" />
          <Text className="mt-4 text-primary font-inter font-semibold">
            {progress < 100 ? "Trabalhando na sua aula..." : "Pronto! Abrindo..."}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default TutorialGenerationScreen;
