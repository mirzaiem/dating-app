import React, { useState, useCallback } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useAuthStore } from "../store/useAuthStore";
import { api } from "../services/api";
import { COLORS, SPACING, RADIUS, TEXT } from "../theme/theme";
import { SwipeCard } from "../components/SwipeCard";

export function DiscoveryScreen() {
  const [profiles, setProfiles] = useState<any[]>([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const { user } = useAuthStore();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/profiles/discover", { params: { limit: 20 } });
      const items = (data.data || data.items || data).slice();
      setProfiles(items);
      setIndex(0);
    } catch {
      Alert.alert("Error", "Could not load profiles");
    } finally {
      setLoading(false);
    }
  }, []);

  const onSwipe = useCallback(async (action: "like" | "dislike") => {
    const current = profiles[index];
    if (!current) return;
    try {
      await api.post("/matches/like", { targetUserId: current.userId, action });
    } catch {
      Alert.alert("Error", "Could not record swipe");
    }
    setIndex((i) => i + 1);
  }, [profiles, index]);

  if (loading) return <View style={styles.center}><Text style={styles.muted}>Loading nearby people…</Text></View>;
  if (profiles.length === 0) return <View style={styles.center}><TouchableOpacity style={styles.refresh} onPress={load}><Text style={styles.refreshText}>Load profiles</Text></TouchableOpacity></View>;

  const current = profiles[index];
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Discovery</Text>
        <TouchableOpacity style={styles.filterBtn} onPress={load}>
          <Text style={styles.filterText}>Refresh</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.cardContainer}>
        {profiles.slice(index, index + 1).map((p) => (
          <SwipeCard key={p.id} profile={{ ...p, age: p.age ?? 28 }} onSwipe={onSwipe} />
        ))}
      </View>
      <View style={styles.actions}>
        <TouchableOpacity style={[styles.actionBtn, styles.dislike]} onPress={() => onSwipe("dislike")}>
          <Text style={styles.actionText}>✕</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, styles.like]} onPress={() => onSwipe("like")}>
          <Text style={styles.actionText}>♡</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.count}>{index + 1} of {profiles.length}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.light.background },
  header: { flexDirection: "row", justifyContent: "space-between", padding: SPACING.md, marginTop: SPACING.sm },
  title: { ...TEXT.h2, color: COLORS.light.textPrimary },
  filterBtn: { paddingHorizontal: SPACING.sm, paddingVertical: 6, borderWidth: 1, borderColor: COLORS.light.border, borderRadius: RADIUS.md },
  filterText: { color: COLORS.light.primary, fontSize: 14, fontWeight: "600" },
  cardContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  actions: { flexDirection: "row", justifyContent: "center", gap: SPACING.md, marginVertical: SPACING.md },
  actionBtn: { width: 64, height: 64, borderRadius: 32, alignItems: "center", justifyContent: "center", elevation: 4, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4 },
  dislike: { backgroundColor: "#f44336" },
  like: { backgroundColor: "#4caf50" },
  actionText: { color: "#fff", fontSize: 26 },
  count: { color: COLORS.light.textSecondary, textAlign: "center" },
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: SPACING.md },
  muted: { color: COLORS.light.textSecondary },
  refresh: { paddingVertical: 10, paddingHorizontal: 18, borderWidth: 1, borderColor: COLORS.light.border, borderRadius: RADIUS.md },
  refreshText: { color: COLORS.light.primary, fontWeight: "600" },
});
