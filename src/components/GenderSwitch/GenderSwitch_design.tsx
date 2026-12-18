import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const SWITCH = { trackW: 84, trackH: 40, knob: 32, pad: 4 };

export const styles = StyleSheet.create({
  track: {
    width: SWITCH.trackW,
    height: SWITCH.trackH,
    borderRadius: SWITCH.trackH / 2,
    padding: SWITCH.pad,
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  knob: {
    width: SWITCH.knob,
    height: SWITCH.knob,
    borderRadius: SWITCH.knob / 2,
    backgroundColor: colors.textPrimary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locked: { opacity: 0.6 },
});