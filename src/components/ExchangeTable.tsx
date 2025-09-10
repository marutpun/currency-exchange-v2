import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';

interface Props {
  currency: string;
  denom: number;
  rate: number;
  bgClassName: string;
}

export default function ExchangeTable({ currency, denom, rate, bgClassName }: Props) {
  return (
    <Table className={cn('text-base', bgClassName)}>
      <TableCaption className="text-base">
        Denom from {denom} to {denom * 10}
      </TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="text-center w-1/2 font-bold">{currency.toUpperCase()}</TableHead>
          <TableHead className="text-center w-1/2 font-bold">THB</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {Array.from({ length: 10 }, (_, i) => {
          const parseDenom = Number(((i + 1) * denom).toFixed(2));
          return (
            <TableRow key={parseDenom} className="border-gray-400">
              <TableCell>{parseDenom}</TableCell>
              <TableCell className="text-right">{(parseDenom / rate).toFixed(2)}</TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
