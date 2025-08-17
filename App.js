import React, { useState } from 'react';
import LandingScreen from './src/screens/LandingScreen';
import SecondScreen from './src/screens/SecondScreen';

const App = () => {
  const [currentScreen, setCurrentScreen] = useState('landing');

  const navigateToSecond = () => setCurrentScreen('second');
  const navigateToLanding = () => setCurrentScreen('landing');

  if (currentScreen === 'second') {
    return <SecondScreen onBack={navigateToLanding} />;
  }

  return <LandingScreen onNavigate={navigateToSecond} />;
};

export default App;
