import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, StyleSheet, Alert } from "react-native";
import { useAuthStore } from "../store/useAuthStore";
import { api, setTokens, clearTokens } from "../services/api";
import { COLORS, SPACING, RADIUS, TEXT } from "../theme/theme";

type Mode = "login" | "register";

export function AuthScreen() {
  const [mode, setMode] = useState<Mode>("login");
  const [loading, setLoading] = useState(false);
  const { setUser, setAuthenticated } = useAuthStore();

  const fields: Record<string, string> = {};

  const handleSubmit = async (e?: any) => {
    if (e) e.preventDefault();
    setLoading(true);
    try {
      if (mode === "login") {
        const { data } = await api.post("/auth/login", { email: fields.email, password: fields.password });
        onAuthSuccess(data);
      } else {
        const { data } = await api.post("/auth/register", {
          email: fields.email,
          password: fields.password,
          firstName: fields.firstName,
          lastName: fields.lastName,
          dateOfBirth: fields.dateOfBirth,
          gender: fields.gender,
          sexualOrientation: fields.sexualOrientation,
          phone: fields.phone,
        });
        onAuthSuccess(data);
      }
    } catch (err: any) {
      const msg = err.response?.data?.error?.message || "Authentication failed";
      Alert.alert("Error", msg);
    } finally {
      setLoading(false);
    }
  };

  const onAuthSuccess = (data: { user: any; accessToken: string; refreshToken: string }) => {
    setTokens(data.accessToken, data.refreshToken);
    setUser(data.user);
    setAuthenticated(true);
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.brand}>DateAI</Text>
          <Text style={styles.subtitle}>Meet someone amazing.</Text>
        </View>

        <View style={styles.card}>
          {mode === "register" && (
            <>
              <Text style={styles.label}>First name</Text>
              <TextInput style={styles.input} autoCapitalize="words" onChangeText={t => (fields.firstName = t)} placeholder="First name" />
              <Text style={styles.label}>Last name</Text>
              <TextInput style={styles.input} autoCapitalize="words" onChangeText={t => (fields.lastName = t)} placeholder="Last name" />
              <Text style={styles.label}>Date of birth</Text>
              <TextInput style={styles.input} onChangeText={t => (fields.dateOfBirth = t)} placeholder="YYYY-MM-DD" />
              <Text style={styles.label}>Gender</Text>
              <TextInput style={styles.input} onChangeText={t => (fields.gender = t)} placeholder="e.g. female" />
              <Text style={styles.label}>Sexual orientation</Text>
              <TextInput style={styles.input} onChangeText={t => (fields.sexualOrientation = t)} placeholder="e.g. straight" />
            </>
          )}
          <Text style={styles.label}>Email</Text>
          <TextInput style={styles.input} autoCapitalize="none" keyboardType="email-address" onChangeText={t => (fields.email = t)} placeholder="you@example.com" />
          <Text style={styles.label}>Password</Text>
          <TextInput style={styles.input} secureTextEntry onChangeText={t => (fields.password = t)} placeholder="••••••••" />
          {mode === "register" && (
            <>
              <Text style={styles.label}>Phone (optional)</Text>
              <TextInput style={styles.input} onChangeText={t => (fields.phone = t)} placeholder="+1 555 000 0000" />
            </>
          )}

          <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={loading}>
            <Text style={styles.buttonText}>{mode === "login" ? "Sign in" : "Create account"}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkRow} onPress={() => setMode(mode === "login" ? "register" : "login")}>
            <Text style={styles.linkText}>
              {mode === "login" ? "Don't have an account? " : "Already have an account? "}
              {mode === "login" ? "Sign up" : "Sign in"}
            </Text>
          </TouchableOpacity>

          <View style={styles.divider}>
            <Text style={styles.dividerText}>Or continue with</Text>
          </View>

          <TouchableOpacity style={styles.socialButton} onPress={() => Alert.alert("Coming soon", "Google/Apple Sign-In requires native setup")}>
            <Text style={styles.socialText}>Google Sign-In</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialButton} onPress={() => Alert.alert("Coming soon", "Google/Apple Sign-In requires native setup")}>
            <Text style={styles.socialText}>Apple Sign-In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.light.background },
  scrollContent: { flexGrow: 1, paddingHorizontal: SPACING.md, justifyContent: "center" },
  header: { alignItems: "center", marginVertical: SPACING.lg },
  brand: { ...TEXT.h1, color: COLORS.light.primary, marginBottom: 4 },
  subtitle: { ...TEXT.caption, color: COLORS.light.textSecondary },
  card: { marginTop: SPACING.md },
  label: { ...TEXT.caption, color: COLORS.light.textSecondary, marginVertical: SPACING.sm },
  input: { backgroundColor: COLORS.light.surface, borderWidth: 1, borderColor: COLORS.light.border, borderRadius: RADIUS.md, padding: SPACING.md, color: COLORS.light.textPrimary, marginBottom: SPACING.sm },
  button: { backgroundColor: COLORS.light.primary, borderRadius: RADIUS.md, paddingVertical: SPACING.md, alignItems: "center", marginTop: SPACING.sm },
  buttonText: { color: COLORS.light.textOnPrimary, fontWeight: "600" as const, fontSize: 16 },
  linkRow: { flexDirection: "row", justifyContent: "center", marginTop: SPACING.md },
  linkText: { color: COLORS.light.primary, fontSize: 14 },
  divider: { flexDirection: "row", alignItems: "center", marginVertical: SPACING.md },
  dividerText: { color: COLORS.light.textSecondary, fontSize: 13, marginHorizontal: SPACING.sm },
  socialButton: { borderWidth: 1, borderColor: COLORS.light.border, borderRadius: RADIUS.md, paddingVertical: SPACING.sm, alignItems: "center", marginTop: SPACING.xs },
  socialText: { color: COLORS.light.textPrimary, fontSize: 14 },
});
