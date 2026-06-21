import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, SafeAreaView, Alert, ActivityIndicator } from 'react-native';
import { ArrowLeft, ChevronRight, Brain, Clock, BookOpen, Target, Sparkles } from 'lucide-react-native';
import { useTheme } from '../../context/ThemeContext';
import { useNavigation, useRoute } from '@react-navigation/native';

const CreateScreen = () => {
  const { theme } = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  
  const [step, setStep] = useState(0); // 0: Theme, 1-4: Questions, 5: IA Selection
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    theme: '',
    level: '',
    time: '',
    style: '',
    ia: 'gemini'
  });

  useEffect(() => {
    if (route.params?.theme) {
      setFormData(prev => ({ ...prev, theme: route.params.theme }));
      if (route.params?.assistant) {
        setStep(1);
      } else {
        setStep(5);
      }
    } else if (route.params?.assistant) {
      setStep(1);
    }
  }, [route.params]);

  const questions = [
    {
      id: 1,
      title: "O que te interessa aprender?",
      field: "theme",
      type: "text",
      placeholder: "Ex: Tocar violão, Cozinhar risoto..."
    },
    {
      id: 2,
      title: "Qual seu nível atual?",
      field: "level",
      type: "options",
      options: [
        { label: "Nunca fiz", value: "beginner" },
        { label: "Já vi algo", value: "intermediate" },
        { label: "Já pratiquei um pouco", value: "advanced" }
      ]
    },
    {
      id: 3,
      title: "Quanto tempo você tem disponível por dia?",
      field: "time",
      type: "options",
      options: [
        { label: "15 min", value: "15m" },
        { label: "30 min", value: "30m" },
        { label: "1 hora", value: "1h" },
        { label: "Não importa", value: "any" }
      ]
    },
    {
      id: 4,
      title: "Como prefere aprender?",
      field: "style",
      type: "options",
      options: [
        { label: "Vendo vídeos", value: "video" },
        { label: "Lendo", value: "reading" },
        { label: "Praticando", value: "practice" },
        { label: "Misturado", value: "mixed" }
      ]
    }
  ];

  const handleNext = () => {
    if (step === 0 && !formData.theme) {
      Alert.alert("Erro", "Por favor, digite um tema.");
      return;
    }
    if (step > 0 && step <= 4) {
      const currentField = questions[step - 1].field as keyof typeof formData;
      if (!formData[currentField]) {
        Alert.alert("Erro", "Por favor, selecione uma opção.");
        return;
      }
    }
    setStep(prev => prev + 1);
  };

  const handleBack = () => {
    if (step === 0) {
      navigation.goBack();
    } else {
      setStep(prev => prev - 1);
    }
  };

  const renderIASelection = () => (
    <View className="space-y-4">
      <Text className={`font-poppins text-xl mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Escolha a Inteligência Artificial</Text>
      
      {[
        { id: 'gemini', name: 'Google Gemini', desc: 'Melhor para tutoriais detalhados', status: 'Online', color: '#4285F4', recommended: true },
        { id: 'groq', name: 'Groq (Llama 3)', desc: 'Extremamente rápido', status: 'Online', color: '#F55036' },
        { id: 'mistral', name: 'Mistral', desc: 'Ótimo para conteúdo técnico', status: 'Online', color: '#FD7E14' },
        { id: 'openrouter', name: 'OpenRouter', desc: 'Fallback inteligente', status: 'Online', color: '#6C63FF' }
      ].map((ia) => (
        <TouchableOpacity 
          key={ia.id}
          onPress={() => setFormData({ ...formData, ia: ia.id })}
          className={`p-4 rounded-2xl border-2 ${formData.ia === ia.id ? 'border-primary bg-primary/5' : 'border-gray-100 bg-white'} flex-row items-center`}
        >
          <View className="flex-1">
            <View className="flex-row items-center">
              <Text className="font-poppins text-lg text-gray-900">{ia.name}</Text>
              {ia.recommended && (
                <View className="ml-2 bg-secondary/10 px-2 py-0.5 rounded-full">
                  <Text className="text-secondary text-[10px] font-bold">RECOMENDADO</Text>
                </View>
              )}
            </View>
            <Text className="text-gray-500 font-inter text-sm">{ia.desc}</Text>
            <View className="flex-row items-center mt-1">
              <View className="w-2 h-2 rounded-full bg-green-500 mr-1" />
              <Text className="text-green-500 text-[10px] font-bold">{ia.status}</Text>
            </View>
          </View>
          <View className={`w-6 h-6 rounded-full border-2 items-center justify-center ${formData.ia === ia.id ? 'border-primary' : 'border-gray-300'}`}>
            {formData.ia === ia.id && <View className="w-3 h-3 rounded-full bg-primary" />}
          </View>
        </TouchableOpacity>
      ))}

      <TouchableOpacity 
        onPress={() => navigation.navigate('TutorialGeneration', { data: formData })}
        className="bg-primary py-4 rounded-2xl items-center shadow-lg shadow-primary/30 mt-6"
      >
        <Text className="text-white font-poppins text-lg">Gerar meu Tutorial 🚀</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView className={`flex-1 ${theme === 'dark' ? 'bg-background-dark' : 'bg-background-light'}`}>
      <View className="px-6 pt-4 flex-1">
        {/* Header */}
        <View className="flex-row items-center mb-8">
          <TouchableOpacity onPress={handleBack} className="p-2 -ml-2">
            <ArrowLeft size={24} color={theme === 'dark' ? 'white' : '#2D2D2D'} />
          </TouchableOpacity>
          <Text className={`flex-1 text-center font-poppins text-xl mr-8 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {step === 0 ? "Novo Tutorial" : step === 5 ? "Configuração Final" : `Passo ${step} de 4`}
          </Text>
        </View>

        {/* Progress Bar */}
        <View className="flex-row h-1.5 bg-gray-200 rounded-full mb-10">
          <View 
            className="h-1.5 bg-primary rounded-full" 
            style={{ width: `${(step / 5) * 100}%` }} 
          />
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {step === 0 && (
            <View>
              <Text className={`font-poppins text-2xl mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>O que você quer aprender?</Text>
              <Text className="font-inter text-gray-500 mb-6">Digite o tema e nós cuidamos do resto.</Text>
              
              <View className={`rounded-2xl p-4 border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'} shadow-sm mb-6`}>
                <TextInput
                  className={`font-inter text-lg ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
                  placeholder="Ex: Como cultivar suculentas"
                  placeholderTextColor="#9CA3AF"
                  multiline
                  numberOfLines={3}
                  value={formData.theme}
                  onChangeText={(text) => setFormData({ ...formData, theme: text })}
                />
              </View>

              <TouchableOpacity 
                onPress={handleNext}
                className="bg-primary py-4 rounded-2xl items-center shadow-lg shadow-primary/30"
              >
                <Text className="text-white font-poppins text-lg">Continuar</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                onPress={() => setStep(1)}
                className="mt-4 py-3 items-center"
              >
                <Text className="text-primary font-inter font-semibold">🤖 Usar Assistente IA</Text>
              </TouchableOpacity>
            </View>
          )}

          {step > 0 && step <= 4 && (
            <View>
              <Text className={`font-poppins text-2xl mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {questions[step - 1].title}
              </Text>

              {questions[step - 1].type === 'text' ? (
                <View className={`rounded-2xl p-4 border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'} shadow-sm mb-8`}>
                  <TextInput
                    className={`font-inter text-lg ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
                    placeholder={questions[step - 1].placeholder}
                    placeholderTextColor="#9CA3AF"
                    value={formData.theme}
                    onChangeText={(text) => setFormData({ ...formData, theme: text })}
                  />
                </View>
              ) : (
                <View className="space-y-3 mb-8">
                  {questions[step - 1].options?.map((opt) => (
                    <TouchableOpacity 
                      key={opt.value}
                      onPress={() => setFormData({ ...formData, [questions[step - 1].field]: opt.value })}
                      className={`p-4 rounded-2xl border-2 ${formData[questions[step - 1].field as keyof typeof formData] === opt.value ? 'border-primary bg-primary/5' : 'border-gray-100 bg-white'} flex-row items-center justify-between`}
                    >
                      <Text className={`font-inter text-lg ${formData[questions[step - 1].field as keyof typeof formData] === opt.value ? 'text-primary font-bold' : 'text-gray-700'}`}>
                        {opt.label}
                      </Text>
                      {formData[questions[step - 1].field as keyof typeof formData] === opt.value && (
                        <ChevronRight size={20} color="#6C63FF" />
                      )}
                    </TouchableOpacity>
                  ))}
                </View>
              )}

              <TouchableOpacity 
                onPress={handleNext}
                className="bg-primary py-4 rounded-2xl items-center shadow-lg shadow-primary/30"
              >
                <Text className="text-white font-poppins text-lg">Próximo</Text>
              </TouchableOpacity>
            </View>
          )}

          {step === 5 && renderIASelection()}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default CreateScreen;
