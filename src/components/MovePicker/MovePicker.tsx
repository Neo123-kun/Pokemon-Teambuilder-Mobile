import { useMemo, useState } from 'react';
import {
    FlatList, Modal, Pressable, ScrollView, Switch, Text, TextInput, View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MOVES } from '../../data/moves';
import { useLearnableMoves } from '../../hooks/useLearnableMoves';
import { colors, typeColors } from '../../theme';
import { formatName } from '../../utils/format';
import { ALL_TYPES } from '../../utils/typeChart';
import MoveCard from '../MoveCard/MoveCard';
import { styles } from './MovePicker_design';

type Props = {
  visible: boolean;
  pokemonId: number;
  takenMoves: (string | null)[];   // moves already in the other slots
  onSelect: (slug: string) => void;
  onClose: () => void;
};

export default function MovePicker({ visible, pokemonId, takenMoves, onSelect, onClose }: Props) {
  const { data: learnable, isLoading, isError, refetch } = useLearnableMoves(pokemonId);
  const [query, setQuery] = useState('');
  const [type, setType] = useState<string | null>(null);
  const [onlyLearnable, setOnlyLearnable] = useState(true);

  const learnableSet = useMemo(() => new Set(learnable ?? []), [learnable]);
  const useLearnset = onlyLearnable && !!learnable;

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MOVES.filter(
      (m) =>
        (!useLearnset || learnableSet.has(m.name)) &&
        (!type || m.type === type) &&
        (!q || m.name.replace(/-/g, ' ').includes(q))
    );
  }, [query, type, useLearnset, learnableSet]);

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Choose a move</Text>
          <Pressable onPress={onClose} hitSlop={10}>
            <Text style={styles.closeText}>Close</Text>
          </Pressable>
        </View>

        <TextInput
          style={styles.search}
          value={query}
          onChangeText={setQuery}
          placeholder="Search moves"
          placeholderTextColor={colors.textSecondary}
          autoCorrect={false}
          autoCapitalize="none"
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.chipScroll}
          contentContainerStyle={styles.chipRow}
        >
          {[null, ...ALL_TYPES].map((t) => {
            const active = type === t;
            return (
              <Pressable
                key={t ?? 'all'}
                style={[
                  styles.chip,
                  t ? { backgroundColor: (typeColors as Record<string, string>)[t] } : null,
                  active ? styles.chipActive : type !== null && styles.chipDim,
                ]}
                onPress={() => setType(active ? null : t)}
              >
                <Text style={styles.chipText}>{t ? formatName(t) : 'All'}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.toggleRow}>
          <Text style={styles.toggleLabel}>Only moves this Pokémon can learn</Text>
          <Switch
            value={onlyLearnable}
            onValueChange={setOnlyLearnable}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={colors.textPrimary}
          />
        </View>

        {isLoading && <Text style={styles.statusText}>Loading learnable moves…</Text>}
        {isError && (
          <Text style={styles.statusText}>
            Couldn't load this Pokémon's moves, so all moves are shown.{' '}
            <Text style={styles.retryText} onPress={() => refetch()}>Try again</Text>
          </Text>
        )}
        <Text style={styles.statusText}>{results.length} moves</Text>

        <FlatList
          data={results}
          keyExtractor={(m) => String(m.id)}
          initialNumToRender={10}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>No moves match.</Text>
            </View>
          }
          renderItem={({ item }) => {
            const taken = takenMoves.includes(item.name);
            return (
              <Pressable
                style={[styles.row, taken && styles.rowDisabled]}
                disabled={taken}
                onPress={() => {
                  setQuery('');
                  onSelect(item.name);
                }}
              >
                <MoveCard slug={item.name} compact />
              </Pressable>
            );
          }}
        />
      </SafeAreaView>
    </Modal>
  );
}