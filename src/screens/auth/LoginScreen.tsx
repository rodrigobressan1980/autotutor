import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { loginWithEmail } from '../../services/authService';
import { useNavigation } from '@react-navigation/native';
import { Mail, Lock, Chrome } from 'lucide-react-native';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation<any>();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }

    setLoading(true);
    try {
      await loginWithEmail(email, password);
    } catch (error: any) {
      Alert.alert('Erro de Login', 'Credenciais inválidas ou problema de conexão.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-white"
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-6 pt-12">
        <View className="mb-10">
          <Text className="font-poppins text-3xl text-primary mb-2">Bem-vindo de volta!</Text>
          <Text className="font-inter text-gray-500 text-lg">Acesse sua conta para continuar aprendendo.</Text>
        </View>

        <View className="space-y-4">
          <View className="flex-row items-center border border-gray-200 rounded-xl px-4 py-3 bg-gray-50">
            <Mail size={20} color="#6B7280" />
            <TextInput
              className="flex-1 ml-3 font-inter text-base"
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>

          <View className="flex-row items-center border border-gray-200 rounded-xl px-4 py-3 bg-gray-50">
            <Lock size={20} color="#6B7280" />
            <TextInput
              className="flex-1 ml-3 font-inter text-base"
              placeholder="Senha"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          <TouchableOpacity 
            onPress={() => navigation.navigate('ForgotPassword')}
            className="items-end"
          >
            <Text className="text-primary font-inter font-semibold">Esqueceu a senha?</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={handleLogin}
            disabled={loading}
            className="bg-primary py-4 rounded-xl items-center shadow-lg shadow-primary/30"
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white font-poppins text-lg">Entrar</Text>
            )}
          </TouchableOpacity>
        </View>

        <View className="flex-row items-center my-8">
          <View className="flex-1 h-[1px] bg-gray-200" />
          <Text className="mx-4 text-gray-400 font-inter">OU</Text>
          <View className="flex-1 h-[1px] bg-gray-200" />
        </View>

        <TouchableOpacity 
          className="flex-row items-center justify-center border border-gray-200 py-4 rounded-xl bg-white"
          onPress={() => Alert.alert('Info', 'Integração nativa Google requer configuração no Firebase Console.')}
        >
          <Chrome size={20} color="#DB4437" />
          <Text className="ml-3 font-poppins text-gray-700">Entrar com Google</Text>
        </TouchableOpacity>

        <View className="flex-row justify-center mt-auto mb-10">
          <Text className="text-gray-500 font-inter">Não tem uma conta? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text className="text-primary font-poppins font-semibold">Cadastre-se</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;
