import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

class PaymentService {
  constructor() {
    this.api = axios.create({
      baseURL: `${API_BASE_URL}/payments`,
    });

    this.api.interceptors.request.use((config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });
  }

  /**
   * Create a new payment preference for Mercado Pago
   * @param {string} planId - The ID of the plan to purchase
   * @returns {Promise} Response with preference data
   */
  async createPaymentPreference(planId) {
    try {
      const response = await this.api.post('/', { planId });
      return response.data;
    } catch (error) {
      console.error('Error creating payment preference:', error);
      throw new Error(error.response?.data?.error || 'Failed to create payment preference');
    }
  }

  /**
   * Get user's payment history
   * @returns {Promise} Response with payment history
   */
  async getPaymentHistory() {
    try {
      const response = await this.api.get('/');
      return response.data;
    } catch (error) {
      console.error('Error fetching payment history:', error);
      throw new Error(error.response?.data?.error || 'Failed to fetch payment history');
    }
  }

  /**
   * Get payment details by ID
   * @param {string} paymentId - The ID of the payment
   * @returns {Promise} Response with payment details
   */
  async getPaymentDetails(paymentId) {
    try {
      const response = await this.api.get(`/${paymentId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching payment details:', error);
      throw new Error(error.response?.data?.error || 'Failed to fetch payment details');
    }
  }

  /**
   * Get Mercado Pago payment details (admin only)
   * @param {string} mercadoPagoPaymentId - The Mercado Pago payment ID
   * @returns {Promise} Response with Mercado Pago payment details
   */
  async getMercadoPagoPaymentDetails(mercadoPagoPaymentId) {
    try {
      const response = await this.api.get(`/mercadopago/${mercadoPagoPaymentId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching Mercado Pago payment details:', error);
      throw new Error(error.response?.data?.error || 'Failed to fetch Mercado Pago payment details');
    }
  }

  /**
   * Initialize Mercado Pago checkout
   * @param {string} preferenceId - The Mercado Pago preference ID
   * @param {boolean} sandboxMode - Whether to use sandbox mode
   * @returns {void} Redirects to Mercado Pago checkout
   */
  initializeMercadoPagoCheckout(preferenceId, sandboxMode = false) {
    const baseUrl = sandboxMode 
      ? 'https://sandbox.mercadopago.com.co/checkout/v1/redirect' 
      : 'https://www.mercadopago.com.co/checkout/v1/redirect';
    
    window.location.href = `${baseUrl}?pref_id=${preferenceId}`;
  }

  /**
   * Check if Mercado Pago SDK is loaded
   * @returns {boolean} True if Mercado Pago SDK is available
   */
  isMercadoPagoSdkLoaded() {
    return typeof MercadoPago !== 'undefined';
  }

  /**
   * Initialize Mercado Pago SDK
   * @param {string} publicKey - Mercado Pago public key
   */
  initializeMercadoPagoSdk(publicKey) {
    if (!this.isMercadoPagoSdkLoaded()) {
      const script = document.createElement('script');
      script.src = 'https://sdk.mercadopago.com/js/v2';
      script.async = true;
      document.head.appendChild(script);
      
      return new Promise((resolve) => {
        script.onload = () => {
          window.mercadopago = new MercadoPago(publicKey);
          resolve(window.mercadopago);
        };
      });
    }
    
    if (!window.mercadopago) {
      window.mercadopago = new MercadoPago(publicKey);
    }
    
    return Promise.resolve(window.mercadopago);
  }

  /**
   * Create a brick controller for card payment
   * @param {string} containerId - The ID of the container element
   * @param {object} options - Configuration options for the brick
   * @returns {Promise} Mercado Pago brick controller
   */
  async createCardPaymentBrick(containerId, options = {}) {
    if (!this.isMercadoPagoSdkLoaded()) {
      throw new Error('Mercado Pago SDK not loaded');
    }

    const bricksBuilder = window.mercadopago.bricks();
    
    const defaultOptions = {
      initialization: {
        amount: options.amount || 1000,
      },
      customization: {
        visual: {
          style: {
            theme: 'default',
          },
        },
      },
      callbacks: {
        onReady: () => {
          console.log('Brick ready');
        },
        onError: (error) => {
          console.error('Brick error:', error);
        },
        onSubmit: (formData) => {
          return new Promise((resolve, reject) => {
            fetch('/process_payment', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify(formData),
            })
              .then((response) => response.json())
              .then((response) => {
                resolve(response);
              })
              .catch((error) => {
                reject(error);
              });
          });
        },
      },
    };

    return await bricksBuilder.create('cardPayment', containerId, { ...defaultOptions, ...options });
  }
}

export default new PaymentService();