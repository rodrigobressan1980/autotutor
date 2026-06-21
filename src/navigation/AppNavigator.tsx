import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Home, Search, PlusCircle, Library, User } from 'lucide-react-native';
import HomeScreen from '../screens/app/HomeScreen';
import SearchScreen from '../screens/app/SearchScreen';
import CreateScreen from '../screens/app/CreateScreen';
import LibraryScreen from '../screens/app/LibraryScreen';
import ProfileScreen from '../screens/app/ProfileScreen';
import TutorialGenerationScreen from '../screens/app/TutorialGenerationScreen';
import TutorialDetailScreen from '../screens/app/TutorialDetailScreen';
import EditTutorialScreen from '../screens/app/EditTutorialScreen';
import { useTheme } from '../context/ThemeContext';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const MainTabs = () => {
  const { theme } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme === 'dark' ? '#1A1A2E' : '#FFFFFF',
          borderTopWidth: 0,
          elevation: 10,
          height: 60,
          paddingBottom: 10,
        },
        tabBarActiveTintColor: '#6C63FF',
        tabBarInactiveTintColor: '#6B7280',
      }}
    >
      <Tab.Screen 
        name="HomeTab" 
        component={HomeScreen} 
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Home color={color} size={24} />,
        }}
      />
      <Tab.Screen 
        name="BuscarTab" 
        component={SearchScreen} 
        options={{
          title: 'Buscar',
          tabBarIcon: ({ color }) => <Search color={color} size={24} />,
        }}
      />
      <Tab.Screen 
        name="CriarTab" 
        component={CreateScreen} 
        options={{
          title: 'Criar',
          tabBarIcon: ({ color }) => <PlusCircle color={color} size={28} />,
        }}
      />
      <Tab.Screen 
        name="BibliotecaTab" 
        component={LibraryScreen} 
        options={{
          title: 'Biblioteca',
          tabBarIcon: ({ color }) => <Library color={color} size={24} />,
        }}
      />
      <Tab.Screen 
        name="PerfilTab" 
        component={ProfileScreen} 
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color }) => <User color={color} size={24} />,
        }}
      />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={MainTabs} />
      <Stack.Screen name="TutorialGeneration" component={TutorialGenerationScreen} />
      <Stack.Screen name="TutorialDetail" component={TutorialDetailScreen} />
      <Stack.Screen name="EditTutorial" component={EditTutorialScreen} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
