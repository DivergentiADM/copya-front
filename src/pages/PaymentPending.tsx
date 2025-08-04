import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '../components/ui/button';
import { Clock } from 'lucide-react';

const PaymentPending: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <Clock className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
          <CardTitle className="text-2xl text-yellow-600">
            Pago Pendiente
          </CardTitle>
        </CardHeader>
        
        <CardContent className="text-center space-y-4">
          <p className="text-gray-600">
            Tu pago está siendo procesado. Recibirás una notificación por correo electrónico cuando se complete.
          </p>
          
          <div className="bg-yellow-50 rounded-lg p-4 text-sm text-yellow-800">
            <p className="font-medium mb-2">¿Qué hacer ahora?</p>
            <ul className="space-y-1 text-left">
              <li>• Revisa tu correo electrónico</li>
              <li>• Verifica tu cuenta bancaria para confirmar el pago</li>
              <li>• El proceso puede tomar hasta 24 horas</li>
            </ul>
          </div>
          
          <Button
            onClick={() => navigate('/dashboard')}
            className="w-full"
            size="lg"
          >
            Volver al Dashboard
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentPending;