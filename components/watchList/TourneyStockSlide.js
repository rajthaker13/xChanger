import React from 'react';
import { StyleSheet, Text } from 'react-native';
import StockRow from './StockRow';
import { sampleStocks } from './sampleData';

function dollars(thousands) {
  return '$' + Math.round(thousands * 1000).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export default function TourneyStockSlide({ stockName, fullName, invested, totalInvested }) {
  const stock = sampleStocks[stockName];
  return (
    <StockRow symbol={stockName} name={fullName ?? stock?.name} logo={stock?.logo}>
      <Text style={styles.invested}>{dollars(invested)}</Text>
      <Text style={styles.total}>of {dollars(totalInvested)}</Text>
    </StockRow>
  );
}

const styles = StyleSheet.create({
  invested: { fontSize: 17, fontWeight: '500', color: '#FFFFFF', fontVariant: ['tabular-nums'] },
  total: { fontSize: 14, color: '#ADAEB3', marginTop: 3 },
});
