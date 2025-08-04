import React, { useState, useEffect } from 'react';
import paymentService from '../services/paymentService';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { Loader2, CreditCard, CheckCircle, AlertCircle } from 'lucide-react';

interface Plan {
  _id: string;
  name: string;
  description: string;
  price: number;
  durationInDays: number;
  features: string[];
}

interface PaymentCheckoutProps {
  plan: Plan;
  onSuccess?: () => void;
  onCancel?: () => void;
  sandboxMode?: boolean;
}

const PaymentCheckout: React.FC<PaymentCheckoutProps> = ({
  plan,
  onSuccess,
  onCancel,
  sandboxMode = false
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preferenceId, setPreferenceId] = useState<string | null>(null);
  const [paymentUrl, setPaymentUrl] = useState<string | null>(null);
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);

  useEffect(() => {
    if (preferenceId && paymentUrl) {
      // Redirect to Mercado Pago checkout
      window.location.href = paymentUrl;
    }
  }, [preferenceId, paymentUrl]);

  const handleCreatePreference = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await paymentService.createPaymentPreference(plan._id);
      setPreferenceId(response.data.preferenceId);
      
      if (sandboxMode) {
        setPaymentUrl(response.data.sandboxInitPoint);
      } else {
        setPaymentUrl(response.data.initPoint);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error creating payment preference');
    } finally {
      setLoading(false);
    }
  };

  const handleMercadoPagoRedirect = () => {
    if (preferenceId) {
      paymentService.initializeMercadoPagoCheckout(preferenceId, sandboxMode);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <Card className="shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-gray-900">
            {plan.name}
          </CardTitle>
          <CardDescription className="text-lg">
            {plan.description}
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">
              {formatPrice(plan.price)}
            </div>
            <p className="text-gray-600">
              {plan.durationInDays === 30 ? 'Mensual' : 
               plan.durationInDays === 90 ? 'Trimestral' : 
               plan.durationInDays === 365 ? 'Anual' : 
               `${plan.durationInDays} días`}
            </p>
          </div>

          {plan.features && plan.features.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-semibold text-gray-900 mb-3">Características incluidas:</h3>
              <ul className="space-y-2">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {sandboxMode && (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Modo Sandbox activado - Usa tarjetas de prueba de Mercado Pago
              </AlertDescription>
            </Alert>
          )}

          <div className="space-y-4">
            {!showPaymentOptions ? (
              <Button
                onClick={() => setShowPaymentOptions(true)}
                className="w-full"
                size="lg"
              >
                Comenzar Pago
              </Button>
            ) : (
              <div className="space-y-3">
                <Button
                  onClick={handleCreatePreference}
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  size="lg"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Procesando...
                    </>
                  ) : (
                    <>
                      <CreditCard className="mr-2 h-4 w-4" />
                      Pagar con Mercado Pago
                    </>
                  )}
                </Button>

                <Button
                  onClick={handleMercadoPagoRedirect}
                  disabled={!preferenceId || loading}
                  className="w-full"
                  variant="outline"
                >
                  Ir al Checkout
                </Button>

                <Button
                  onClick={() => setShowPaymentOptions(false)}
                  variant="ghost"
                  className="w-full"
                  size="sm"
                >
                  Cancelar
                </Button>
              </div>
            )}
          </div>

          <div className="text-center text-sm text-gray-500">
            <p>✓ Pago seguro con Mercado Pago</p>
            <p>✓ Protección al comprador</p>
            <p>✓ Múltiples métodos de pago</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentCheckout;