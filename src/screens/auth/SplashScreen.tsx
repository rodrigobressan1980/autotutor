import React from 'react';
import { View, Text, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { GraduationCap } from 'lucide-react-native';

const SplashScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 items-center justify-center px-6">
        <View className="bg-primary/10 p-8 rounded-full mb-8">
          <GraduationCap size={80} color="#6C63FF" />
        </View>
        
        <Text className="font-poppins text-4xl text-primary mb-4">TUTORIA</Text>
        <Text className="font-inter text-gray-500 text-center text-lg mb-12">
          Seu agente tutor inteligente para aprender qualquer coisa, em qualquer lugar.
        </Text>

        <View className="w-full space-y-4">
          <TouchableOpacity 
            onPress={() => navigation.navigate('Login')}
            className="bg-primary py-4 rounded-xl items-center shadow-lg shadow-primary/30"
          >
            <Text className="text-white font-poppins text-lg">Começar agora</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={() => navigation.navigate('Register')}
            className="border border-gray-200 py-4 rounded-xl items-center"
          >
            <Text className="text-gray-700 font-poppins text-lg">Criar uma conta</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View className="items-center pb-8">
        <Text className="text-gray-400 font-inter text-sm">Versão 1.0.0</Text>
      </View>
    </SafeAreaView>
  );
};

export default SplashScreen;
