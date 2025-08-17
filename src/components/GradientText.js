import React from 'react';
import { Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MaskedView from '@react-native-masked-view/masked-view';

const GradientText = ({ style, children, colors = ['#899CFF', '#924FFF', '#F442B5', '#D61672'] }) => {
  return (
    <MaskedView
      maskElement={<Text style={style}>{children}</Text>}
    >
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{ flex: 1, height: style?.fontSize || 60 }}
      />
    </MaskedView>
  );
};

export default GradientText;
