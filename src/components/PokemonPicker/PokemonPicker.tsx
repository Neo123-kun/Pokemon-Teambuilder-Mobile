import { Ionicons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import { FlatList, Modal, Pressable, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { POKEMON, type PokemonEntry } from '../../data/pokemon';
import { colors } from '../../theme';
import { formatName } from '../../utils/format';
import { applyFilters, countActive, EMPTY_FILTERS, type Filters } from '../../utils/pokemonFilters';
import PokemonArt from '../PokemonArt/PokemonArt';
import PokemonFilterPanel from '../PokemonFilterPanel/PokemonFilterPanel';
import TypeBadge from '../TypeBadge/TypeBadge';
import { styles } from './PokemonPicker_design';

type Props = {
  visible: boolean;
  takenIds: number[];
  onSelect: (id: number) => void;
  onClose: () => void;
};

export default function PokemonPicker({ visible, takenIds, onSelect, onClose }: Props) {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [showFilters, setShowFilters] = useState(false);
  const [isGrid, setIsGrid] = useState(false);

  const results = useMemo(() => applyFilters(POKEMON, query, filters), [query, filters]);
  const active = countActive(filters);

  const handleSelect = (id: number) => {
    setQuery('');
    onSelect(id);
  };

  const renderRow = (item: PokemonEntry) => {
    const taken = takenIds.includes(item.id);
    return (
      <Pressable
        style={[styles.row, taken && styles.rowDisabled]}
        disabled={taken}
        onPress={() => handleSelect(item.id)}
      >
        <PokemonArt id={item.id} style={styles.sprite} />
        <View style={styles.info}>
          <Text style={styles.name}>{formatName(item.name)}</Text>
          <Text style={styles.number}>#{item.species}</Text>
        </View>
        <View style={styles.badges}>
          {item.types.map((t) => <TypeBadge key={t} type={t} />)}
        </View>
      </Pressable>
    );
  };

  const renderCard = (item: PokemonEntry) => {
    const taken = takenIds.includes(item.id);
    return (
      <Pressable
        style={[styles.card, taken && styles.rowDisabled]}
        disabled={taken}
        onPress={() => handleSelect(item.id)}
      >
        <PokemonArt id={item.id} variant="artwork" style={styles.cardArt} />
        <Text style={styles.cardName} numberOfLines={1}>{formatName(item.name)}</Text>
        <Text style={styles.cardNumber}>#{item.species}</Text>
        <View style={styles.cardBadges}>
          {item.types.map((t) => <TypeBadge key={t} type={t} />)}
        </View>
      </Pressable>
    );
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>{showFilters ? 'Filters' : 'Choose a Pokémon'}</Text>
          <Pressable onPress={onClose} hitSlop={10}>
            <Text style={styles.closeText}>Close</Text>
          </Pressable>
        </View>

        {showFilters ? (
          <PokemonFilterPanel
            filters={filters}
            onChange={setFilters}
            onDone={() => setShowFilters(false)}
            resultCount={results.length}
          />
        ) : (
          <>
            <View style={styles.searchRow}>
              <TextInput
                style={styles.searchBox}
                value={query}
                onChangeText={setQuery}
                placeholder="Search by name or number"
                placeholderTextColor={colors.textSecondary}
                autoCorrect={false}
                autoCapitalize="none"
              />
              <Pressable
                style={styles.filterButton}
                onPress={() => setIsGrid((g) => !g)}
                accessibilityLabel={isGrid ? 'Switch to list view' : 'Switch to large art view'}
              >
                <Ionicons
                  name={isGrid ? 'list-outline' : 'grid-outline'}
                  size={22}
                  color={colors.textPrimary}
                />
              </Pressable>
              <Pressable
                style={[styles.filterButton, active > 0 && styles.filterButtonActive]}
                onPress={() => setShowFilters(true)}
              >
                <Ionicons name="options-outline" size={22} color={colors.textPrimary} />
                {active > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{active}</Text>
                  </View>
                )}
              </Pressable>
            </View>

            <Text style={styles.countText}>{results.length} Pokémon</Text>

            <FlatList
              // FlatList needs a new key when numColumns changes
              key={isGrid ? 'grid' : 'list'}
              data={results}
              keyExtractor={(p) => String(p.id)}
              numColumns={isGrid ? 2 : 1}
              columnWrapperStyle={isGrid ? styles.gridRow : undefined}
              contentContainerStyle={isGrid ? styles.gridContent : undefined}
              initialNumToRender={isGrid ? 6 : 15}
              windowSize={7}
              keyboardShouldPersistTaps="handled"
              ListEmptyComponent={
                <View style={styles.emptyBox}>
                  <Text style={styles.emptyText}>No Pokémon match these filters.</Text>
                </View>
              }
              renderItem={({ item }) => (isGrid ? renderCard(item) : renderRow(item))}
            />
          </>
        )}
      </SafeAreaView>
    </Modal>
  );
}