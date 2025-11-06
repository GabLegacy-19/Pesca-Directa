import { GoogleGenAI, Type } from "@google/genai";
import { Recipe } from '../types';

const recipeSchema = {
  type: Type.OBJECT,
  properties: {
    titulo: { type: Type.STRING, description: 'Nombre creativo para la receta.' },
    descripcion: { type: Type.STRING, description: 'Una descripción corta y apetitosa de la receta.' },
    ingredientes: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Lista de ingredientes con cantidades. Ej: "1kg de Corvina", "2 cebollas rojas".',
    },
    tiempo_preparacion: { type: Type.INTEGER, description: 'Tiempo total de preparación en minutos.' },
    dificultad: { type: Type.STRING, description: 'Nivel de dificultad: "Fácil", "Media", o "Difícil".' },
  },
  required: ['titulo', 'descripcion', 'ingredientes', 'tiempo_preparacion', 'dificultad'],
};

export const generateRecipe = async (ingredient: string): Promise<Recipe> => {
  const API_KEY = process.env.API_KEY;

  if (!API_KEY) {
    console.error("Gemini API key not found. Recipe generation will not work.");
    throw new Error("La clave de API para Gemini no está configurada.");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const prompt = `Genera una receta de cocina peruana, detallada y deliciosa, usando como ingrediente principal: "${ingredient}". La receta debe ser fácil de seguir.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: recipeSchema,
        temperature: 0.7,
      },
    });

    const jsonText = response.text.trim();
    const recipeData = JSON.parse(jsonText);

    // Basic validation
    if (!recipeData.titulo || !Array.isArray(recipeData.ingredientes)) {
        throw new Error("La respuesta de la IA no tiene el formato esperado.");
    }

    return recipeData as Recipe;
  } catch (error) {
    console.error('Error generating recipe with Gemini:', error);
    throw new Error('No se pudo generar la receta. Inténtalo de nuevo.');
  }
};
