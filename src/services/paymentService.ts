import axios from 'axios';

export const generatePixPayment = async (userEmail: string, userId: string) => {
  // Em produção, isso deve ser feito via Cloud Function para segurança
  const accessToken = process.env.EXPO_PUBLIC_MERCADO_PAGO_ACCESS_TOKEN;
  const url = 'https://api.mercadopago.com/v1/payments';

  const paymentData = {
    transaction_amount: 9.90,
    description: 'Upgrade TUTORIA PRO',
    payment_method_id: 'pix',
    payer: {
      email: userEmail,
      identification: {
        type: 'CPF',
        number: '12345678909' // Placeholder, em prod pedir ao usuário
      }
    },
    external_reference: userId
  };

  try {
    const response = await axios.post(url, paymentData, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      }
    });

    return {
      qrCode: response.data.point_of_interaction.transaction_data.qr_code,
      qrCodeBase64: response.data.point_of_interaction.transaction_data.qr_code_base64,
      id: response.data.id
    };
  } catch (error) {
    console.error("Erro ao gerar pagamento PIX:", error);
    throw error;
  }
};

export const checkPaymentStatus = async (paymentId: string) => {
  const accessToken = process.env.EXPO_PUBLIC_MERCADO_PAGO_ACCESS_TOKEN;
  const url = `https://api.mercadopago.com/v1/payments/${paymentId}`;

  try {
    const response = await axios.get(url, {
      headers: { 'Authorization': `Bearer ${accessToken}` }
    });
    return response.data.status; // 'approved', 'pending', etc.
  } catch (error) {
    console.error("Erro ao verificar status:", error);
    return 'error';
  }
};
