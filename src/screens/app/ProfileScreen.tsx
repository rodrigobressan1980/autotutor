import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView, Image, Switch } from 'react-native';
import { User, Shield, CreditCard, Bell, Moon, LogOut, ChevronRight, Award } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { logout } from '../../services/authService';

const ProfileScreen = () => {
  const { userData, isPro } = useAuth();
  const { theme, mode, setMode } = useTheme();

  const menuItems = [
    { icon: <User size={22} color="#6B7280" />, label: "Editar Perfil", screen: "EditProfile" },
    { icon: <Shield size={22} color="#6B7280" />, label: "Segurança", screen: "Security" },
    { icon: <CreditCard size={22} color="#6B7280" />, label: "Pagamentos", screen: "Payments" },
    { icon: <Bell size={22} color="#6B7280" />, label: "Notificações", screen: "Notifications" },
  ];

  return (
    <SafeAreaView className={`flex-1 ${theme === 'dark' ? 'bg-background-dark' : 'bg-background-light'}`}>
      <ScrollView className="px-6 pt-6">
        {/* Profile Header */}
        <View className="items-center mb-8">
          <View className="w-24 h-24 rounded-full bg-primary/10 items-center justify-center mb-4 overflow-hidden border-4 border-white shadow-sm">
            {userData?.photoURL ? (
              <Image source={{ uri: userData.photoURL }} className="w-full h-full" />
            ) : (
              <Text className="text-primary font-poppins text-4xl">
                {(userData?.displayName || 'U').charAt(0).toUpperCase()}
              </Text>
            )}
          </View>
          <Text className={`font-poppins text-2xl ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {userData?.displayName || 'Estudante'}
          </Text>
          <Text className="font-inter text-gray-500 mb-4">{userData?.email}</Text>
          
          <View className={`px-4 py-2 rounded-full flex-row items-center ${isPro ? 'bg-secondary/10' : 'bg-primary/10'}`}>
            <Award size={16} color={isPro ? '#00BFA6' : '#6C63FF'} />
            <Text className={`ml-2 font-poppins font-bold ${isPro ? 'text-secondary' : 'text-primary'}`}>
              {isPro ? 'MEMBRO PRO' : 'USUÁRIO GRÁTIS'}
            </Text>
          </View>
        </View>

        {/* PRO Banner */}
        {!isPro && (
          <TouchableOpacity className="bg-primary rounded-2xl p-6 mb-8 flex-row items-center shadow-lg shadow-primary/20">
            <View className="flex-1">
              <Text className="text-white font-poppins text-lg mb-1">Seja PRO</Text>
              <Text className="text-white/80 font-inter text-sm">Tutoriais ilimitados, modo interativo e muito mais por apenas R$ 9,90.</Text>
            </View>
            <ChevronRight size={24} color="white" />
          </TouchableOpacity>
        )}

        {/* Menu Items */}
        <View className={`rounded-2xl overflow-hidden mb-8 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} border border-gray-100`}>
          {menuItems.map((item, index) => (
            <TouchableOpacity 
              key={index}
              className={`flex-row items-center px-5 py-4 ${index !== menuItems.length - 1 ? 'border-b border-gray-50' : ''}`}
            >
              {item.icon}
              <Text className={`flex-1 ml-4 font-inter text-base ${theme === 'dark' ? 'text-white' : 'text-gray-700'}`}>{item.label}</Text>
              <ChevronRight size={20} color="#D1D5DB" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Theme Toggle */}
        <View className={`rounded-2xl px-5 py-4 mb-8 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} border border-gray-100 flex-row items-center`}>
          <Moon size={22} color="#6B7280" />
          <Text className={`flex-1 ml-4 font-inter text-base ${theme === 'dark' ? 'text-white' : 'text-gray-700'}`}>Modo Escuro</Text>
          <Switch 
            value={theme === 'dark'} 
            onValueChange={(val) => setMode(val ? 'dark' : 'light')}
            trackColor={{ false: "#D1D5DB", true: "#6C63FF" }}
          />
        </View>

        {/* Logout */}
        <TouchableOpacity 
          onPress={logout}
          className="flex-row items-center justify-center py-4 mb-10"
        >
          <LogOut size={20} color="#FF6B6B" />
          <Text className="ml-2 font-poppins font-bold text-accent">Sair da Conta</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;
