import { GoogleGenAI, Type } from "@google/genai";
import { Season, PlantSuggestion, PlantType } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const schema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      nome: {
        type: Type.STRING,
        description: "Nome da planta.",
      },
      tipo: {
        type: Type.STRING,
        description: "Tipo da planta, pode ser 'Fruta', 'Verdura', 'Legume', ou 'Erva'.",
      },
      descricao: {
        type: Type.STRING,
        description: "Breve descrição sobre o plantio ou cuidado.",
      },
    },
    required: ["nome", "tipo", "descricao"],
  },
};

export const getPlantingSuggestions = async (month: string, season: Season, plantType: PlantType): Promise<PlantSuggestion[]> => {
  try {
    const prompt = `Aja como um especialista em agronomia para o clima do Brasil. Para o mês de '${month}', que faz parte da estação '${season}', liste 5 sugestões de plantio para o tipo '${plantType}'. Para cada item, forneça o nome, o tipo (que deve ser '${plantType}') e uma breve descrição de uma frase sobre o plantio ou cuidado. Sua resposta DEVE ser um JSON válido que adere ao esquema fornecido.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      },
    });
    
    const jsonText = response.text.trim();
    const suggestions = JSON.parse(jsonText);

    if (!Array.isArray(suggestions)) {
        throw new Error("A resposta da API não é um array.");
    }

    return suggestions as PlantSuggestion[];
  } catch (error) {
    console.error("Erro ao buscar sugestões do Gemini:", error);
    throw new Error("Não foi possível obter as sugestões de plantio. Tente novamente.");
  }
};


export const getChatbotResponse = async (message: string): Promise<string> => {
    try {
        const systemInstruction = "Você é um chatbot especialista em agronomia, focado exclusivamente em plantações no Brasil. Sua única função é responder perguntas sobre agricultura, plantio, colheita, cuidados com plantas, solo, clima e tópicos relacionados. Se o usuário fizer uma pergunta que não seja sobre agronomia ou plantações, você DEVE recusar educadamente, afirmando que só pode responder a perguntas sobre o tema agro. Não responda a perguntas sobre outros assuntos, mesmo que saiba a resposta.";

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: message,
            config: {
                systemInstruction: systemInstruction,
            },
        });
        
        return response.text;
    } catch (error) {
        console.error("Erro no chatbot do Gemini:", error);
        return "Desculpe, estou com problemas para me conectar. Tente novamente mais tarde.";
    }
};

export const getHarvestDate = async (plantName: string, plantingDate: string): Promise<string> => {
    try {
        const prompt = `Considerando o clima do Brasil, se eu plantar '${plantName}' na data '${plantingDate}' (formato AAAA-MM-DD), qual é a data de colheita mais provável? Responda APENAS com a data no formato AAAA-MM-DD. Exemplo: 2024-12-25. Não inclua nenhuma outra palavra ou explicação.`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });

        const dateText = response.text.trim();
        // Simple validation for YYYY-MM-DD format
        if (!/^\d{4}-\d{2}-\d{2}$/.test(dateText)) {
            console.warn("Gemini API returned a date in an unexpected format:", dateText);
            throw new Error("A data de colheita retornada pela IA está em um formato inválido.");
        }

        return dateText;
    } catch (error) {
        console.error("Erro ao buscar data de colheita do Gemini:", error);
        throw new Error("Não foi possível estimar a data da colheita. Tente novamente.");
    }
};