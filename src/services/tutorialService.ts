import axios from 'axios';

interface TutorialData {
  theme: string;
  level: string;
  time: string;
  style: string;
  ia: string;
}

const PROMPT_TEMPLATE = (data: TutorialData) => `
Gere um tutorial completo em Português do Brasil sobre: "${data.theme}".
Nível do usuário: ${data.level}.
Tempo disponível: ${data.time}.
Estilo de aprendizado: ${data.style}.

O resultado DEVE ser um JSON estritamente no seguinte formato:
{
  "titulo": "Título Criativo",
  "introducao": "Breve introdução ao tema",
  "passos": [
    {
      "numero": 1,
      "titulo": "Título do Passo",
      "descricao": "Explicação detalhada",
      "dica": "Dica extra opcional"
    }
  ],
  "dicas_extras": ["Dica 1", "Dica 2"],
  "fontes": ["Fonte 1", "Fonte 2"],
  "quiz": [
    {
      "pergunta": "Pergunta?",
      "opcoes": ["A", "B", "C", "D"],
      "resposta_correta": 0
    }
  ]
}
`;

export const generateTutorial = async (data: TutorialData) => {
  const ias = ['gemini', 'groq', 'mistral', 'openrouter'];
  const startIndex = ias.indexOf(data.ia);
  const fallbackOrder = [
    ...ias.slice(startIndex),
    ...ias.slice(0, startIndex)
  ];

  for (const ia of fallbackOrder) {
    try {
      console.log(`Tentando gerar com ${ia}...`);
      const response = await callIAProvider(ia, PROMPT_TEMPLATE(data));
      if (response) return response;
    } catch (error) {
      console.error(`Erro na IA ${ia}:`, error);
      continue; // Tenta a próxima IA
    }
  }

  throw new Error("Todas as IAs falharam. Tente novamente mais tarde.");
};

const callIAProvider = async (ia: string, prompt: string) => {
  // Nota: Em produção, estas chamadas devem ser feitas via Cloud Functions
  // para proteger as chaves de API. Aqui exemplificamos a lógica.
  
  switch (ia) {
    case 'gemini':
      return callGemini(prompt);
    case 'groq':
      return callGroq(prompt);
    // Adicionar outros casos...
    default:
      return null;
  }
};

const callGemini = async (prompt: string) => {
  const apiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
  
  const response = await axios.post(url, {
    contents: [{ parts: [{ text: prompt }] }]
  });
  
  const text = response.data.candidates[0].content.parts[0].text;
  // Limpar possível formatação markdown do JSON
  const jsonStr = text.replace(/```json|```/g, '').trim();
  return JSON.parse(jsonStr);
};

const callGroq = async (prompt: string) => {
  const apiKey = process.env.EXPO_PUBLIC_GROQ_API_KEY;
  const url = 'https://api.groq.com/openai/v1/chat/completions';
  
  const response = await axios.post(url, {
    model: "llama-3.1-8b-instant",
    messages: [{ role: "user", content: prompt }],
    response_format: { type: "json_object" }
  }, {
    headers: { 'Authorization': `Bearer ${apiKey}` }
  });
  
  return JSON.parse(response.data.choices[0].message.content);
};
