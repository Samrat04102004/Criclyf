import React from 'react';
import { Image, StyleSheet } from 'react-native';

// Swap arrows icon (horizontal S/Z shape) - First row icon
export const SwapIcon = ({ size = 20 }) => (
  <Image
    source={require('../assets/icons/icon1.png')}
    style={[styles.icon, { width: size, height: size }]}
    resizeMode="contain"
  />
);

// Infinity symbol icon - First row icon
export const InfinityIcon = ({ size = 18 }) => (
  <Image
    source={require('../assets/icons/icon2.png')}
    style={[styles.icon, { width: size, height: size }]}
    resizeMode="contain"
  />
);

// Download arrow icon - Second row icon
export const DownloadIcon = ({ size = 20 }) => (
  <Image
    source={require('../assets/icons/icon3.png')}
    style={[styles.icon, { width: size, height: size }]}
    resizeMode="contain"
  />
);

// Shield icon - Second row icon
export const ShieldIcon = ({ size = 20 }) => (
  <Image
    source={require('../assets/icons/icon4.png')}
    style={[styles.icon, { width: size, height: size }]}
    resizeMode="contain"
  />
);

// Refresh/curved arrow icon - Third row icon
export const RefreshIcon = ({ size = 20 }) => (
  <Image
    source={require('../assets/icons/icon5.png')}
    style={[styles.icon, { width: size, height: size }]}
    resizeMode="contain"
  />
);

// Ladder icon - Third row icon
export const LadderIcon = ({ size = 20 }) => (
  <Image
    source={require('../assets/icons/icon1.png')}
    style={[styles.icon, { width: size, height: size }]}
    resizeMode="contain"
  />
);

const styles = StyleSheet.create({
  icon: {
    marginRight: 8,
  },
});
