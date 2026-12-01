import { Image } from 'expo-image';
import { useMemo, useState } from 'react';
import {
    ActivityIndicator, FlatList, Modal, Pressable, Text, TextInput, View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePokemonList } from '../../hooks/usePokemonList';
import { spriteUrl } from '../../services/pokeapi';
import { colors } from '../../theme';
import { capitalize } from '../../utils/format';
import { styles } from './PokemonPicker_design';

type Props = {
  visible: boolean;
  takenIds: number[]; // already on the team
  onSelect: (id: number) => void;
  onClose: () => void;
};

export default function PokemonPicker({ visible, takenIds, onSelect, onClose }: Props) {
  const { data, isLoading, isError, refetch } = usePokemonList();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!data) return [];
    if (!q) return data;
    return data.filter((p) => p.name.includes(q) || String(p.id) === q);
  }, [data, query]);

  const handleSelect = (id: number) => {
    setQuery('');
    onSelect(id);
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Choose a Pokémon</Text>
          <Pressable onPress={onClose} hitSlop={10}>
            <Text style={styles.closeText}>Close</Text>
          </Pressable>
        </View>

        <TextInput
          style={styles.searchBox}
          value={query}
          onChangeText={setQuery}
          placeholder="Search by name or number"
          placeholderTextColor={colors.textSecondary}
          autoCorrect={false}
          autoCapitalize="none"
        />

        {isLoading && (
          <View style={styles.stateBox}>
            <ActivityIndicator color={colors.primary} />
            <Text style={styles.stateText}>Loading Pokémon…</Text>
          </View>
        )}

        {isError && (
          <View style={styles.stateBox}>
            <Text style={styles.stateText}>Couldn't load the Pokémon list.</Text>
            <Pressable onPress={() => refetch()}>
              <Text style={styles.retryText}>Try again</Text>
            </Pressable>
          </View>
        )}

        <FlatList
          data={filtered}
          keyExtractor={(p) => String(p.id)}
          initialNumToRender={15}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => {
            const taken = takenIds.includes(item.id);
            return (
              <Pressable
                style={[styles.row, taken && styles.rowDisabled]}
                disabled={taken}
                onPress={() => handleSelect(item.id)}
              >
                <Image source={{ uri: spriteUrl(item.id) }} style={styles.sprite} />
                <View>
                  <Text style={styles.name}>{capitalize(item.name)}</Text>
                  <Text style={styles.number}>#{item.id}</Text>
                </View>
              </Pressable>
            );
          }}
        />
      </SafeAreaView>
    </Modal>
  );
}