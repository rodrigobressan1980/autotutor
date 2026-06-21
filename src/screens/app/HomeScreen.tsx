import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, SafeAreaView, Image } from 'react-native';
import { Search, Sparkles, BookOpen, Clock, Star } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
  const { userData, isPro } = useAuth();
  const { theme } = useTheme();
  const navigation = useNavigation<any>();
  const [searchQuery, setSearchQuery] = useState('');

  const popularThemes = [
    "Como fazer café artesanal",
    "Básico de Jardinagem",
    "Introdução ao Python",
    "Meditação para iniciantes"
  ];

  return (
    <SafeAreaView className={`flex-1 ${theme === 'dark' ? 'bg-background-dark' : 'bg-background-light'}`}>
      <ScrollView className="px-6 pt-6">
        {/* Header */}
        <View className="flex-row justify-between items-center mb-8">
          <View>
            <Text className={`font-inter text-lg ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
              Olá, {userData?.displayName || 'Estudante'}!
            </Text>
            <Text className={`font-poppins text-2xl ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              O que vamos aprender?
            </Text>
          </View>
          <TouchableOpacity 
            onPress={() => navigation.navigate('Perfil')}
            className="w-12 h-12 rounded-full bg-primary/10 items-center justify-center overflow-hidden"
          >
            {userData?.photoURL ? (
              <Image source={{ uri: userData.photoURL }} className="w-full h-full" />
            ) : (
              <Text className="text-primary font-poppins text-xl">
                {(userData?.displayName || 'U').charAt(0).toUpperCase()}
              </Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View className={`flex-row items-center rounded-2xl px-4 py-4 mb-6 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow-sm`}>
          <Search size={20} color="#6B7280" />
          <TextInput
            className={`flex-1 ml-3 font-inter text-base ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
            placeholder="Digite um tema..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={() => navigation.navigate('Criar', { theme: searchQuery })}
          />
          <TouchableOpacity 
            onPress={() => navigation.navigate('Criar', { theme: searchQuery })}
            className="bg-primary p-2 rounded-xl"
          >
            <Sparkles size={20} color="white" />
          </TouchableOpacity>
        </View>

        {/* AI Assistant Banner */}
        <TouchableOpacity 
          onPress={() => navigation.navigate('Criar', { assistant: true })}
          className="bg-primary rounded-3xl p-6 mb-8 flex-row items-center justify-between overflow-hidden"
        >
          <View className="flex-1 pr-4">
            <Text className="text-white font-poppins text-xl mb-1">Assistente IA</Text>
            <Text className="text-white/80 font-inter text-sm">Não sabe por onde começar? Deixe que eu te ajudo a refinar seu aprendizado.</Text>
            <View className="bg-white/20 self-start px-3 py-1 rounded-full mt-3">
              <Text className="text-white font-inter text-xs font-semibold">🤖 PEÇA AJUDA</Text>
            </View>
          </View>
          <Sparkles size={48} color="white" opacity={0.3} />
        </TouchableOpacity>

        {/* Status / Limits */}
        <View className={`rounded-2xl p-5 mb-8 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} border border-gray-100`}>
          <View className="flex-row justify-between items-center mb-3">
            <Text className={`font-poppins text-lg ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Status do Mês</Text>
            <View className={`px-3 py-1 rounded-full ${isPro ? 'bg-secondary/10' : 'bg-primary/10'}`}>
              <Text className={`font-inter text-xs font-bold ${isPro ? 'text-secondary' : 'text-primary'}`}>
                {isPro ? 'PLANO PRO' : 'PLANO GRÁTIS'}
              </Text>
            </View>
          </View>
          <View className="flex-row items-center justify-between">
            <View className="flex-1 h-2 bg-gray-100 rounded-full mr-4">
              <View 
                className="h-2 bg-primary rounded-full" 
                style={{ width: isPro ? '100%' : `${(userData?.tutorialCount || 0) * 20}%` }} 
              />
            </View>
            <Text className={`font-inter font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {isPro ? '∞' : `${userData?.tutorialCount || 0}/5`}
            </Text>
          </View>
          {!isPro && (
            <TouchableOpacity 
              onPress={() => navigation.navigate('Perfil', { screen: 'Upgrade' })}
              className="mt-4"
            >
              <Text className="text-primary font-inter font-bold text-center">QUERO SER PRO 🚀</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Popular Themes */}
        <Text className={`font-poppins text-xl mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Temas Populares</Text>
        <View className="flex-row flex-wrap mb-10">
          {popularThemes.map((item, index) => (
            <TouchableOpacity 
              key={index}
              onPress={() => setSearchQuery(item)}
              className={`mr-2 mb-2 px-4 py-2 rounded-full border ${theme === 'dark' ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'}`}
            >
              <Text className={`font-inter ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;
