import { Ionicons } from '@expo/vector-icons';
import { useEffect, useRef } from 'react';
import { Animated, Pressable } from 'react-native';
import { colors } from '../../theme';
import type { Gender } from '../../utils/build';
import { SWITCH, styles } from './GenderSwitch_design';

type Props = {
  value: Gender;
  canSwitch: boolean;              // false for single-gender and genderless Pokémon
  onChange: (g: Gender) => void;
};

const TRAVEL = SWITCH.trackW - SWITCH.knob - SWITCH.pad * 2;

const POSITION: Record<Gender, number> = { male: 0, female: 1, genderless: 0.5 };
const TRACK_COLOR: Record<Gender, string> = {
  male: colors.genderMale,
  female: colors.genderFemale,
  genderless: colors.border,
};
const ICON: Record<Gender, 'male' | 'female' | 'remove'> = {
  male: 'male',
  female: 'female',
  genderless: 'remove',
};
const ICON_COLOR: Record<Gender, string> = {
  male: colors.genderMale,
  female: colors.genderFemale,
  genderless: colors.textSecondary,
};

export default function GenderSwitch({ value, canSwitch, onChange }: Props) {
  const position = useRef(new Animated.Value(POSITION[value])).current;

  useEffect(() => {
    Animated.timing(position, {
      toValue: POSITION[value],
      duration: 160,
      useNativeDriver: true,
    }).start();
  }, [value, position]);

  const translateX = position.interpolate({
    inputRange: [0, 1],
    outputRange: [0, TRAVEL],
  });

  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={`Gender: ${value}`}
      accessibilityState={{ checked: value === 'female', disabled: !canSwitch }}
      disabled={!canSwitch}
      onPress={() => onChange(value === 'male' ? 'female' : 'male')}
      style={[styles.track, { backgroundColor: TRACK_COLOR[value] }, !canSwitch && styles.locked]}
    >
      <Animated.View style={[styles.knob, { transform: [{ translateX }] }]}>
        <Ionicons name={ICON[value]} size={20} color={ICON_COLOR[value]} />
      </Animated.View>
    </Pressable>
  );
}