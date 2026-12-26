import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function TourneyHeaderSlide({ img, name, rank, maxUsers }) {
  return (
    <View style={styles.header}>
      <Image
        source={typeof img === 'string' ? { uri: img } : img}
        style={styles.logo}
        resizeMode="contain"
      />
      <Text accessibilityRole="header" style={styles.name}>{name}</Text>
      <View style={styles.standing}>
        <Text style={styles.label}>Rank</Text>
        <Text style={styles.rank}>{rank} of {maxUsers}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginTop: 16,
    backgroundColor: '#19241D',
    borderRadius: 12,
  },
  logo: { width: 40, height: 40, borderRadius: 8, backgroundColor: '#FFFFFF' },
  name: { flex: 1, paddingHorizontal: 10, fontSize: 16, fontWeight: '600', color: '#FFFFFF' },
  standing: { alignItems: 'flex-end' },
  label: { fontSize: 13, color: '#B5C6BA', marginBottom: 3 },
  rank: { fontSize: 14, fontWeight: '600', color: '#64EB89' },
});
