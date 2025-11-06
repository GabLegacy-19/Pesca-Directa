
import React, { useState, useEffect } from 'react';
import { generateRecipe } from '../../services/geminiService';
import { Recipe } from '../../types';
import { Sparkles, ChefHat, Timer, BarChart, Trash2, Save } from 'lucide-react';

const RecipeCard: React.FC<{ recipe: Recipe; onSave?: () => void; onRemove?: () => void; isSaved?: boolean }> = ({ recipe, onSave, onRemove, isSaved }) => (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden my-4 w-full">
        <div className="p-6">
            <div className="flex justify-between items-start">
                <h3 className="text-2xl font-bold text-ocean-blue">{recipe.titulo}</h3>
                {onSave && !isSaved && <button onClick={onSave} className="bg-sea-foam p-2 rounded-full hover:bg-turquoise-light hover:text-white transition-colors"><Save size={20} /></button>}
                {onRemove && <button onClick={onRemove} className="bg-red-100 p-2 rounded-full hover:bg-coral-accent hover:text-white transition-colors"><Trash2 size={20} className="text-red-500" /></button>}
            </div>
            <p className="mt-2 text-gray-600">{recipe.descripcion}</p>

            <div className="mt-4 flex justify-around text-center border-t border-b py-3">
                <div className="w-1/3">
                    <Timer className="mx-auto text-turquoise-light" />
                    <span className="text-sm font-medium">{recipe.tiempo_preparacion} min</span>
                </div>
                <div className="w-1/3 border-l border-r">
                    <BarChart className="mx-auto text-turquoise-light" />
                    <span className="text-sm font-medium">{recipe.dificultad}</span>
                </div>
                <div className="w-1/3">
                    <ChefHat className="mx-auto text-turquoise-light" />
                    <span className="text-sm font-medium">Peruano</span>
                </div>
            </div>

            <h4 className="font-bold text-lg mt-4 text-ocean-blue">Ingredientes</h4>
            <ul className="list-disc list-inside mt-2 space-y-1 text-gray-700">
                {recipe.ingredientes.map((ing, i) => <li key={i}>{ing}</li>)}
            </ul>
        </div>
    </div>
);

const RecipesScreen: React.FC = () => {
    const [ingredient, setIngredient] = useState('');
    const [generatedRecipe, setGeneratedRecipe] = useState<Recipe | null>(null);
    const [savedRecipes, setSavedRecipes] = useState<Recipe[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        try {
            const storedRecipes = localStorage.getItem('pesca-directa-recipes');
            if (storedRecipes) {
                setSavedRecipes(JSON.parse(storedRecipes));
            }
        } catch (err) {
            console.error("Failed to load saved recipes", err);
        }
    }, []);

    const handleGenerate = async () => {
        if (!ingredient) return;
        setLoading(true);
        setError(null);
        setGeneratedRecipe(null);
        try {
            const recipe = await generateRecipe(ingredient);
            setGeneratedRecipe(recipe);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSaveRecipe = () => {
        if (!generatedRecipe) return;
        const newSavedRecipes = [...savedRecipes, generatedRecipe];
        setSavedRecipes(newSavedRecipes);
        localStorage.setItem('pesca-directa-recipes', JSON.stringify(newSavedRecipes));
        setGeneratedRecipe(null); // Clear after saving
    };

    const handleRemoveRecipe = (indexToRemove: number) => {
        const newSavedRecipes = savedRecipes.filter((_, index) => index !== indexToRemove);
        setSavedRecipes(newSavedRecipes);
        localStorage.setItem('pesca-directa-recipes', JSON.stringify(newSavedRecipes));
    }

    const isGeneratedRecipeSaved = savedRecipes.some(r => r.titulo === generatedRecipe?.titulo);

    return (
        <div>
            <header className="bg-white p-4 shadow-sm sticky top-0 z-10">
                <h1 className="text-xl font-bold text-ocean-blue text-center">Recetas con IA</h1>
            </header>
            <main className="p-4 bg-off-white">
                <div className="bg-white p-4 rounded-lg shadow-md">
                    <label htmlFor="ingredient" className="font-semibold text-gray-700">Ingresa un pescado o ingrediente:</label>
                    <div className="flex mt-2 space-x-2">
                        <input
                            id="ingredient"
                            type="text"
                            value={ingredient}
                            onChange={(e) => setIngredient(e.target.value)}
                            placeholder="Ej: Corvina, Lenguado..."
                            className="flex-grow border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-turquoise-light"
                        />
                        <button onClick={handleGenerate} disabled={loading} className="bg-ocean-blue text-white font-bold px-4 py-2 rounded-md hover:bg-turquoise-light transition-colors flex items-center justify-center disabled:bg-gray-400">
                            {loading ? <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div> : <Sparkles size={20} />}
                        </button>
                    </div>
                </div>

                {error && <p className="text-coral-accent text-center mt-4">{error}</p>}

                {generatedRecipe && <RecipeCard recipe={generatedRecipe} onSave={handleSaveRecipe} isSaved={isGeneratedRecipeSaved}/>}
                
                <div className="mt-8">
                    <h2 className="text-xl font-bold text-ocean-blue">Mis Recetas Guardadas</h2>
                    {savedRecipes.length > 0 ? (
                        savedRecipes.map((recipe, index) => <RecipeCard key={index} recipe={recipe} onRemove={() => handleRemoveRecipe(index)} />)
                    ) : (
                        <p className="text-center text-gray-500 mt-4 bg-white p-4 rounded-lg shadow">No tienes recetas guardadas.</p>
                    )}
                </div>
            </main>
        </div>
    );
};

export default RecipesScreen;
