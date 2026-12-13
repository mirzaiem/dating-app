import React, { useState, useEffect } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image, Alert, ActivityIndicator, TextInput, ScrollView } from "react-native";
import { useAuthStore } from "../store/useAuthStore";
import { api } from "../services/api";
import { COLORS, SPACING, RADIUS, TEXT } from "../theme/theme";
import { Profile } from "../types";

export function ProfileScreen() {
  const { user } = useAuthStore();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [bio, setBio] = useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    try {
      const { data } = await api.get("/profiles/me");
      setProfile(data.data || data);
      setBio((data.data || data).bio || "");
    } catch {
      Alert.alert("Error", "Could not load profile");
    } finally {
      setLoading(false);
    }
  }

  async function saveBio() {
    try {
      await api.patch("/profiles/me", { bio });
      setEditing(false);
      Alert.alert("Saved", "Profile updated");
    } catch {
      Alert.alert("Error", "Could not save changes");
    }
  }

  if (loading) return <ActivityIndicator style={styles.center} size="large" />;
  if (!profile) return null;

  const age = new Date().getFullYear() - new Date(profile.dateOfBirth).getFullYear();
  const primary = profile.photos.find((p) => p.isPrimary) || profile.photos[0];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
      <View style={styles.headerRow}>
        {primary ? (
          <Image source={{ uri: primary.url }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, { backgroundColor: COLORS.light.primary }]}>
            <Text style={styles.avatarText}>{profile.displayName.charAt(0)}</Text>
          </View>
        )}
        <View style={styles.info}>
          <Text style={styles.name}>{profile.displayName}, {age}</Text>
          <Text style={styles.sub}>{profile.locationCity || "Unknown location"}</Text>
        </View>
        <TouchableOpacity style={styles.editBtn} onPress={() => setEditing(true)}>
          <Text style={styles.editText}>Edit</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        {editing ? (
          <TextInput style={styles.bioInput} value={bio} onChangeText={setBio} multiline numberOfLines={3} />
        ) : (
          <Text style={styles.bioText}>{profile.bio || "No bio yet"}</Text>
        )}
        {editing && (
          <TouchableOpacity style={styles.saveBtn} onPress={saveBio}>
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Interests</Text>
        <View style={styles.chips}>
          {profile.interests.map((i) => (
            <View key={i} style={styles.chip}>
              <Text style={styles.chipText}>{i}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Photos</Text>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={profile.photos}
          renderItem={({ item }) => (
            <View style={styles.photoWrap}>
              <Image source={{ uri: item.url }} style={styles.photo} />
              {item.isPrimary && <View style={styles.primaryBadge}><Text style={styles.primaryText}>Primary</Text></View>}
            </View>
          )}
          keyExtractor={(item) => item.id}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Goals &amp; lifestyle</Text>
        <Text style={styles.muted}>{profile.relationshipGoals.join(", ") || "—"}</Text>
        <Text style={styles.muted}>{profile.lifestyle.join(", ") || "—"}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.light.background },
  scrollContent: { padding: SPACING.md },
  headerRow: { flexDirection: "row", alignItems: "center", marginBottom: SPACING.md },
  avatar: { width: 96, height: 96, borderRadius: RADIUS.full, marginRight: SPACING.md },
  avatarText: { color: "#fff", fontWeight: "bold", fontSize: 32 },
  info: { flex: 1 },
  name: { ...TEXT.h2, color: COLORS.light.textPrimary },
  sub: { color: COLORS.light.textSecondary },
  editBtn: { marginLeft: SPACING.sm },
  editText: { color: COLORS.light.primary, fontWeight: "600" },
  section: { marginBottom: SPACING.lg },
  sectionTitle: { ...TEXT.caption, color: COLORS.light.textSecondary, marginBottom: SPACING.sm },
  bioInput: { backgroundColor: COLORS.light.surface, borderWidth: 1, borderColor: COLORS.light.border, borderRadius: RADIUS.md, padding: SPACING.md, color: COLORS.light.textPrimary, minHeight: 80 },
  bioText: { color: COLORS.light.textPrimary },
  saveBtn: { backgroundColor: COLORS.light.primary, paddingHorizontal: SPACING.md, paddingVertical: 6, borderRadius: RADIUS.sm, marginTop: SPACING.sm, alignSelf: "flex-start" },
  saveText: { color: "#fff", fontWeight: "600" },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: SPACING.sm },
  chip: { backgroundColor: COLORS.light.surface, borderWidth: 1, borderColor: COLORS.light.border, borderRadius: RADIUS.full, paddingHorizontal: SPACING.sm, paddingVertical: 6 },
  chipText: { color: COLORS.light.textPrimary, fontSize: 13 },
  photoWrap: { width: 110, height: 110, borderRadius: RADIUS.lg, overflow: "hidden", marginRight: SPACING.sm, backgroundColor: COLORS.light.surface },
  photo: { width: "100%", height: "100%" },
  primaryBadge: { position: "absolute", bottom: 4, left: 4, backgroundColor: COLORS.light.primary, paddingHorizontal: 6, paddingVertical: 2, borderRadius: RADIUS.sm },
  primaryText: { color: "#fff", fontSize: 10, fontWeight: "600" },
  muted: { color: COLORS.light.textSecondary, fontSize: 14 },
  center: { flex: 1 },
});
