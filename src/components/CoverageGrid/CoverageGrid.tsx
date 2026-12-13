import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { getPokemon } from '../../data/pokemon';
import { spriteUrl } from '../../services/pokeapi';
import { typeColors } from '../../theme';
import type { Tier } from '../../utils/coverage';
import { formatName } from '../../utils/format';
import { styles } from './CoverageGrid_design';

type Mode = 'defense' | 'offense';
type Props = { title: string; caption: string; tiers: Tier[]; mode: Mode };

const EMPTY = '-';

const multLabel = (m: number) => (m === 0.5 ? '½×' : m === 0.25 ? '¼×' : `${m}×`);

const TIER_NAMES: Record<Mode, Record<number, string>> = {
  defense: { 4: 'Weak', 2: 'Weak', 0.5: 'Resist', 0.25: 'Resist', 0: 'Immune' },
  offense: { 2: 'Super', 1: 'Neutral', 0.5: 'Not very', 0: 'No effect' },
};

const toneFor = (m: number, mode: Mode) => {
  if (m === 0) return styles.toneNone;
  if (m === 1) return styles.toneNeutral;
  // Defense: taking extra damage is bad. Offense: dealing extra damage is good.
  const good = mode === 'offense' ? m > 1 : m < 1;
  return good ? styles.toneGood : styles.toneBad;
};

export default function CoverageGrid({ title, caption, tiers, mode }: Props) {
  const [selected, setSelected] = useState<{ multiplier: number; type: string } | null>(null);

  const detail = selected
    ? tiers
        .find((t) => t.multiplier === selected.multiplier)
        ?.entries.find((e) => e.type === selected.type)
    : undefined;

  return (
    <View style={styles.panel}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.caption}>{caption}</Text>

      {tiers.map((tier) => (
        <View key={tier.multiplier} style={styles.tierRow}>
          <View style={[styles.tierLabel, toneFor(tier.multiplier, mode)]}>
            <Text style={styles.tierMult}>{multLabel(tier.multiplier)}</Text>
            <Text style={styles.tierName}>{TIER_NAMES[mode][tier.multiplier]}</Text>
          </View>

          <View style={styles.tierBody}>
            {tier.entries.length === 0 ? (
              <Text style={styles.dash}>{EMPTY}</Text>
            ) : (
              tier.entries.map((entry) => {
                const isSelected =
                  selected?.multiplier === tier.multiplier && selected.type === entry.type;
                return (
                  <Pressable
                    key={entry.type}
                    style={[
                      styles.chip,
                      { backgroundColor: (typeColors as Record<string, string>)[entry.type] },
                      isSelected && styles.chipSelected,
                    ]}
                    onPress={() =>
                      setSelected(isSelected ? null : { multiplier: tier.multiplier, type: entry.type })
                    }
                  >
                    <Text style={styles.chipText}>{entry.type.slice(0, 3).toUpperCase()}</Text>
                    {entry.members.length > 1 && (
                      <Text style={styles.chipCount}>×{entry.members.length}</Text>
                    )}
                  </Pressable>
                );
              })
            )}
          </View>
        </View>
      ))}

      {selected && detail && (
        <View style={styles.detail}>
          <Text style={styles.detailTitle}>
            {formatName(selected.type)} · {multLabel(selected.multiplier)}
          </Text>
          <View style={styles.detailRow}>
            {detail.members.map((m) => {
              const entry = getPokemon(m.pokemonId);
              return (
                <View key={m.pokemonId} style={styles.detailItem}>
                  <Image source={{ uri: spriteUrl(m.pokemonId) }} style={styles.detailSprite} />
                  <Text style={styles.detailName} numberOfLines={1}>
                    {entry ? formatName(entry.name) : `#${m.pokemonId}`}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>
      )}
    </View>
  );
}