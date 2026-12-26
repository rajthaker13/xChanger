import React from 'react';
import { StyleSheet, Text } from 'react-native';
import StockRow from './StockRow';

export default function QuoteRow({ symbol, name, logo, price, change, loading }) {
  const hasPrice = Number.isFinite(price) && price >= 0;
  const hasChange = hasPrice && Number.isFinite(change);
  const tone = change > 0 ? styles.up : change < 0 ? styles.down : styles.muted;

  return (
    <StockRow symbol={symbol} name={name} logo={logo}>
      {loading || !hasPrice ? (
        <Text style={styles.muted}>{loading ? 'Loading…' : 'Unavailable'}</Text>
      ) : (
        <Text style={styles.price}>${price.toFixed(2)}</Text>
      )}
      {!loading && hasChange && (
        <Text style={[styles.change, tone]}>
          {change > 0 ? '+' : ''}{change.toFixed(2)}%
        </Text>
      )}
    </StockRow>
  );
}

const styles = StyleSheet.create({
  muted: { color: '#ADAEB3', fontSize: 14 },
  price: { fontSize: 17, fontWeight: '500', color: '#FFFFFF', fontVariant: ['tabular-nums'] },
  change: { fontSize: 14, marginTop: 3, fontVariant: ['tabular-nums'] },
  up: { color: '#54EB77' },
  down: { color: '#FF827F' },
});
