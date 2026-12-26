import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import StockSlide from '../components/watchList/StockSlide';
import TourneyHeaderSlide from '../components/watchList/TourneyHeaderSlide';
import TourneyStockSlide from '../components/watchList/TourneyStockSlide';
import { sampleStocks, sampleLineups } from '../components/watchList/sampleData';

export default function WatchList({ quoteProvider }) {
  const [listMode, setListMode] = useState('Stocks');
  const showStocks = listMode === 'Stocks';

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text accessibilityRole="header" style={styles.title}>Watchlist</Text>
        <Text style={styles.badge}>
          {showStocks && quoteProvider !== undefined ? 'Provider quotes' : 'Sample data'}
        </Text>
      </View>
      <View accessibilityRole="tablist" style={styles.tabs}>
        {['Stocks', 'Lineups'].map(mode => {
          const selected = listMode === mode;
          return (
            <TouchableOpacity
              key={mode}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              aria-selected={selected}
              onPress={() => setListMode(mode)}
              style={[styles.tab, selected && styles.activeTab]}
            >
              <Text style={[styles.label, selected && styles.activeLabel]}>{mode}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <ScrollView key={listMode} contentContainerStyle={styles.content}>
        {showStocks ? (
          <View>
            <View style={styles.columns}>
              <Text style={styles.column}>Company</Text>
              <Text style={styles.column}>Price (USD) / Change</Text>
            </View>
            {Object.keys(sampleStocks).map(symbol => (
              <StockSlide key={symbol} stockName={symbol} quoteProvider={quoteProvider} />
            ))}
          </View>
        ) : (
          sampleLineups.map(({ holdings, totalInvested, ...tournament }) => (
            <View key={tournament.name}>
              <TourneyHeaderSlide {...tournament} />
              {Object.entries(holdings).map(([symbol, invested]) => (
                <TourneyStockSlide
                  key={symbol}
                  stockName={symbol}
                  invested={invested}
                  totalInvested={totalInvested}
                />
              ))}
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#0A0B0C', paddingTop: 24 },
  content: { paddingHorizontal: 20, paddingBottom: 20 },
  header: {
    marginHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  title: { fontSize: 30, fontWeight: '700', color: '#FFFFFF', letterSpacing: -0.6 },
  badge: {
    backgroundColor: '#212523',
    color: '#CFD8D1',
    fontSize: 13,
    fontWeight: '500',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    overflow: 'hidden',
  },
  tabs: {
    marginHorizontal: 20,
    flexDirection: 'row',
    backgroundColor: '#1C1E20',
    marginTop: 18,
    padding: 4,
    borderRadius: 26,
  },
  tab: {
    flex: 1,
    minHeight: 44,
    paddingVertical: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 22,
  },
  activeTab: { backgroundColor: '#55EF77' },
  label: { fontSize: 16, fontWeight: '600', color: '#D4D6D8' },
  activeLabel: { color: '#07140B' },
  columns: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    paddingTop: 20,
    paddingBottom: 10,
    borderBottomColor: '#303235',
    borderBottomWidth: 1,
  },
  column: { fontSize: 13, fontWeight: '500', color: '#ADAEB3' },
});
