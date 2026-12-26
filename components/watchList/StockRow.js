import React, { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function StockRow({ symbol, name, logo, children }) {
  const [failedLogo, setFailedLogo] = useState(null);
  const showLogo = logo != null && logo !== failedLogo;
  const initials = (name || symbol).split(' ').map(word => word.charAt(0)).join('').slice(0, 2);

  return (
    <View style={styles.row}>
      {showLogo ? (
        <View style={styles.mark}>
          <Image
            source={typeof logo === 'string' ? { uri: logo } : logo}
            style={[styles.logo, symbol === 'TSLA' && styles.inset]}
            resizeMode="contain"
            onError={() => setFailedLogo(logo)}
          />
        </View>
      ) : (
        <View style={[styles.mark, styles.initial]}>
          <Text style={styles.letter}>{initials}</Text>
        </View>
      )}
      <View style={styles.identity}>
        <Text style={styles.symbol}>{symbol}</Text>
        <Text style={styles.name}>{name}</Text>
      </View>
      <View style={styles.values}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 74,
    paddingVertical: 12,
    borderBottomColor: '#242525',
    borderBottomWidth: 1,
  },
  mark: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  logo: { width: 40, height: 40 },
  inset: { width: 28, height: 28 },
  initial: { backgroundColor: '#252729' },
  letter: { color: '#D4D7D9', fontWeight: '600', fontSize: 15 },
  identity: { flex: 1, paddingHorizontal: 12, minWidth: 0 },
  symbol: { fontSize: 17, fontWeight: '600', color: '#FFFFFF' },
  name: { color: '#ADAEB3', fontSize: 14, marginTop: 3 },
  values: { alignItems: 'flex-end', maxWidth: '46%' },
});
