import axios from 'axios';
import { data } from 'react-router';

const apiFunction = '.netlify/functions/exchangeRate';

export async function loader() {
  try {
    const response = await axios.get(apiFunction);

    if (!response.data.success) {
      throw data(response.data.message, { status: response.status });
    }

    return { data: response.data };
  } catch (error) {
    throw data(error, { status: 404 });
  }
}
