import { useMemo } from 'react';
import { Text, View } from 'react-native';
import { usePokemonTypes } from '../../hooks/usePokemonTypes';
import { analyzeTeam } from '../../utils/typeChart';
import TypeBadge from '../TypeBadge/TypeBadge';
import { styles } from './TypeCoveragePanel_design';

export default function TypeCoveragePanel({ pokemonIds }: { pokemonIds: number[] }) {
  const { types, isLoading, hasError } = usePokemonTypes(pokemonIds);

  const analysis = useMemo(() => analyzeTeam(types), [types]);

  if (pokemonIds.length === 0) return null;

  const weaknesses = analysis.defense
    .filter((d) => d.weak > 0)
    .sort((a, b) => b.weak - a.weak);

  return (
    <View style={styles.panel}>
      <Text style={styles.heading}>Type Coverage</Text>
      <Text style={styles.sub}>
        {isLoading ? 'Loading types…' : 'Red outline: more members are weak than resist.'}
      </Text>
      {hasError && <Text style={styles.muted}>Some Pokémon couldn't be loaded.</Text>}

      <Text style={styles.sectionTitle}>Weak to</Text>
      {weaknesses.length === 0 ? (
        <Text style={styles.muted}>No shared weaknesses.</Text>
      ) : (
        <View style={styles.wrap}>
          {weaknesses.map((d) => (
            <View
              key={d.type}
              style={[styles.chip, d.weak > d.resist + d.immune && styles.chipDanger]}
            >
              <TypeBadge type={d.type} />
              <Text style={styles.count}>×{d.weak}</Text>
            </View>
          ))}
        </View>
      )}

      <Text style={styles.sectionTitle}>Hits super effectively</Text>
      <View style={styles.wrap}>
        {analysis.covered.map((t) => (
          <View key={t} style={styles.chip}>
            <TypeBadge type={t} />
          </View>
        ))}
      </View>

      {analysis.uncovered.length > 0 && (
        <>
          <Text style={styles.sectionTitle}>Not covered</Text>
          <View style={styles.wrap}>
            {analysis.uncovered.map((t) => (
              <View key={t} style={styles.chip}>
                <TypeBadge type={t} />
              </View>
            ))}
          </View>
        </>
      )}
    </View>
  );
}