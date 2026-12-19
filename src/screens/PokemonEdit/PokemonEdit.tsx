import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AbilitySelector from '../../components/AbilitySelector/AbilitySelector';
import BuildSummary from '../../components/BuildSummary/BuildSummary';
import GenderSwitch from '../../components/GenderSwitch/GenderSwitch';
import ItemCard from '../../components/ItemCard/ItemCard';
import ItemPicker from '../../components/ItemPicker/ItemPicker';
import MoveCard from '../../components/MoveCard/MoveCard';
import MovePicker from '../../components/MovePicker/MovePicker';
import NatureGrid from '../../components/NatureGrid/NatureGrid';
import PokemonArt from '../../components/PokemonArt/PokemonArt';
import StatEditor from '../../components/StatEditor/StatEditor';
import TypeBadge from '../../components/TypeBadge/TypeBadge';
import { gendersForSpecies } from '../../data/genders';
import { FORM_ITEMS, isFormAvailable } from '../../data/itemForms';
import { getPokemon, getTransformations } from '../../data/pokemon';
import { usePokemonDetail } from '../../hooks/usePokemonDetail';
import { useTeamStore } from '../../store/teamStore';
import { colors, typeColors } from '../../theme';
import {
  allStats, effectiveId, MAX_EV, MAX_EV_TOTAL, MAX_IV, type PokemonBuild,
} from '../../utils/build';
import { formatName } from '../../utils/format';
import { ALL_TYPES } from '../../utils/typeChart';
import { styles } from './PokemonEdit_design';

const TERA_TYPES = [...ALL_TYPES, 'stellar'];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

export default function PokemonEdit() {
  const router = useRouter();
  const { teamId, slot } = useLocalSearchParams<{ teamId: string; slot: string }>();
  const index = Number(slot);

  const team = useTeamStore((s) => s.teams.find((t) => t.id === teamId));
  const updateBuild = useTeamStore((s) => s.updateBuild);
  const build = team?.pokemon[index];

  const [itemOpen, setItemOpen] = useState(false);
  const [moveSlot, setMoveSlot] = useState<number | null>(null);

  const update = (patch: Partial<PokemonBuild>) => updateBuild(teamId ?? '', index, patch);

  const genders = build ? gendersForSpecies(getPokemon(build.pokemonId)?.species ?? 0) : [];

  // Always keep a valid gender: the first allowed one (male when both are possible)
  useEffect(() => {
    if (!build) return;
    if (build.gender === null || !genders.includes(build.gender)) {
      update({ gender: genders[0] });
    }
  }, [build?.gender, genders.join()]);

  // Abilities of the form in use (a Mega has its own)
  const { data: detail, isError: detailError } = usePokemonDetail(build ? effectiveId(build) : 0);
  const abilities = detail?.abilities ?? [];

  // Keep the ability valid: default to the first regular one when unset or no longer available
  useEffect(() => {
    if (!build || abilities.length === 0) return;
    if (!build.ability || !abilities.some((a) => a.name === build.ability)) {
      const fallback = abilities.find((a) => !a.hidden) ?? abilities[0];
      update({ ability: fallback.name });
    }
  }, [build?.ability, abilities.map((a) => a.name).join()]);

  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));

  if (!team || !build) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>This Pokémon is no longer on the team.</Text>
          <Pressable onPress={goBack}>
            <Text style={styles.linkText}>Go back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const entry = getPokemon(effectiveId(build));
  const name = entry ? formatName(entry.name) : `#${build.pokemonId}`;
  const forms = getTransformations(getPokemon(build.pokemonId)?.species ?? 0);

  // Changing the item drops a form that the new item no longer allows
  const setItem = (item: string | null) => {
    const patch: Partial<PokemonBuild> = { item };
    if (build.formId !== null) {
      const form = getPokemon(build.formId);
      if (form && !isFormAvailable(form.name, item)) patch.formId = null;
    }
    update(patch);
  };

  const setMove = (i: number, slug: string | null) => {
    const moves = [...build.moves];
    moves[i] = slug;
    update({ moves });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={goBack} hitSlop={10}>
            <Ionicons name="chevron-back" size={22} color={colors.textPrimary} />
          </Pressable>
          <Text style={styles.headerTitle}>Edit Pokémon</Text>
        </View>

        {/* Hero */}
        <View style={styles.hero}>
          <PokemonArt id={effectiveId(build)} variant="artwork" style={styles.heroArt} />
          <Text style={styles.heroName}>{name}</Text>
          <View style={styles.heroBadges}>
            {entry?.types.map((t) => <TypeBadge key={t} type={t} />)}
          </View>
        </View>
        
        <BuildSummary build={build} />

        {/* Gender */}
        <Section title="Gender">
          <GenderSwitch
            value={build.gender ?? genders[0]}
            canSwitch={genders.length > 1}
            onChange={(g) => update({ gender: g })}
          />
          {genders.length === 1 && (
            <Text style={[styles.hint, { marginTop: 8 }]}>
              {genders[0] === 'genderless'
                ? 'This Pokémon is genderless.'
                : `This Pokémon is always ${genders[0]}.`}
            </Text>
          )}
        </Section>

        {/* Item */}
        <Section title="Item">
          {build.item ? (
            <Pressable style={styles.selectedCard} onPress={() => setItemOpen(true)}>
              <ItemCard slug={build.item} />
              <View style={styles.cardActions}>
                <Text style={styles.actionText}>Change</Text>
                <Pressable onPress={() => setItem(null)} hitSlop={8}>
                  <Text style={styles.removeText}>Remove</Text>
                </Pressable>
              </View>
            </Pressable>
          ) : (
            <Pressable style={styles.addRow} onPress={() => setItemOpen(true)}>
              <Ionicons name="add" size={18} color={colors.textSecondary} />
              <Text style={styles.addText}>Choose an item</Text>
            </Pressable>
          )}
        </Section>

        {/* Moves */}
        <Section title="Moves">
          {[0, 1, 2, 3].map((i) => {
            const slug = build.moves[i];
            return slug ? (
              <Pressable key={i} style={styles.selectedCard} onPress={() => setMoveSlot(i)}>
                <MoveCard slug={slug} />
                <View style={styles.cardActions}>
                  <Text style={styles.actionText}>Change</Text>
                  <Pressable onPress={() => setMove(i, null)} hitSlop={8}>
                    <Text style={styles.removeText}>Remove</Text>
                  </Pressable>
                </View>
              </Pressable>
            ) : (
              <Pressable key={i} style={styles.addRow} onPress={() => setMoveSlot(i)}>
                <Ionicons name="add" size={18} color={colors.textSecondary} />
                <Text style={styles.addText}>Move {i + 1}</Text>
              </Pressable>
            );
          })}
        </Section>

        {/* Form */}
        <Section title="Form">
          {forms.length === 0 ? (
            <Text style={styles.hint}>This Pokémon has no alternate forms.</Text>
          ) : (
            <>
              <View style={styles.wrap}>
                <Pressable
                  style={[styles.chip, build.formId === null ? styles.chipActive : styles.chipDim]}
                  onPress={() => update({ formId: null })}
                >
                  <Text style={styles.chipText}>Base</Text>
                </Pressable>
                {forms.map((f) => {
                  const locked = !isFormAvailable(f.name, build.item);
                  const active = build.formId === f.id;
                  return (
                    <Pressable
                      key={f.id}
                      disabled={locked}
                      style={[
                        styles.chip,
                        active ? styles.chipActive : styles.chipDim,
                        locked && styles.chipLocked,
                      ]}
                      onPress={() => update({ formId: active ? null : f.id })}
                    >
                      {locked && (
                        <Ionicons
                          name="lock-closed"
                          size={12}
                          color={colors.textPrimary}
                          style={{ marginRight: 4 }}
                        />
                      )}
                      <Text style={styles.chipText}>{formatName(f.name)}</Text>
                    </Pressable>
                  );
                })}
              </View>
              {forms
                .filter((f) => !isFormAvailable(f.name, build.item))
                .map((f) => (
                  <Text key={f.id} style={styles.hint}>
                    {formatName(f.name)}: hold{' '}
                    {[...(FORM_ITEMS.get(f.name) ?? [])].map(formatName).join(' or ')}
                  </Text>
                ))}
            </>
          )}
        </Section>

        {/* Ability */}
                {/* Ability */}
        <Section title="Ability">
          {abilities.length === 0 ? (
            <Text style={styles.hint}>
              {detailError ? 'Abilities need a connection.' : 'Loading abilities…'}
            </Text>
          ) : (
            <AbilitySelector
              abilities={abilities}
              value={build.ability}
              onChange={(a) => update({ ability: a })}
            />
          )}
        </Section>

        {/* Tera Type */}
        <Section title="Tera Type">
          <View style={styles.wrap}>
            {TERA_TYPES.map((t) => {
              const active = build.teraType === t;
              return (
                <Pressable
                  key={t}
                  style={[
                    styles.chip,
                    { backgroundColor: (typeColors as Record<string, string>)[t] ?? colors.border },
                    active ? styles.chipActive : styles.chipDim,
                  ]}
                  onPress={() => update({ teraType: t })}
                >
                  <Text style={styles.chipText}>{formatName(t)}</Text>
                </Pressable>
              );
            })}
          </View>
        </Section>

        <Section title="Nature">
          <NatureGrid value={build.nature} onChange={(n) => update({ nature: n })} />
        </Section>

        <Section title="IVs (0 to 31)">
          <StatEditor
            values={build.ivs}
            max={MAX_IV}
            onChange={(stat, v) => update({ ivs: { ...build.ivs, [stat]: v } })}
            actions={[
              { label: 'All 31', onPress: () => update({ ivs: allStats(MAX_IV) }) },
              { label: 'All 0', onPress: () => update({ ivs: allStats(0) }) },
            ]}
          />
        </Section>

        <Section title="EVs (252 each, 510 total)">
          <StatEditor
            values={build.evs}
            max={MAX_EV}
            totalMax={MAX_EV_TOTAL}
            onChange={(stat, v) => update({ evs: { ...build.evs, [stat]: v } })}
            actions={[{ label: 'Reset', onPress: () => update({ evs: allStats(0) }) }]}
          />
        </Section>
      </ScrollView>

      <ItemPicker
        visible={itemOpen}
        selected={build.item}
        onClose={() => setItemOpen(false)}
        onSelect={(slug) => {
          setItem(slug);
          setItemOpen(false);
        }}
      />

      <MovePicker
        visible={moveSlot !== null}
        pokemonId={build.pokemonId}
        takenMoves={build.moves.filter((_, i) => i !== moveSlot)}
        onClose={() => setMoveSlot(null)}
        onSelect={(slug) => {
          if (moveSlot !== null) setMove(moveSlot, slug);
          setMoveSlot(null);
        }}
      />
    </SafeAreaView>
  );
}