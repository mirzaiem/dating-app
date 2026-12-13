import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert, Switch } from "react-native";
import { useAuthStore } from "../store/useAuthStore";
import { useThemeStore } from "../store/useThemeStore";
import { clearTokens } from "../services/api";
import { COLORS, SPACING, RADIUS, TEXT } from "../theme/theme";

export function SettingsScreen() {
  const { user, logout } = useAuthStore();
  const { mode, toggle } = useThemeStore();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Account</Text>
        {user && (
          <>
            <View style={styles.row}>
              <Text style={styles.label}>Email</Text>
              <Text style={styles.value}>{user.email}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Profile verified</Text>
              <Switch value={!!user.isProfileVerified} onValueChange={() => {}} disabled />
            </View>
          </>
        )}
        <TouchableOpacity style={styles.row} onPress={() => Alert.alert("Coming soon", "Edit profile opens the profile screen")}>
          <Text style={styles.label}>Edit profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.row} onPress={() => Alert.alert("Coming soon", "Change password")}>
          <Text style={styles.label}>Change password</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.card, { marginTop: SPACING.md }]}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Dark mode</Text>
          <Switch value={mode === "dark"} onValueChange={toggle} />
        </View>
        <TouchableOpacity style={styles.row} onPress={() => Alert.alert("Coming soon", "Distance & age filters")}>
          <Text style={styles.label}>Discovery filters</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.card, { marginTop: SPACING.md }]}>
        <Text style={styles.sectionTitle}>Safety &amp; support</Text>
        <TouchableOpacity style={styles.row} onPress={() => Alert.alert("Coming soon", "Block & report")}>
          <Text style={styles.label}>Block &amp; report</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.row} onPress={() => Alert.alert("Coming soon", "Help center")}>
          <Text style={styles.label}>Help center</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.row} onPress={handleLogout}>
          <Text style={styles.labelDanger}>Sign out</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  function handleLogout() {
    clearTokens();
    logout();
    Alert.alert("Signed out", "You have been signed out");
  }
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.light.background, padding: SPACING.md },
  card: { backgroundColor: COLORS.light.surface, borderRadius: RADIUS.lg, padding: SPACING.md, borderWidth: 1, borderColor: COLORS.light.border },
  sectionTitle: { ...TEXT.caption, color: COLORS.light.textSecondary, marginBottom: SPACING.sm },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: SPACING.sm, borderBottomWidth: 1, borderBottomColor: COLORS.light.border },
  label: { color: COLORS.light.textPrimary, fontSize: 15 },
  value: { color: COLORS.light.textSecondary },
  labelDanger: { color: COLORS.light.error, fontWeight: "600" },
});
