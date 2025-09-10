import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { CopyButton } from '@/components/';

interface Props {
  defaultCurrency: string;
  globalRate: number;
}

export default function Converter({ defaultCurrency, globalRate }: Props) {
  const [rate, setRate] = useState<number>(0);

  const _handleInputRateConverter = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRate(Number(event.currentTarget.value));
  };

  const convertedRate = rate / globalRate;
  return (
    <Card>
      <CardHeader>
        <CardTitle>Converter</CardTitle>
        <CardDescription>Currency Converter</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Label className="text-base" htmlFor="amountFrom">
          From {defaultCurrency.toUpperCase()}
        </Label>
        <Input
          className="text-base"
          type="text"
          inputMode="numeric"
          id="amountFrom"
          pattern="[0-9]*"
          onChange={_handleInputRateConverter}
        />
        <div className={cn('Statistics_value', { 'text-red-600': isNaN(rate) })}>
          {isNaN(rate) ? 'Error' : convertedRate.toLocaleString('en-US', { maximumFractionDigits: 2 })}
        </div>
        <div className={cn('Statistics_label', { 'text-red-600': isNaN(rate) })}>
          {isNaN(rate) ? 'Amount must be in number' : 'THB'}
        </div>
        <div className="flex justify-center">
          <CopyButton number={convertedRate} />
        </div>
      </CardContent>
    </Card>
  );
}
