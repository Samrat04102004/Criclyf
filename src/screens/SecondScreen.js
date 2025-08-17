import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import GradientText from '../components/GradientText';

const { width, height } = Dimensions.get('window');

const SecondScreen = ({ onBack }) => {
  return (
    <LinearGradient
      colors={['#2d1b69', '#1a1a2e', '#0f0f23']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
    >
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header with Logo */}
        <View style={styles.header}>
          <Text style={styles.logo}>logo</Text>
        </View>

        {/* Vertical dotted line guide */}
        <View style={styles.dottedLine} />

        {/* Abstract 3D Shapes Container */}
        <View style={styles.shapesContainer}>
          {/* Shape 1: Top Left/Middle - Pink, Purple, Light Blue */}
          <View style={styles.shape1} />
          
          {/* Shape 2: Middle Right/Prominent - Pink to Blue/Teal */}
          <View style={styles.shape2} />
          
          {/* Shape 3: Bottom Right - Blue/Teal */}
          <View style={styles.shape3} />
        </View>

        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text style={styles.scriptText}>Play on</Text>
          <GradientText style={styles.boldText} colors={['#87CEEB', '#FF69B4']}>CRICLYF</GradientText>
          <Text style={styles.winText}>AND WIN</Text>
        </View>

        {/* Description */}
        <View style={styles.descriptionContainer}>
          <Text style={styles.descriptionText}>
            No platform fees, no commissions, no hassle.
          </Text>
        </View>

        {/* Call to Action Button */}
        <View style={styles.ctaContainer}>
          <TouchableOpacity 
            style={styles.ctaButton}
            onPress={onBack}
          >
            <Text style={styles.ctaText}>EARN ENDLESS MONEY</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  logo: {
    color: 'white',
    fontSize: 18,
    fontWeight: '500',
  },
  dottedLine: {
    position: 'absolute',
    left: width * 0.5,
    top: 0,
    bottom: 0,
    width: 1,
    borderStyle: 'dotted',
    borderWidth: 1,
    borderColor: 'rgba(135, 206, 235, 0.3)',
    zIndex: 0,
  },
  shapesContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: height,
    zIndex: 1,
  },
  shape1: {
    position: 'absolute',
    left: width * 0.45,
    top: 120,
    width: 120,
    height: 120,
    backgroundColor: 'transparent',
    borderTopLeftRadius: 60,
    borderBottomRightRadius: 60,
    transform: [{ rotate: '-30deg' }],
    opacity: 0.9,
    // Thick ribbon effect with iridescent colors
    borderWidth: 18,
    borderColor: 'transparent',
    borderTopColor: '#FF69B4',
    borderRightColor: '#9370DB',
    borderBottomColor: '#87CEEB',
  },
  shape2: {
    position: 'absolute',
    right: -40,
    top: 80,
    width: 250,
    height: 350,
    backgroundColor: 'transparent',
    borderTopLeftRadius: 125,
    borderBottomRightRadius: 175,
    transform: [{ rotate: '35deg' }],
    opacity: 0.85,
    // Large flowing ribbon with gradient
    borderWidth: 20,
    borderColor: 'transparent',
    borderLeftColor: '#FF69B4',
    borderTopColor: '#9370DB',
    borderRightColor: '#00CED1',
    borderBottomColor: '#20B2AA',
  },
  shape3: {
    position: 'absolute',
    right: 30,
    top: 280,
    width: 140,
    height: 160,
    backgroundColor: 'transparent',
    borderTopLeftRadius: 70,
    borderBottomRightRadius: 80,
    transform: [{ rotate: '-25deg' }],
    opacity: 0.8,
    // Teal/Blue curved shape extending off screen
    borderWidth: 16,
    borderColor: 'transparent',
    borderTopColor: '#00CED1',
    borderRightColor: '#20B2AA',
    borderBottomColor: '#48D1CC',
  },
  heroSection: {
    paddingHorizontal: 20,
    marginTop: height * 0.45,
    marginBottom: 30,
    zIndex: 2,
  },
  scriptText: {
    color: 'white',
    fontStyle: 'italic',
    fontWeight: '300',
    fontSize: 28,
    marginBottom: 10,
    textAlign: 'left',
    fontFamily: 'serif',
  },
  boldText: {
    fontWeight: 'bold',
    fontSize: 60,
    lineHeight: 52,
    letterSpacing: 0,
    fontFamily: 'sans-serif',
    textAlign: 'left',
    marginBottom: 5,
  },
  winText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 60,
    lineHeight: 52,
    letterSpacing: 0,
    textAlign: 'left',
    fontFamily: 'sans-serif',
  },
  descriptionContainer: {
    paddingHorizontal: 20,
    marginBottom: 40,
    zIndex: 2,
  },
  descriptionText: {
    color: 'white',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'left',
  },
  ctaContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    alignItems: 'center',
    zIndex: 2,
  },
  ctaButton: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 40,
    minWidth: 250,
    alignItems: 'center',
  },
  ctaText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

export default SecondScreen;
