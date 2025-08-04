import React, { useState } from 'react';
import PaymentCheckout from './PaymentCheckout';

interface Plan {
  _id: string;
  name: string;
  description: string;
  price: number;
  durationInDays: number;
  features: string[];
}

const examplePlan: Plan = {
  _id: 'example-plan-id',
  name: 'Plan Premium',
  description: 'Acceso completo a todas las funcionalidades',
  price: 99000,
  durationInDays: 30,
  features: [
    'Generación ilimitada de contenido',
    'Publicación automática en redes sociales',
    'Análisis de métricas y estadísticas',
    'Soporte prioritario 24/7',
    'Sin límite de agentes'
  ]
};

const PaymentIntegrationExample: React.FC = () => {
  const [showCheckout, setShowCheckout] = useState(false);
  const [sandboxMode, setSandboxMode] = useState(true);

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg max-w-4xl mx-auto">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Integración de Mercado Pago
        </h2>
        <p className="text-gray-600">
          Ejemplo de implementación del checkout de Mercado Pago
        </p>
      </div>

      <div className="space-y-4 mb-6">
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={sandboxMode}
            onChange={(e) => setSandboxMode(e.target.checked)}
            className="rounded border-gray-300"
          />
          <span className="text-sm text-gray-700">Usar modo sandbox (pruebas)</span>
        </label>

        {sandboxMode && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800 mb-2">
              <strong>Tarjetas de prueba para sandbox:</strong>
            </p>
            <div className="text-sm text-blue-700 space-y-1">
              <p>✓ Aprobada: 5031 7557 3453 0604</p>
              <p>✓ Rechazada: 5031 7557 3453 0605</p>
              <p>✓ Pendiente: 5031 7557 3453 0606</p>
            </div>
          </div>
        )}
      </div>

      {!showCheckout ? (
        <div className="text-center">
          <Button
            onClick={() => setShowCheckout(true)}
            className="bg-green-600 hover:bg-green-700"
            size="lg"
          >
            Probar Checkout de Mercado Pago
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Checkout de Pago</h3>
            <Button
              onClick={() => setShowCheckout(false)}
              variant="outline"
              size="sm"
            >
              Cerrar
            </Button>
          </div>
          
          <PaymentCheckout
            plan={examplePlan}
            onSuccess={() => {
              console.log('Pago exitoso');
              setShowCheckout(false);
            }}
            onCancel={() => {
              console.log('Pago cancelado');
              setShowCheckout(false);
            }}
            sandboxMode={sandboxMode}
          />
        </div>
      )}

      <div className="mt-8 border-t pt-6">
        <h3 className="text-lg font-semibold mb-3">Uso en tu aplicación:</h3>
        <pre className="bg-gray-50 p-4 rounded-lg text-sm overflow-x-auto">
{
`// Importar el componente
import PaymentCheckout from './components/PaymentCheckout';

// Usar en tu componente
const plan = {
  _id: 'plan-id',
  name: 'Plan Premium',
  description: 'Descripción del plan',
  price: 99000,
  durationInDays: 30,
  features: ['Feature 1', 'Feature 2']
};

return (
  <PaymentCheckout
    plan={plan}
    onSuccess={() => console.log('Pago exitoso')}
    onCancel={() => console.log('Pago cancelado')}
    sandboxMode={true} // true para pruebas
  />
);`
}
        </pre>
      </div>
    </div>
  );
};

export default PaymentIntegrationExample;