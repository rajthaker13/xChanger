import React, { useEffect, useState } from 'react';
import QuoteRow from './QuoteRow';
import { sampleStocks } from './sampleData';

export default function StockSlide({ stockName, fullName, quoteProvider }) {
  const [response, setResponse] = useState(null);
  const sample = sampleStocks[stockName];
  const isSample = quoteProvider === undefined;

  useEffect(() => {
    setResponse(null);
    if (quoteProvider === undefined) return;

    let active = true;
    async function loadQuote() {
      let quote;
      try {
        quote = await quoteProvider(stockName);
      } catch {
        quote = null;
      }
      if (active) setResponse({ stockName, quoteProvider, quote });
    }

    loadQuote();
    return () => { active = false; };
  }, [stockName, quoteProvider]);

  // Hide a previous quote immediately, even before the new effect runs.
  const loading = !isSample && (
    response?.stockName !== stockName || response?.quoteProvider !== quoteProvider
  );
  const quote = isSample ? sample : response?.quote;

  return (
    <QuoteRow
      symbol={stockName}
      name={fullName ?? sample?.name}
      logo={sample?.logo}
      loading={loading}
      price={quote?.price}
      change={quote?.change}
    />
  );
}
