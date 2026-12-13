import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from "react-native";
import { useAuthStore } from "../store/useAuthStore";
import { api } from "../services/api";
import { COLORS, SPACING, RADIUS, TEXT } from "../theme/theme";

export function MessagesScreen() {
  const { user } = useAuthStore();
  const [conversations, setConversations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/messages/conversations").then(({ data }) => {
      const items = (data.data || data).slice();
      setConversations(items);
      setLoading(false);
    }).catch(() => {
      Alert.alert("Error", "Could not load conversations");
      setLoading(false);
    });
  }, []);

  if (loading) return <ActivityIndicator style={styles.center} size="large" />;

  return (
    <FlatList
      data={conversations}
      keyExtractor={(item) => item.conversationId}
      renderItem={({ item }) => (
        <TouchableOpacity style={styles.row} onPress={() => Alert.alert("Open conversation")}>
          <View style={styles.avatarWrap}>
            <View style={[styles.avatar, { backgroundColor: COLORS.light.primary }]}>
              <Text style={styles.avatarText}>{item.otherUser?.email?.charAt(0) || "U"}</Text>
            </View>
          </View>
          <View style={styles.info}>
            <Text style={styles.name}>Conversation {item.conversationId.slice(0, 6)}</Text>
            <Text style={styles.preview}>{item.lastMessage?.content || "No messages yet"}</Text>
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
  listContent: { padding: SPACING.md },
  row: { flexDirection: "row", alignItems: "center", backgroundColor: COLORS.light.surface, padding: SPACING.md, borderRadius: RADIUS.md, marginBottom: SPACING.sm, borderWidth: 1, borderColor: COLORS.light.border },
  avatarWrap: { marginRight: SPACING.md },
  avatar: { width: 52, height: 52, borderRadius: 26, alignItems: "center", justifyContent: "center" },
  avatarText: { color: "#fff", fontWeight: "bold", fontSize: 20 },
  info: { flex: 1 },
  name: { fontWeight: "600", color: COLORS.light.textPrimary, fontSize: 16 },
  preview: { color: COLORS.light.textSecondary, fontSize: 13 },
});
