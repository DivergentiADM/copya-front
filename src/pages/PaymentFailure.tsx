import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { AlertCircle } from 'lucide-react';

const PaymentFailure: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const errorMessage = searchParams.get('error_message') || searchParams.get('error') || 'Error desconocido';

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <CardTitle className="text-2xl text-red-600">
            Pago Fallido
          </CardTitle>
        </CardHeader>
        
        <CardContent className="text-center space-y-4">
          <p className="text-gray-600">
            Lamentablemente, tu pago no pudo ser procesado.
          </p>
          
          {errorMessage && (
            <div className="bg-red-50 rounded-lg p-4">
              <p className="text-sm text-red-800">
                <strong>Detalles del error:</strong> {errorMessage}
              </p>
            </div>
          )}
          
          <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600">
            <p className="font-medium mb-2">Posibles causas:</p>
            <ul className="space-y-1 text-left">
              <li>• Fondos insuficientes</li>
              <li>• Tarjeta vencida</li>
              <li>• Datos de pago incorrectos</li>
              <li>• Problemas con el banco emisor</li>
            </ul>
          </div>
          
          <div className="space-y-3">
            <Button
              onClick={() => navigate('/dashboard')}
              className="w-full"
              variant="outline"
            >
              Volver al Dashboard
            </Button>
            
            <Button
              onClick={() => navigate(-1)}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              Intentar Nuevamente
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentFailure;