import { useLoaderData } from 'react-router';
import type { loader } from '@/loaders/exchangeRateLoader';
import { Selector, ExchangeTable, Converter } from './components';
import { useEffect, useState } from 'react';

export default function App() {
  const { data } = useLoaderData<typeof loader>();
  const [globalCurrencyCode, setGlobalCurrencyCode] = useState('usd');
  const [globalRate, setGlobalRate] = useState(data.rates.USD);

  useEffect(() => {
    setGlobalRate(data.rates[globalCurrencyCode.toUpperCase()]);
  }, [globalCurrencyCode]);

  return (
    <div className="container mt-4 space-y-4">
      <h1 className="scroll-m-20 text-center text-2xl lg:text-4xl font-extrabold tracking-tight text-balance">
        Currency Exchange Rate Table
      </h1>
      <div className="grid grid-cols-1 lg:grid-cols-5 grid-rows-1 gap-4">
        <div className="space-y-4">
          <Selector defaultCurrency={globalCurrencyCode} setGlobalCurrencyCode={setGlobalCurrencyCode} />
          <Converter defaultCurrency={globalCurrencyCode} globalRate={globalRate} />
        </div>
        <ExchangeTable bgClassName="bg-blue-50" currency={globalCurrencyCode} denom={0.1} rate={globalRate} />
        <ExchangeTable bgClassName="bg-red-50" currency={globalCurrencyCode} denom={1} rate={globalRate} />
        <ExchangeTable bgClassName="bg-yellow-50" currency={globalCurrencyCode} denom={10} rate={globalRate} />
        <ExchangeTable bgClassName="bg-green-50" currency={globalCurrencyCode} denom={100} rate={globalRate} />
      </div>
    </div>
  );
}
