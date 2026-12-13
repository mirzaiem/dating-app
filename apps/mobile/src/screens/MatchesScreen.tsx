import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from "react-native";
import { useAuthStore } from "../store/useAuthStore";
import { api } from "../services/api";
import { COLORS, SPACING, RADIUS, TEXT } from "../theme/theme";

export function MatchesScreen() {
  const [matches, setMatches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/matches").then(({ data }) => {
      const items = (data.data || data).slice();
      setMatches(items);
      setLoading(false);
    }).catch(() => {
      Alert.alert("Error", "Could not load matches");
      setLoading(false);
    });
  }, []);

  if (loading) return <ActivityIndicator style={styles.center} size="large" />;
  if (matches.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyTitle}>No matches yet</Text>
        <Text style={styles.emptySub}>Swipe right in Discovery to start matching.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={matches}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TouchableOpacity style={styles.row} onPress={() => Alert.alert("Open chat with " + item.user?.displayName)}>
          <View style={styles.avatarWrap}>
            <View style={[styles.avatar, { backgroundColor: COLORS.light.primary }]}>
              <Text style={styles.avatarText}>{item.user?.displayName?.charAt(0) || "?"}</Text>
            </View>
          </View>
          <View style={styles.info}>
            <Text style={styles.name}>{item.user?.displayName || "User"}</Text>
            <Text style={styles.time}>Matched {new Date(item.matchedAt || item.createdAt).toLocaleDateString()}</Text>
          </View>
        </TouchableOpacity>
      )}
      contentContainerStyle={styles.listContent}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.light.background },
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: SPACING.md },
  empty: { flex: 1, alignItems: "center", justifyContent: "center", padding: SPACING.md },
  emptyTitle: { ...TEXT.h2, color: COLORS.light.textPrimary, marginBottom: SPACING.sm },
  emptySub: { color: COLORS.light.textSecondary, textAlign: "center" },
  listContent: { padding: SPACING.md },
  row: { flexDirection: "row", alignItems: "center", backgroundColor: COLORS.light.surface, padding: SPACING.md, borderRadius: RADIUS.md, marginBottom: SPACING.sm, borderWidth: 1, borderColor: COLORS.light.border },
  avatarWrap: { marginRight: SPACING.md },
  avatar: { width: 52, height: 52, borderRadius: 26, alignItems: "center", justifyContent: "center" },
  avatarText: { color: "#fff", fontWeight: "bold", fontSize: 20 },
  info: { flex: 1 },
  name: { fontWeight: "600", color: COLORS.light.textPrimary, fontSize: 16 },
  time: { color: COLORS.light.textSecondary, fontSize: 13 },
});
