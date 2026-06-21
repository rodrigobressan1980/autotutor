import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { registerWithEmail } from '../../services/authService';
import { useNavigation } from '@react-navigation/native';
import { Mail, Lock, User, ArrowLeft } from 'lucide-react-native';

const RegisterScreen = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation<any>();

  const handleRegister = async () => {
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Erro', 'As senhas não coincidem.');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Erro', 'A senha deve ter pelo menos 6 caracteres.');
      return;
    }

    setLoading(true);
    try {
      await registerWithEmail(email, password);
      // O nome será salvo no Firestore via AuthContext useEffect
      Alert.alert('Sucesso', 'Conta criada com sucesso!');
    } catch (error: any) {
      Alert.alert('Erro de Cadastro', error.message || 'Não foi possível criar sua conta.');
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
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          className="mb-6 w-10 h-10 items-center justify-center rounded-full bg-gray-100"
        >
          <ArrowLeft size={24} color="#2D2D2D" />
        </TouchableOpacity>

        <View className="mb-10">
          <Text className="font-poppins text-3xl text-primary mb-2">Criar Conta</Text>
          <Text className="font-inter text-gray-500 text-lg">Comece sua jornada de aprendizado hoje.</Text>
        </View>

        <View className="space-y-4">
          <View className="flex-row items-center border border-gray-200 rounded-xl px-4 py-3 bg-gray-50">
            <User size={20} color="#6B7280" />
            <TextInput
              className="flex-1 ml-3 font-inter text-base"
              placeholder="Nome Completo"
              value={name}
              onChangeText={setName}
            />
          </View>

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

          <View className="flex-row items-center border border-gray-200 rounded-xl px-4 py-3 bg-gray-50">
            <Lock size={20} color="#6B7280" />
            <TextInput
              className="flex-1 ml-3 font-inter text-base"
              placeholder="Confirmar Senha"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
            />
          </View>

          <TouchableOpacity 
            onPress={handleRegister}
            disabled={loading}
            className="bg-primary py-4 rounded-xl items-center shadow-lg shadow-primary/30 mt-4"
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white font-poppins text-lg">Cadastrar</Text>
            )}
          </TouchableOpacity>
        </View>

        <View className="flex-row justify-center mt-8 mb-10">
          <Text className="text-gray-500 font-inter">Já tem uma conta? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text className="text-primary font-poppins font-semibold">Faça Login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default RegisterScreen;
