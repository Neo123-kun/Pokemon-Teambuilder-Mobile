import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, FlatList, Modal, Pressable, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import TeamCard from '../../components/TeamCard/TeamCard';
import { useSettingsStore } from '../../store/settingsStore';
import { useTeamStore } from '../../store/teamStore';
import { colors } from '../../theme';
import { styles } from './Home_design';

export default function Home() {
  const router = useRouter();
  const { teams, createTeam, deleteTeam } = useTeamStore();
  const { trainerName, setTrainerName } = useSettingsStore();

  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(trainerName);

  const openTeam = (id: string) =>
    router.push({ pathname: '/team', params: { id } });

  const handleCreate = () => openTeam(createTeam());

  const confirmDelete = (id: string, name: string) =>
    Alert.alert('Delete team', `Delete "${name}"? This can't be undone.`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteTeam(id) },
    ]);

  const openNameEditor = () => {
    setDraftName(trainerName);
    setEditingName(true);
  };

  const saveName = () => {
    setTrainerName(draftName);
    setEditingName(false);
  };

  const Header = (
    <View>
      <Text style={styles.welcomeSmall}>Welcome back,</Text>
      <Text style={styles.welcomeName}>{trainerName}</Text>

      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle}>Your Teams</Text>
        <Pressable style={styles.createButton} onPress={handleCreate}>
          <Ionicons name="add" size={18} color={colors.textPrimary} />
          <Text style={styles.createText}>New</Text>
        </Pressable>
      </View>
    </View>
  );

  const Empty = (
    <View style={styles.emptyBox}>
      <Ionicons name="people-outline" size={32} color={colors.textSecondary} />
      <Text style={styles.emptyText}>No teams yet. Tap "New" to build your first one.</Text>
    </View>
  );

  const Settings = (
    <View style={styles.settingsSection}>
      <Text style={[styles.sectionTitle, { marginBottom: 8 }]}>Settings</Text>
      <Pressable style={styles.settingsRow} onPress={openNameEditor}>
        <Text style={styles.settingsLabel}>Trainer name</Text>
        <Text style={styles.settingsValue}>{trainerName}</Text>
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={teams}
        keyExtractor={(t) => t.id}
        contentContainerStyle={styles.content}
        ListHeaderComponent={Header}
        ListEmptyComponent={Empty}
        ListFooterComponent={Settings}
        renderItem={({ item }) => (
          <TeamCard
            team={item}
            onPress={() => openTeam(item.id)}
            onDelete={() => confirmDelete(item.id, item.name)}
          />
        )}
      />

      <Modal visible={editingName} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Trainer name</Text>
            <TextInput
              style={styles.input}
              value={draftName}
              onChangeText={setDraftName}
              placeholder="Enter your name"
              placeholderTextColor={colors.textSecondary}
              maxLength={20}
              autoFocus
            />
            <View style={styles.modalButtons}>
              <Pressable style={styles.modalButton} onPress={() => setEditingName(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>
              <Pressable style={styles.modalButton} onPress={saveName}>
                <Text style={styles.saveText}>Save</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}