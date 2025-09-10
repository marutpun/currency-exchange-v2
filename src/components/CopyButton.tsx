import { Button } from '@/components/ui/button';
import { useCallback, useState, useRef, useEffect } from 'react';
import copy from 'copy-text-to-clipboard';
import { Copy as IconCopy } from 'lucide-react';

function useCopyButton({ number }: { number: number }) {
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const copyTimeout = useRef<number | undefined>(undefined);

  const copyCode = useCallback(() => {
    copy(number.toLocaleString('en-US', { maximumFractionDigits: 2 }));
    setIsCopied(true);
    copyTimeout.current = window.setTimeout(() => {
      setIsCopied(false);
    }, 1000);
  }, [number]);

  useEffect(() => () => window.clearTimeout(copyTimeout.current), []);

  return { copyCode, isCopied };
}

export default function CopyButton({ number }: { number: number }) {
  const { copyCode, isCopied } = useCopyButton({ number });

  return (
    <Button onClick={copyCode} variant="outline" size="sm" disabled={isNaN(number)}>
      {isCopied ? 'Copied!' : number.toLocaleString('en-US', { maximumFractionDigits: 2 })}
      <span aria-hidden="true">
        <IconCopy />
      </span>
    </Button>
  );
}
