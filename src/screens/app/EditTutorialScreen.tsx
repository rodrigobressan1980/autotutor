import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { ArrowLeft, Save, Trash2, Plus, MoveUp, MoveDown } from 'lucide-react-native';
import { useTheme } from '../../context/ThemeContext';
import { useNavigation, useRoute } from '@react-navigation/native';

const EditTutorialScreen = () => {
  const { theme } = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const [tutorial, setTutorial] = useState(route.params.tutorial);

  const handleSave = () => {
    // Aqui integraria com Firestore para salvar
    Alert.alert("Sucesso", "Alterações salvas com sucesso!");
    navigation.goBack();
  };

  const updatePasso = (index: number, field: string, value: string) => {
    const newPassos = [...tutorial.passos];
    newPassos[index] = { ...newPassos[index], [field]: value };
    setTutorial({ ...tutorial, passos: newPassos });
  };

  const removePasso = (index: number) => {
    const newPassos = tutorial.passos.filter((_: any, i: number) => i !== index);
    setTutorial({ ...tutorial, passos: newPassos });
  };

  return (
    <SafeAreaView className={`flex-1 ${theme === 'dark' ? 'bg-background-dark' : 'bg-background-light'}`}>
      <View className="flex-row items-center justify-between px-6 py-4 border-b border-gray-100">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft size={24} color={theme === 'dark' ? 'white' : '#2D2D2D'} />
        </TouchableOpacity>
        <Text className={`font-poppins text-xl ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Editar Tutorial</Text>
        <TouchableOpacity onPress={handleSave}>
          <Save size={24} color="#6C63FF" />
        </TouchableOpacity>
      </View>

      <ScrollView className="px-6 pt-6">
        <Text className="font-poppins text-gray-500 mb-2">Título</Text>
        <TextInput
          className={`p-4 rounded-xl mb-6 ${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'} border border-gray-100`}
          value={tutorial.titulo}
          onChangeText={(text) => setTutorial({ ...tutorial, titulo: text })}
        />

        <Text className="font-poppins text-gray-500 mb-2">Introdução</Text>
        <TextInput
          className={`p-4 rounded-xl mb-8 ${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'} border border-gray-100`}
          multiline
          value={tutorial.introducao}
          onChangeText={(text) => setTutorial({ ...tutorial, introducao: text })}
        />

        <Text className={`font-poppins text-xl mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Passos</Text>
        
        {tutorial.passos.map((passo: any, index: number) => (
          <View key={index} className={`p-4 rounded-2xl mb-6 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} border border-gray-100 shadow-sm`}>
            <View className="flex-row justify-between items-center mb-4">
              <Text className="font-poppins text-primary">Passo {index + 1}</Text>
              <TouchableOpacity onPress={() => removePasso(index)}>
                <Trash2 size={20} color="#FF6B6B" />
              </TouchableOpacity>
            </View>

            <TextInput
              className={`font-poppins text-lg mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
              placeholder="Título do passo"
              value={passo.titulo}
              onChangeText={(text) => updatePasso(index, 'titulo', text)}
            />
            
            <TextInput
              className={`font-inter text-base ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}
              placeholder="Descrição detalhada"
              multiline
              value={passo.descricao}
              onChangeText={(text) => updatePasso(index, 'descricao', text)}
            />
          </View>
        ))}

        <TouchableOpacity 
          className="flex-row items-center justify-center py-4 border-2 border-dashed border-gray-300 rounded-2xl mb-10"
          onPress={() => setTutorial({ ...tutorial, passos: [...tutorial.passos, { titulo: '', descricao: '' }] })}
        >
          <Plus size={20} color="#6B7280" />
          <Text className="ml-2 text-gray-500 font-inter font-bold">Adicionar Passo</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default EditTutorialScreen;
