/**
 * Lambda compatibility for Functions
 * https://docs.netlify.com/build/functions/lambda-compatibility/
 */

import type { Handler } from '@netlify/functions';
import axios from 'axios';

const apikey = process.env.VITE_EXCHANGE_RATE_API;
const apiUrl = 'https://api.apilayer.com/exchangerates_data/latest?base=thb';

const fetchOptions = {
  headers: { apikey },
};

export const handler: Handler = async () => {
  try {
    const response = await axios.get(apiUrl, fetchOptions);
    return {
      statusCode: 200,
      body: JSON.stringify(response.data),
      headers: {
        'Content-Type': 'application/json',
      },
    };
  } catch (error) {
    const status = error.response?.status || 500;
    const message = error.response?.data || error.message;

    return {
      statusCode: status,
      body: JSON.stringify({ error: message }),
    };
  }
};
