import React, { useState, useEffect, useRef } from "react";
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Alert } from "react-native";
import { useAuthStore } from "../store/useAuthStore";
import { api } from "../services/api";
import { COLORS, SPACING, RADIUS, TEXT } from "../theme/theme";

type Params = { conversationId: string; otherUserId: string };

export function ConversationScreen({ route }: { route: any }) {
  const { conversationId, otherUserId } = route.params;
  const { user } = useAuthStore();
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const { data } = await api.get("/messages/conversation", { params: { conversationId, limit: 50 } });
      const items = (data.data || data.items || data).slice().reverse();
      setMessages(items);
    } catch {
      Alert.alert("Error", "Could not load messages");
    } finally {
      setLoading(false);
    }
  }

  async function send() {
    if (!input.trim()) return;
    const msg = { conversationId, receiverId: otherUserId, type: "text" as const, content: input };
    try {
      await api.post("/messages", msg);
      setInput("");
      setMessages([...messages, { ...msg, senderId: user?.id, status: "sent", createdAt: new Date().toISOString() }]);
      flatListRef.current?.scrollToEnd({ animated: true });
    } catch {
      Alert.alert("Error", "Could not send message");
    }
  }

  if (loading) return null;

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={messages}
        inverted
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={[styles.bubbleWrap, item.senderId === user?.id ? styles.own : styles.theirs]}>
            <View style={[styles.bubble, item.senderId === user?.id ? styles.ownBubble : styles.theirsBubble]}>
              <Text style={[styles.text, item.senderId === user?.id ? styles.ownText : styles.theirsText]}>{item.content}</Text>
            </View>
            <Text style={styles.status}>{item.status}</Text>
          </View>
        )}
        keyExtractor={(item) => item.id}
      />
      <View style={styles.inputWrap}>
        <TextInput style={styles.input} value={input} onChangeText={setInput} placeholder="Type a message…" />
        <TouchableOpacity style={styles.sendBtn} onPress={send}>
          <Text style={styles.sendText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.light.background },
  listContent: { padding: SPACING.md },
  bubbleWrap: { marginVertical: 4, alignSelf: "flex-end" },
  own: { alignSelf: "flex-end" },
  theirs: { alignSelf: "flex-start" },
  bubble: { maxWidth: "75%", padding: SPACING.sm, borderRadius: RADIUS.md },
  ownBubble: { backgroundColor: COLORS.light.primary },
  theirsBubble: { backgroundColor: COLORS.light.surface, borderWidth: 1, borderColor: COLORS.light.border },
  text: { color: "#fff", fontSize: 15 },
  ownText: { color: "#fff" },
  theirsText: { color: COLORS.light.textPrimary },
  status: { fontSize: 10, color: COLORS.light.textSecondary, alignSelf: "flex-end", marginTop: 2 },
  inputWrap: { flexDirection: "row", padding: SPACING.sm, borderTopWidth: 1, borderColor: COLORS.light.border, backgroundColor: COLORS.light.surface },
  input: { flex: 1, backgroundColor: COLORS.light.background, borderWidth: 1, borderColor: COLORS.light.border, borderRadius: RADIUS.full, paddingHorizontal: SPACING.md, paddingVertical: 10, color: COLORS.light.textPrimary, marginRight: SPACING.sm },
  sendBtn: { paddingHorizontal: SPACING.md, paddingVertical: 10 },
  sendText: { color: COLORS.light.primary, fontWeight: "600" },
});
