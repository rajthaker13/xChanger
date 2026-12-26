// Illustrative USD prices and changes in percentage points, not market history.
export const sampleStocks = {
  AAPL: { name: 'Apple', price: 145.88, change: 2.76, logo: require('../../assets/demoLogos/apple.png') },
  TSLA: { name: 'Tesla', price: 212.70, change: -3.20, logo: require('../../assets/demoLogos/tesla.png') },
  NFLX: { name: 'Netflix', price: 231.12, change: 1.42, logo: require('../../assets/demoLogos/netflix.jpeg') },
  AMZN: { name: 'Amazon', price: 116.02, change: 0.73, logo: require('../../assets/demoLogos/amazon.png') },
  TWTR: { name: 'Twitter', price: 43.74, change: 1.10 },
  RTX: { name: 'Raytheon', price: 84.10, change: -2.05 },
  FL: { name: 'Foot Locker', price: 30.45, change: -0.16 },
  F: { name: 'Ford Motor', price: 13.20, change: -3.50 },
  XOM: { name: 'Exxon Mobil', price: 90.02, change: 2.70 },
};

// The original tournament allocations are in thousands of dollars.
export const sampleLineups = [
  {
    name: 'J.P. Morgan Challenge',
    img: require('../../assets/images/jpMorgan.png'),
    rank: 235,
    maxUsers: 1000,
    totalInvested: 100,
    holdings: { AAPL: 20, TSLA: 50, NFLX: 30 },
  },
  {
    name: 'BOA Bracket',
    img: require('../../assets/images/bankOfAmerica.jpeg'),
    rank: 13,
    maxUsers: 200,
    totalInvested: 5,
    holdings: { AMZN: 3, TWTR: 2 },
  },
  {
    name: 'Capital One Cup',
    img: require('../../assets/images/Capital-One-Logo.png'),
    rank: 3,
    maxUsers: 100,
    totalInvested: 0.1,
    holdings: { RTX: 0.05, FL: 0.02, F: 0.02, XOM: 0.01 },
  },
];
