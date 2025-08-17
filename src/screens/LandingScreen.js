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
import {
  SwapIcon,
  InfinityIcon,
  DownloadIcon,
  ShieldIcon,
  RefreshIcon,
  LadderIcon,
} from '../components/CustomIcons';

const { width, height } = Dimensions.get('window');

const LandingScreen = ({ onNavigate }) => {
  return (
    <LinearGradient
      colors={['#1a1a2e', '#16213e', '#0f0f23']}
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

        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text style={styles.scriptText}>Join to</Text>
          <Text style={styles.boldText}>FUTURE</Text>
          <GradientText style={styles.gradientText}>GAMING</GradientText>
        </View>

        {/* Description */}
        <View style={styles.descriptionContainer}>
          <Text style={styles.descriptionText}>
            Rolade is the fastest blockchain in the world and the fastest growing ecosystem in crypto, with over 800 projects spanning DeFi, NFTs, Web3 and more.
          </Text>
        </View>

        {/* Criclyf Buttons Grid */}
        <View style={styles.buttonsGrid}>
          {/* Row 1 */}
          <View style={styles.buttonRow}>
            <TouchableOpacity style={[styles.criclyfButton, styles.blueButton]}>
              <SwapIcon size={20} />
              <Text style={styles.buttonText}>Criclyf</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={[styles.criclyfButton, styles.blueButton]}>
              <InfinityIcon size={18} />
              <Text style={styles.buttonText}>Criclyf</Text>
            </TouchableOpacity>
          </View>

          {/* Row 2 */}
          <View style={styles.buttonRow}>
            <TouchableOpacity style={[styles.criclyfButton, styles.orangeButton]}>
              <DownloadIcon size={20} />
              <Text style={styles.buttonText}>Criclyf</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={[styles.criclyfButton, styles.blueButton]}>
              <ShieldIcon size={20} />
              <Text style={styles.buttonText}>Criclyf</Text>
            </TouchableOpacity>
          </View>

          {/* Row 3 */}
          <View style={styles.buttonRow}>
            <TouchableOpacity style={[styles.criclyfButton, styles.orangeButton]}>
              <RefreshIcon size={20} />
              <Text style={styles.buttonText}>Criclyf</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={[styles.criclyfButton, styles.blueButton]}>
              <LadderIcon size={20} />
              <Text style={styles.buttonText}>Criclyf</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Call to Action Button */}
        <View style={styles.ctaContainer}>
          <TouchableOpacity 
            style={styles.ctaButton}
            onPress={onNavigate}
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
  heroSection: {
    paddingHorizontal: 20,
    marginBottom: 30,
    marginTop: 20,
  },
  scriptText: {
    color: 'white',
    fontStyle: 'italic',
    fontWeight: '300',
    fontSize: 28,
    marginBottom: 10,
    textAlign: 'left',
    fontFamily: 'serif', // Using system serif font instead of Adonitha
  },
  boldText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 60,
    lineHeight: 52,
    letterSpacing: 0,
    marginBottom: 5,
    textAlign: 'left',
    fontFamily: 'sans-serif', // Using system sans-serif font instead of Airstrike Bold
  },
  gradientText: {
    fontWeight: 'bold',
    fontSize: 60,
    lineHeight: 52,
    letterSpacing: 0,
    fontFamily: 'sans-serif', // Using system sans-serif font instead of Airstrike Bold
    textAlign: 'left',
  },
  descriptionContainer: {
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  descriptionText: {
    color: 'white',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'left',
  },
  buttonsGrid: {
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  criclyfButton: {
    backgroundColor: 'rgba(26, 26, 46, 0.8)',
    borderRadius: 25,
    paddingVertical: 15,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: (width - 60) / 2,
    minHeight: 50,
    borderWidth: 1,
  },
  blueButton: {
    borderColor: 'rgba(135, 206, 235, 0.3)',
  },
  orangeButton: {
    borderColor: 'rgba(255, 165, 0, 0.3)',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  ctaContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    alignItems: 'center',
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

export default LandingScreen;
