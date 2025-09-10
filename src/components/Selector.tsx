import { useLoaderData } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectGroup,
  SelectLabel,
} from '@/components/ui/select';
import { tier0Group } from '@/config';

interface Props {
  defaultCurrency: string;
  setGlobalCurrencyCode: (code: string) => void;
}

export default function Selector({ defaultCurrency, setGlobalCurrencyCode }: Props) {
  const { data } = useLoaderData();

  const _handleSelect = (currency: string) => {
    setGlobalCurrencyCode(currency);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Currency Selector</CardTitle>
        <CardDescription>Switch to your preference currency</CardDescription>
      </CardHeader>
      <CardContent>
        <Select defaultValue={defaultCurrency} onValueChange={_handleSelect}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select a currency" />
          </SelectTrigger>
          <SelectContent>
            {tier0Group.map((group) => (
              <SelectGroup>
                <SelectLabel>{group.title}</SelectLabel>
                {group.currencies.map((currency) => (
                  <SelectItem value={currency.code} key={currency.code}>
                    {currency.code.toUpperCase()} - {currency.fullCurrency}
                  </SelectItem>
                ))}
              </SelectGroup>
            ))}
            <SelectGroup>
              <SelectLabel>All currency</SelectLabel>
              {Object.keys(data.rates).map((code) => (
                <SelectItem key={code} value={code}>
                  {code}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </CardContent>
    </Card>
  );
}
