import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CoverageMatrix from '../../components/CoverageMatrix/CoverageMatrix';
import PokemonPicker from '../../components/PokemonPicker/PokemonPicker';
import TeamMemberCard from '../../components/TeamMemberCard/TeamMemberCard';
import { getPokemon } from '../../data/pokemon';
import { spriteUrl } from '../../services/pokeapi';
import { useTeamStore } from '../../store/teamStore';
import { colors } from '../../theme';
import { effectiveId } from '../../utils/build';
import type { Member } from '../../utils/coverage';
import { formatName } from '../../utils/format';
import { styles } from './Team_design';


export default function Team() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const team = useTeamStore((s) => s.teams.find((t) => t.id === id));
  const { renameTeam, addPokemon, removePokemon } = useTeamStore();

  const [pickerOpen, setPickerOpen] = useState(false);
  const [level, setLevel] = useState(50);

  const goHome = () => (router.canGoBack() ? router.back() : router.replace('/'));

  if (!team) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>This team no longer exists.</Text>
          <Pressable onPress={() => router.replace('/')}>
            <Text style={styles.linkText}>Back to Home</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const nameOf = (pid: number) => {
    const entry = getPokemon(pid);
    return entry ? formatName(entry.name) : `#${pid}`;
  };

  // Each slot holds a full build, or undefined when empty
  const slots = Array.from({ length: 6 }, (_, i) => team.pokemon[i]);

  const members: Member[] = slots.flatMap((build) => {
    if (!build) return [];
    const pid = effectiveId(build);
    const types = getPokemon(pid)?.types;
    return types && types.length > 0 ? [{ pokemonId: pid, types }] : [];
  });

  const openEditor = (index: number) =>
    router.push({ pathname: '/edit', params: { teamId: team.id, slot: String(index) } });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={goHome} hitSlop={10}>
            <Ionicons name="chevron-back" size={22} color={colors.textPrimary} />
          </Pressable>
          <TextInput
            style={styles.nameInput}
            defaultValue={team.name}
            onEndEditing={(e) => renameTeam(team.id, e.nativeEvent.text)}
            maxLength={24}
            selectTextOnFocus
          />
        </View>

        {/* 6 slots */}
        <View style={styles.grid}>
          {slots.map((build, index) =>
            build ? (
              <Pressable key={index} style={styles.slot} onPress={() => openEditor(index)}>
                <Image
                  source={{ uri: spriteUrl(effectiveId(build)) }}
                  style={styles.slotSprite}
                />
                <Text style={styles.slotName} numberOfLines={1}>
                  {nameOf(effectiveId(build))}
                </Text>
                <Pressable
                  style={styles.removeBadge}
                  onPress={() => removePokemon(team.id, index)}
                  hitSlop={8}
                >
                  <Ionicons name="close" size={14} color={colors.textPrimary} />
                </Pressable>
              </Pressable>
            ) : (
              <Pressable
                key={index}
                style={[styles.slot, styles.slotEmpty]}
                onPress={() => setPickerOpen(true)}
              >
                <Ionicons name="add" size={28} color={colors.textSecondary} />
              </Pressable>
            )
          )}
        </View>
        <Text style={styles.hint}>Hint: Tap a slot to add a Pokémon, or tap a Pokémon to edit it.</Text>

        {/* Coverage */}
        <Text style={styles.sectionTitle}>Coverage</Text>
        <CoverageMatrix members={members} />

        {/* Builds */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionHeaderTitle}>Summary</Text>
        </View>
        {team.pokemon.length === 0 ? (
          <Text style={styles.emptyText}>Add a Pokémon to see its build.</Text>
        ) : (
          team.pokemon.map((build, i) => (
            <TeamMemberCard
              key={`${build.pokemonId}-${i}`}
              build={build}
              onPress={() => openEditor(i)}
            />
          ))
        )}
        
      </ScrollView>

      <PokemonPicker
        visible={pickerOpen}
        takenIds={team.pokemon.map((b) => b.pokemonId)}
        onClose={() => setPickerOpen(false)}
        onSelect={(pid) => {
          addPokemon(team.id, pid);
          setPickerOpen(false);
        }}
      />
    </SafeAreaView>
  );
}