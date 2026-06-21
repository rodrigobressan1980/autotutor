import React, { useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, TextInput, SafeAreaView } from 'react-native';
import { Search, Filter, Star, Clock, Trash2 } from 'lucide-react-native';
import { useTheme } from '../../context/ThemeContext';
import { useNavigation } from '@react-navigation/native';

const LibraryScreen = () => {
  const { theme } = useTheme();
  const navigation = useNavigation<any>();
  const [activeTab, setActiveTab] = useState('all'); // all, favorites, offline
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data
  const tutorials = [
    { id: '1', titulo: 'Como cultivar suculentas', data: '20 Jun 2026', capa: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?q=80&w=1000&auto=format&fit=crop', favorite: true, offline: true },
    { id: '2', titulo: 'Básico de Python', data: '18 Jun 2026', capa: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1000&auto=format&fit=crop', favorite: false, offline: true },
    { id: '3', titulo: 'Meditação Guiada', data: '15 Jun 2026', capa: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1000&auto=format&fit=crop', favorite: true, offline: false },
  ];

  const filteredTutorials = tutorials.filter(t => {
    const matchesSearch = t.titulo.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeTab === 'favorites') return matchesSearch && t.favorite;
    if (activeTab === 'offline') return matchesSearch && t.offline;
    return matchesSearch;
  });

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity 
      onPress={() => navigation.navigate('TutorialDetail', { tutorial: item })}
      className={`flex-row mb-4 p-3 rounded-2xl ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow-sm`}
    >
      <Image source={{ uri: item.capa }} className="w-24 h-24 rounded-xl" />
      <View className="flex-1 ml-4 justify-between py-1">
        <View>
          <Text className={`font-poppins text-lg leading-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`} numberOfLines={2}>
            {item.titulo}
          </Text>
          <View className="flex-row items-center mt-1">
            <Clock size={12} color="#9CA3AF" />
            <Text className="ml-1 text-gray-400 text-xs font-inter">{item.data}</Text>
          </View>
        </View>
        <View className="flex-row space-x-2">
          {item.favorite && <Star size={16} color="#FFD700" fill="#FFD700" />}
          {item.offline && (
            <View className="bg-green-100 px-2 py-0.5 rounded-full">
              <Text className="text-green-600 text-[10px] font-bold">OFFLINE</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className={`flex-1 ${theme === 'dark' ? 'bg-background-dark' : 'bg-background-light'}`}>
      <View className="px-6 pt-6 flex-1">
        <Text className={`font-poppins text-3xl mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Sua Biblioteca</Text>

        {/* Search */}
        <View className={`flex-row items-center rounded-xl px-4 py-3 mb-6 ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'}`}>
          <Search size={20} color="#6B7280" />
          <TextInput
            className={`flex-1 ml-3 font-inter text-base ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
            placeholder="Buscar nos seus tutoriais..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Tabs */}
        <View className="flex-row mb-6">
          {['all', 'favorites', 'offline'].map((tab) => (
            <TouchableOpacity 
              key={tab}
              onPress={() => setActiveTab(tab)}
              className={`mr-4 pb-2 border-b-2 ${activeTab === tab ? 'border-primary' : 'border-transparent'}`}
            >
              <Text className={`font-poppins text-sm ${activeTab === tab ? 'text-primary' : 'text-gray-400'}`}>
                {tab === 'all' ? 'Todos' : tab === 'favorites' ? 'Favoritos' : 'Offline'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {filteredTutorials.length > 0 ? (
          <FlatList
            data={filteredTutorials}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        ) : (
          <View className="flex-1 items-center justify-center">
            <Text className="text-gray-400 font-inter text-lg">Nenhum tutorial encontrado.</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

export default LibraryScreen;
