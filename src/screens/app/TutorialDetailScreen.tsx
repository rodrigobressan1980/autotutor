import React, { useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, SafeAreaView, Share } from 'react-native';
import { ArrowLeft, Star, Share2, Play, CheckCircle2, List, Layout, Edit3 } from 'lucide-react-native';
import { useTheme } from '../../context/ThemeContext';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAuth } from '../../context/AuthContext';
import { WebView } from 'react-native-webview';

const TutorialDetailScreen = () => {
  const { theme } = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { isPro } = useAuth();
  
  const [viewMode, setViewMode] = useState<'article' | 'interactive'>('article');
  const [isFavorite, setIsFavorite] = useState(false);
  
  // Dados fictícios para visualização
  const tutorial = route.params?.tutorial || {
    titulo: "Como cultivar Suculentas",
    introducao: "As suculentas são plantas fáceis de cuidar, mas exigem atenção a detalhes específicos como rega e iluminação.",
    capa: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?q=80&w=1000&auto=format&fit=crop",
    passos: [
      {
        titulo: "Escolha o vaso certo",
        descricao: "Use vasos com furos de drenagem para evitar que a raiz apodreça.",
        imagem: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=1000&auto=format&fit=crop"
      },
      {
        titulo: "Solo poroso",
        descricao: "Misture terra comum com areia ou perlita para garantir a drenagem.",
        imagem: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?q=80&w=1000&auto=format&fit=crop"
      }
    ],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    dicas_extras: ["Evite molhar as folhas", "Gire o vaso periodicamente"],
    fontes: ["Guia de Jardinagem 2024"]
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Confira este tutorial de ${tutorial.titulo} que aprendi no TUTORIA!`,
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <SafeAreaView className={`flex-1 ${theme === 'dark' ? 'bg-background-dark' : 'bg-background-light'}`}>
      {/* Top Bar */}
      <View className="flex-row items-center justify-between px-6 py-4">
        <TouchableOpacity onPress={() => navigation.goBack()} className="p-2 bg-gray-100 rounded-full">
          <ArrowLeft size={24} color="#2D2D2D" />
        </TouchableOpacity>
        
        <View className="flex-row space-x-2">
          <TouchableOpacity onPress={() => setIsFavorite(!isFavorite)} className="p-2 bg-gray-100 rounded-full">
            <Star size={24} color={isFavorite ? "#FFD700" : "#6B7280"} fill={isFavorite ? "#FFD700" : "transparent"} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleShare} className="p-2 bg-gray-100 rounded-full">
            <Share2 size={24} color="#6B7280" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('EditTutorial', { tutorial })} className="p-2 bg-gray-100 rounded-full">
            <Edit3 size={24} color="#6B7280" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Image */}
        <Image source={{ uri: tutorial.capa }} className="w-full h-64" />
        
        <View className="px-6 py-8">
          <Text className={`font-poppins text-3xl mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {tutorial.titulo}
          </Text>
          
          {/* Mode Switcher (PRO) */}
          {isPro && (
            <View className="flex-row bg-gray-100 rounded-xl p-1 mb-8">
              <TouchableOpacity 
                onPress={() => setViewMode('article')}
                className={`flex-1 flex-row items-center justify-center py-2 rounded-lg ${viewMode === 'article' ? 'bg-white shadow-sm' : ''}`}
              >
                <List size={18} color={viewMode === 'article' ? '#6C63FF' : '#6B7280'} />
                <Text className={`ml-2 font-inter font-semibold ${viewMode === 'article' ? 'text-primary' : 'text-gray-500'}`}>Artigo</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                onPress={() => setViewMode('interactive')}
                className={`flex-1 flex-row items-center justify-center py-2 rounded-lg ${viewMode === 'interactive' ? 'bg-white shadow-sm' : ''}`}
              >
                <Layout size={18} color={viewMode === 'interactive' ? '#6C63FF' : '#6B7280'} />
                <Text className={`ml-2 font-inter font-semibold ${viewMode === 'interactive' ? 'text-primary' : 'text-gray-500'}`}>Interativo</Text>
              </TouchableOpacity>
            </View>
          )}

          <Text className={`font-inter text-lg leading-7 mb-10 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {tutorial.introducao}
          </Text>

          {/* Steps */}
          <Text className={`font-poppins text-xl mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Passo a Passo</Text>
          
          {tutorial.passos.map((passo: any, index: number) => (
            <View key={index} className="mb-10">
              <View className="flex-row items-center mb-4">
                <View className="w-8 h-8 bg-primary rounded-full items-center justify-center mr-3">
                  <Text className="text-white font-poppins font-bold">{index + 1}</Text>
                </View>
                <Text className={`flex-1 font-poppins text-lg ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>{passo.titulo}</Text>
              </View>
              
              {passo.imagem && (
                <Image source={{ uri: passo.imagem }} className="w-full h-48 rounded-2xl mb-4" />
              )}
              
              <Text className={`font-inter text-base leading-6 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {passo.descricao}
              </Text>
            </View>
          ))}

          {/* Video Section */}
          {tutorial.videoUrl && (
            <View className="mb-10">
              <Text className={`font-poppins text-xl mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Vídeo Aula</Text>
              <View className="w-full h-56 rounded-2xl overflow-hidden bg-black">
                <WebView 
                  source={{ uri: tutorial.videoUrl }} 
                  style={{ flex: 1 }}
                  allowsFullscreenVideo
                />
              </View>
            </View>
          )}

          {/* Extra Tips */}
          <View className="bg-secondary/10 p-6 rounded-2xl mb-10">
            <View className="flex-row items-center mb-4">
              <CheckCircle2 size={24} color="#00BFA6" />
              <Text className="ml-2 font-poppins text-lg text-secondary">Dicas Extras</Text>
            </View>
            {tutorial.dicas_extras.map((dica: string, index: number) => (
              <Text key={index} className="font-inter text-gray-700 mb-2">• {dica}</Text>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default TutorialDetailScreen;
