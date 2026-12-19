import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { itemSpriteUrl } from '../../data/items';
import { getMove } from '../../data/moves';
import { getNature } from '../../data/natures';
import { usePokemonDetail } from '../../hooks/usePokemonDetail';
import { colors, typeColors } from '../../theme';
import {
  DEFAULT_LEVEL, effectiveId, MAX_EV_TOTAL, STAT_KEYS, STAT_LABELS, type PokemonBuild,
} from '../../utils/build';
import { formatName } from '../../utils/format';
import { calcStats } from '../../utils/stats';
import { styles } from './BuildSummary_design';

type Props = {
  build: PokemonBuild;
  level?: number;   // when given, the parent controls the level and the toggle is hidden
  bare?: boolean;   // no card border or title, for use inside another card
};

export default function BuildSummary({ build, level: levelProp, bare }: Props) {
  const [ownLevel, setOwnLevel] = useState(DEFAULT_LEVEL);
  const level = levelProp ?? ownLevel;

  // A transformed form (like a Mega) has its own base stats
  const { data, isLoading, isError } = usePokemonDetail(effectiveId(build));
  const base = data?.baseStats;
  const final = base ? calcStats(base, build.ivs, build.evs, build.nature, level) : null;

  const nature = getNature(build.nature);
  const evTotal = STAT_KEYS.reduce((n, k) => n + build.evs[k], 0);
  const baseTotal = base ? STAT_KEYS.reduce((n, k) => n + base[k], 0) : null;
  const teraColor = (typeColors as Record<string, string>)[build.teraType] ?? colors.border;

  return (
    <View style={bare ? styles.bare : styles.card}>
      {!bare && <Text style={styles.title}>Summary</Text>}

      {/* Item, ability, nature, Tera type, gender */}
      <View style={styles.tags}>
        <View style={styles.tag}>
          {build.item ? (
            <>
              <Image
                source={{ uri: itemSpriteUrl(build.item) }}
                style={styles.tagSprite}
                contentFit="contain"
              />
              <Text style={styles.tagText}>{formatName(build.item)}</Text>
            </>
          ) : (
            <Text style={[styles.tagText, styles.muted]}>Item -</Text>
          )}
        </View>

        <View style={styles.tag}>
          {build.ability ? (
            <Text style={styles.tagText}>{formatName(build.ability)}</Text>
          ) : (
            <Text style={[styles.tagText, styles.muted]}>Ability -</Text>
          )}
        </View>

        <View style={styles.tag}>
          <Text style={styles.tagText}>{formatName(nature.name)}</Text>
          {nature.plus && nature.minus ? (
            <Text style={styles.tagSub}>
              <Text style={styles.plus}>+{STAT_LABELS[nature.plus]}</Text>{' '}
              <Text style={styles.minus}>−{STAT_LABELS[nature.minus]}</Text>
            </Text>
          ) : (
            <Text style={styles.tagSub}>neutral</Text>
          )}
        </View>

        <View style={[styles.tag, { backgroundColor: teraColor }]}>
          <Text style={styles.tagText}>Tera {formatName(build.teraType)}</Text>
        </View>

        {build.gender && (
          <View style={styles.tag}>
            <Ionicons
              name={build.gender === 'male' ? 'male' : build.gender === 'female' ? 'female' : 'remove'}
              size={16}
              color={
                build.gender === 'male'
                  ? colors.genderMale
                  : build.gender === 'female'
                    ? colors.genderFemale
                    : colors.textSecondary
              }
            />
          </View>
        )}
      </View>

      {/* Moves */}
      <View style={styles.moves}>
        {[0, 1, 2, 3].map((i) => {
          const slug = build.moves[i];
          const move = slug ? getMove(slug) : undefined;
          const bg = move ? (typeColors as Record<string, string>)[move.type] : undefined;
          return (
            <View key={i} style={[styles.move, bg ? { backgroundColor: bg } : styles.moveEmpty]}>
              <Text style={[styles.moveText, !slug && styles.muted]} numberOfLines={1}>
                {slug ? formatName(slug) : '-'}
              </Text>
            </View>
          );
        })}
      </View>

      {/* Stats */}
      <View style={styles.statsHeader}>
        <Text style={styles.statsTitle}>Stats</Text>
      </View>

      <View style={styles.row}>
        <Text style={[styles.label, styles.headText]} />
        <Text style={[styles.numCell, styles.headText]}>BASE</Text>
        <Text style={[styles.numCell, styles.headText]}>IV</Text>
        <Text style={[styles.numCell, styles.headText]}>EV</Text>
        <Text style={[styles.finalCell, styles.headText]}>STAT</Text>
        <View style={{ flex: 1 }} />
      </View>

      {STAT_KEYS.map((k) => {
        const raised = nature.plus === k;
        const lowered = nature.minus === k;
        const natureStyle = raised ? styles.plus : lowered ? styles.minus : null;
        const pct = final ? Math.min(100, (final[k] / (level * 7.2)) * 100) : 0;

        return (
          <View key={k} style={styles.row}>
            <Text style={[styles.label, natureStyle]}>{STAT_LABELS[k]}</Text>
            <Text style={styles.numCell}>{base ? base[k] : '-'}</Text>
            <Text style={styles.numCell}>{build.ivs[k]}</Text>
            <Text style={styles.numCell}>{build.evs[k]}</Text>
            <Text style={[styles.finalCell, natureStyle]}>{final ? final[k] : '-'}</Text>
            <View style={styles.barTrack}>
              <View style={[styles.barFill, { width: `${pct}%` }]} />
            </View>
          </View>
        );
      })}

      <Text style={styles.footer}>
        EV total {evTotal} / {MAX_EV_TOTAL} · Base total {baseTotal ?? '-'}
        {isLoading ? ' · Loading base stats…' : ''}
        {isError ? ' · Base stats need a connection' : ''}
      </Text>
    </View>
  );
}