import { Pressable, ScrollView, Text, View } from 'react-native';
import { FILTER_SECTIONS, type FilterKey } from '../../data/filterOptions';
import { EMPTY_FILTERS, type Filters } from '../../utils/pokemonFilters';
import { styles } from './PokemonFilterPanel_design';

type Props = {
  filters: Filters;
  onChange: (f: Filters) => void;
  onDone: () => void;
  resultCount: number;
};

export default function PokemonFilterPanel({ filters, onChange, onDone, resultCount }: Props) {
  const toggle = (key: FilterKey, value: string) => {
    const current = filters[key];
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    onChange({ ...filters, [key]: next });
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {FILTER_SECTIONS.map((section) => (
          <View key={section.key}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.wrap}>
              {section.options.map((opt) => {
                const active = filters[section.key].includes(opt.value);
                return (
                  <Pressable
                    key={opt.value}
                    style={[styles.chip, active && styles.chipActive]}
                    onPress={() => toggle(section.key, opt.value)}
                  >
                    <Text style={[styles.chipText, active && styles.chipTextActive]}>
                      {opt.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <Pressable onPress={() => onChange(EMPTY_FILTERS)} hitSlop={10}>
          <Text style={styles.resetText}>Reset</Text>
        </Pressable>
        <Pressable style={styles.doneButton} onPress={onDone}>
          <Text style={styles.doneText}>Show {resultCount} results</Text>
        </Pressable>
      </View>
    </View>
  );
}