import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload, Fish, Package, User, History, Plus } from 'lucide-react';

const PublicacionPescador: React.FC = () => {
  const navigate = useNavigate();
  const [tipoPescado, setTipoPescado] = useState('');
  const [peso, setPeso] = useState('');
  const [precio, setPrecio] = useState('');
  const [foto, setFoto] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePublicar = () => {
    alert('Producto publicado exitosamente!');
    navigate('/productos-pescador');
  };

  return (
    <div className="min-h-screen bg-[#0A1628]">
      <div className="bg-[#0A1628] text-white p-4 flex items-center">
        <button onClick={() => navigate('/inicio-pescador')}>
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-bold ml-4">Publicar Mi Producto</h1>
      </div>

      <div className="p-6 space-y-4">

        <input
          type="text"
          placeholder="Selecciona el tipo de pescado"
          value={tipoPescado}
          onChange={(e) => setTipoPescado(e.target.value)}
          className="w-full bg-white text-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-turquoise-light"
        />

        <input
          type="number"
          placeholder="Peso Disponible (kg)"
          value={peso}
          onChange={(e) => setPeso(e.target.value)}
          className="w-full bg-white text-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-turquoise-light"
        />

        <input
          type="number"
          placeholder="Precio por Unidad/Kg (S/.)"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
          className="w-full bg-white text-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-turquoise-light"
        />

        <label className="w-full bg-white text-gray-800 rounded-lg px-4 py-3 flex items-center justify-center cursor-pointer border-2 border-dashed border-gray-300">
          <Upload className="mr-2" size={20} />
          <span>Subir Foto del Producto</span>
          <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
        </label>

        {foto && (
          <div className="bg-white rounded-lg p-4">
            <img src={foto} alt="Preview" className="w-full h-48 object-cover rounded-lg" />
          </div>
        )}

        <button
          onClick={handlePublicar}
          className="w-full bg-turquoise-light text-white font-bold py-3 px-4 rounded-lg hover:bg-turquoise-dark transition-colors"
        >
          Publicar Producto
        </button>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-[#0A1628] border-t border-gray-800">
        <div className="max-w-md mx-auto flex justify-around py-3">
          <button onClick={() => navigate('/inicio-pescador')} className="flex flex-col items-center text-gray-400">
            <Fish size={24} />
            <span className="text-xs mt-1">Inicio</span>
          </button>
          <button onClick={() => navigate('/publicacion-pescador')} className="flex flex-col items-center text-turquoise-light">
            <Plus size={24} />
            <span className="text-xs mt-1">Publicar</span>
          </button>
          <button onClick={() => navigate('/productos-pescador')} className="flex flex-col items-center text-gray-400">
            <Package size={24} />
            <span className="text-xs mt-1">Mis Productos</span>
          </button>
          <button onClick={() => navigate('/historial-pescador')} className="flex flex-col items-center text-gray-400">
            <History size={24} />
            <span className="text-xs mt-1">Historial</span>
          </button>
          <button onClick={() => navigate('/perfil-pescador')} className="flex flex-col items-center text-gray-400">
            <User size={24} />
            <span className="text-xs mt-1">Perfil</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PublicacionPescador;