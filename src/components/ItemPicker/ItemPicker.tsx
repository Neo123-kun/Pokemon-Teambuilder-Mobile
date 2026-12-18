import { useMemo, useState } from 'react';
import { FlatList, Modal, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ITEMS, ITEM_CATEGORIES } from '../../data/items';
import { colors } from '../../theme';
import { formatName } from '../../utils/format';
import ItemCard from '../ItemCard/ItemCard';
import { styles } from './ItemPicker_design';

type Props = {
  visible: boolean;
  selected: string | null;
  onSelect: (slug: string | null) => void;
  onClose: () => void;
};

export default function ItemPicker({ visible, selected, onSelect, onClose }: Props) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ITEMS.filter(
      (i) =>
        (!category || i.category === category) &&
        (!q || i.name.replace(/-/g, ' ').includes(q) || i.effect.toLowerCase().includes(q))
    );
  }, [query, category]);

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Choose an item</Text>
          <View style={styles.headerActions}>
            {selected && (
              <Pressable onPress={() => onSelect(null)} hitSlop={10}>
                <Text style={styles.clearText}>Remove</Text>
              </Pressable>
            )}
            <Pressable onPress={onClose} hitSlop={10}>
              <Text style={styles.closeText}>Close</Text>
            </Pressable>
          </View>
        </View>

        <TextInput
          style={styles.search}
          value={query}
          onChangeText={setQuery}
          placeholder="Search by name or effect"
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
          {[null, ...ITEM_CATEGORIES].map((c) => {
            const active = category === c;
            return (
              <Pressable
                key={c ?? 'all'}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => setCategory(c)}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {c ? formatName(c) : 'All'}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <Text style={styles.count}>{results.length} items</Text>

        <FlatList
          data={results}
          keyExtractor={(i) => String(i.id)}
          initialNumToRender={12}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>No items match.</Text>
            </View>
          }
          renderItem={({ item }) => (
            <Pressable
              style={[styles.row, item.name === selected && styles.rowSelected]}
              onPress={() => {
                setQuery('');
                onSelect(item.name);
              }}
            >
              <ItemCard slug={item.name} compact />
            </Pressable>
          )}
        />
      </SafeAreaView>
    </Modal>
  );
}