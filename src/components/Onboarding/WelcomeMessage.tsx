import { Dialog } from "radix-ui";
import { Cross2Icon } from '@radix-ui/react-icons';

const WelcomeDialog = ({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) => {




  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl z-50 p-4 sm:p-6 lg:p-8">
          <div className="max-w-5xl mx-auto">
            <div className="flex justify-between items-start mb-4">
              <Dialog.Title className="sr-only">Bienvenido a Copya</Dialog.Title>
              <Dialog.Close asChild>
                <button
                  className="text-gray-500 hover:text-gray-700 rounded-full p-2 hover:bg-gray-100 transition-colors"
                  aria-label="Cerrar"
                >
                  <Cross2Icon className="h-6 w-6" />
                </button>
              </Dialog.Close>
            </div>
            
            {/* Header con logo */}
            <header className="flex justify-center mb-10">
              <div className="bg-blue-600 text-white p-4 rounded-xl shadow-lg flex items-center">
                <img  
                  src="./logoDahs.jpeg"
                  className="h-12 w-12 m-2 rounded-xl"
                /> 
                <h1 className="text-3xl font-bold">Copya</h1>
              </div>
            </header>
            
            {/* Mensaje de bienvenida destacado */}
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl p-6 mb-10 shadow-xl transform hover:scale-[1.01] transition-transform duration-300">
              <div className="flex items-start">
                <div className="mr-4 text-3xl">👋</div>
                <div>
                  <Dialog.Title className="font-bold text-2xl md:text-3xl mb-2">¡Bienvenido a Copya!</Dialog.Title>
                  <Dialog.Description className="text-lg opacity-90">
                    Gracias por registrarte y completar tu perfil para empezar a crear contenido increíble.
                  </Dialog.Description>
                </div>
              </div>
             
            </div>
            
            {/* Sección de funcionalidades */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-12">
              <div className="bg-gradient-to-r from-blue-700 to-indigo-800 px-6 py-5">
                <h3 className="text-xl md:text-2xl font-bold text-white flex items-center">
                  <span className="mr-3 text-2xl">📋</span>
                  FUNCIONALIDADES BASE (INCLUIDAS EN TODOS LOS PLANES)
                </h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6">
                {/* Personalización */}
                <FeatureCard 
                  icon="🎯"
                  title="Personalización Fundamental"
                  items={[
                    "Creación de buyer persona personalizado entrenado para tu cliente ideal",
                    "IA adaptada al tono y voz de tu marca"
                  ]}
                  color="from-blue-400 to-blue-600"
                />
                
                {/* Generación de contenido */}
                <FeatureCard 
                  icon="✨"
                  title="Generación de Contenido"
                  items={[
                    "3 ideas únicas por cada input del usuario",
                    "3 imágenes personalizadas por idea generada",
                    "Vista previa en formato 9:16 (optimizado para redes sociales)",
                    "10 hashtags automáticos incluidos por publicación"
                  ]}
                  color="from-purple-400 to-purple-600"
                />
                
                {/* Gestión y organización */}
                <FeatureCard 
                  icon="🗓️"
                  title="Gestión y Organización"
                  items={[
                    'Función "Guardar Ideas" para biblioteca personal',
                    "Integración completa con calendario",
                    "Programación básica de publicaciones"
                  ]}
                  color="from-green-400 to-green-600"
                />
                
                {/* Garantías y soporte */}
                <FeatureCard 
                  icon="🛡️"
                  title="Garantías y Soporte"
                  items={[
                    "7 días gratis sin tarjeta de crédito requerida",
                    "Cancela en cualquier momento sin penalizaciones",
                    "Migración gratuita entre planes",
                    "Garantía de satisfacción 30 días",
                    "Customer Support IA: Agente especialista disponible 24/7"
                  ]}
                  color="from-amber-400 to-amber-600"
                />
              </div>
            </div>
            
            {/* Footer */}
            <footer className="mt-8 text-center text-gray-600">
              <p>© 2025 Copya. Todos los derechos reservados.</p>
            </footer>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

// Componente de tarjeta de funcionalidad
const FeatureCard = ({ icon, title, items, color }: { icon: string, title: string, items: string[], color: string }) => {
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden transition-all hover:shadow-md hover:border-transparent">
      <div className={`bg-gradient-to-r ${color} p-4`}>
        <div className="flex items-center">
          <span className="text-3xl mr-3">{icon}</span>
          <h4 className="font-bold text-white text-lg">{title}</h4>
        </div>
      </div>
      <ul className="p-4 bg-white">
        {items.map((item, index) => (
          <li key={index} className="flex items-start py-2">
            <span className="text-green-500 text-lg mr-2">✓</span>
            <span className="text-gray-700">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default WelcomeDialog;