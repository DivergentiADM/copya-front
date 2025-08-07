import React from 'react';
import { ImageGenerator } from '../components/ClientDashboard/ImageGenerator';

const ImageGeneratorPage: React.FC = () => {
  // Obtener userId del estado global o contexto
  const userId = 'current-user-id'; // Reemplazar con el ID real del usuario

  const handleImageGenerated = (imageUrl: string) => {
    console.log('Imagen generada:', imageUrl);
    // Aquí puedes hacer algo con la URL, como guardarla en estado global
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Generador de Imágenes con IA
          </h1>
          <p className="text-gray-600">
            Crea imágenes impresionantes con solo unas palabras
          </p>
        </div>

        <ImageGenerator 
          userId={userId} 
          onImageGenerated={handleImageGenerated} 
        />

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            💡 Consejo: Sé específico al describir tu imagen para mejores resultados
          </p>
        </div>
      </div>
    </div>
  );
};

export default ImageGeneratorPage;