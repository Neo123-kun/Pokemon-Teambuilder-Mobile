import Slider from '@react-native-community/slider';
import { useEffect, useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { colors } from '../../theme';
import { STAT_KEYS, STAT_LABELS, type StatKey, type Stats } from '../../utils/build';
import { styles } from './StatEditor_design';

type Action = { label: string; onPress: () => void };

type Props = {
  values: Stats;
  max: number;                 // cap for a single stat
  totalMax?: number;           // shared cap across all stats (EVs)
  onChange: (stat: StatKey, value: number) => void;
  actions?: Action[];
};

type RowProps = {
  label: string;
  value: number;
  max: number;                 // slider range
  limit: number;               // highest value currently allowed
  onCommit: (v: number) => void;
};

function StatRow({ label, value, max, limit, onCommit }: RowProps) {
  const [live, setLive] = useState(value);
  const [draft, setDraft] = useState(String(value));

  // Follow the stored value (resets, quick actions, clamping)
  useEffect(() => {
    setLive(value);
    setDraft(String(value));
  }, [value]);

  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Slider
        style={styles.slider}
        minimumValue={0}
        maximumValue={max}
        step={1}
        value={live}
        minimumTrackTintColor={colors.stellar}
        maximumTrackTintColor={colors.border}
        thumbTintColor={colors.secondary}
        onValueChange={(v) => {
          const c = Math.min(Math.round(v), limit);
          setLive(c);
          setDraft(String(c));
        }}
        onSlidingComplete={(v) => onCommit(Math.min(Math.round(v), limit))}
      />
      <TextInput
        style={styles.input}
        value={draft}
        keyboardType="number-pad"
        maxLength={3}
        selectTextOnFocus
        onChangeText={(t) => {
          const digits = t.replace(/[^0-9]/g, '');
          if (digits === '') {
            setDraft('');
            return;
          }
          const c = Math.min(parseInt(digits, 10), limit);
          setDraft(String(c));
          setLive(c);
          onCommit(c);
        }}
        onBlur={() => setDraft(String(value))}
      />
    </View>
  );
}

export default function StatEditor({ values, max, totalMax, onChange, actions }: Props) {
  const total = STAT_KEYS.reduce((sum, k) => sum + values[k], 0);

  return (
    <View>
      <View style={styles.headerRow}>
        <Text style={styles.total}>
          {totalMax ? `Total ${total} / ${totalMax}` : ' '}
        </Text>
        <View style={styles.actions}>
          {actions?.map((a) => (
            <Pressable key={a.label} onPress={a.onPress} hitSlop={8}>
              <Text style={styles.actionText}>{a.label}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      {STAT_KEYS.map((key) => {
        // For EVs, a stat can only grow by what's left in the shared pool
        const limit = totalMax
          ? Math.min(max, totalMax - (total - values[key]))
          : max;
        return (
          <StatRow
            key={key}
            label={STAT_LABELS[key]}
            value={values[key]}
            max={max}
            limit={limit}
            onCommit={(v) => onChange(key, v)}
          />
        );
      })}
    </View>
  );
}