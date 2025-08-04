import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import paymentService from '../services/paymentService';

const PaymentSuccess: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [paymentDetails, setPaymentDetails] = useState(null);

  useEffect(() => {
    const fetchPaymentDetails = async () => {
      try {
        const paymentId = searchParams.get('payment_id');
        const status = searchParams.get('status');
        const externalReference = searchParams.get('external_reference');

        if (status === 'approved') {
          setStatus('success');
          
          // Fetch payment details if externalReference is available
          if (externalReference) {
            try {
              const paymentsResponse = await paymentService.getPaymentHistory();
              const payment = paymentsResponse.data.find(
                (p: any) => p.externalReference === externalReference
              );
              if (payment) {
                setPaymentDetails(payment);
              }
            } catch (error) {
              console.error('Error fetching payment details:', error);
            }
          }
        } else if (status === 'rejected') {
          setStatus('error');
        } else {
          setStatus('loading');
        }
      } catch (error) {
        console.error('Error processing payment result:', error);
        setStatus('error');
      }
    };

    fetchPaymentDetails();
  }, [searchParams]);

  const handleContinue = () => {
    navigate('/dashboard');
  };

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="text-center py-8">
            <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4 text-blue-600" />
            <p className="text-lg text-gray-600">Procesando tu pago...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <CardTitle className="text-2xl text-green-600">
              ¡Pago Exitoso!
            </CardTitle>
          </CardHeader>
          
          <CardContent className="text-center space-y-4">
            <p className="text-gray-600">
              Tu pago ha sido procesado exitosamente. Tu plan ha sido activado y ahora puedes disfrutar de todas las funcionalidades premium.
            </p>
            
            {paymentDetails && (
              <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Plan:</span>
                  <span className="font-medium">{paymentDetails.plan?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Monto:</span>
                  <span className="font-medium">
                    {new Intl.NumberFormat('es-CO', {
                      style: 'currency',
                      currency: 'COP',
                      minimumFractionDigits: 0
                    }).format(paymentDetails.amount)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Fecha:</span>
                  <span className="font-medium">
                    {new Date(paymentDetails.createdAt).toLocaleDateString('es-CO')}
                  </span>
                </div>
              </div>
            )}
            
            <Button
              onClick={handleContinue}
              className="w-full bg-green-600 hover:bg-green-700"
              size="lg"
            >
                Ir al Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <CardTitle className="text-2xl text-red-600">
            Pago Rechazado
          </CardTitle>
        </CardHeader>
        
        <CardContent className="text-center space-y-4">
          <p className="text-gray-600">
            Tu pago no pudo ser procesado. Por favor, verifica tu información de pago e intenta nuevamente.
          </p>
          
          <div className="space-y-3">
            <Button
              onClick={() => navigate('/dashboard')}
              className="w-full"
              variant="outline"
            >
              Volver al Dashboard
            </Button>
            
            <Button
              onClick={() => window.location.reload()}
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

export default PaymentSuccess;