import React, { useRef, useCallback } from "react";
import { PanResponder, View, StyleSheet, Animated, Image, Text, Dimensions } from "react-native";
import { COLORS, RADIUS, SPACING } from "../theme/theme";

const { width } = Dimensions.get("window");

type Props = {
  profile: any;
  onSwipe: (action: "like" | "dislike") => void;
};

export function SwipeCard({ profile, onSwipe }: Props) {
  const pan = useRef(new Animated.ValueXY()).current;
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (e, gesture) => {
        pan.setValue({ x: gesture.dx, y: gesture.dy / 2 });
      },
      onPanResponderRelease: (e, gesture) => {
        if (gesture.dx > 80) {
          Animated.spring(pan, { toValue: { x: width + 100, y: 0 }, useNativeDriver: true }).start(() => onSwipe("like"));
        } else if (gesture.dx < -80) {
          Animated.spring(pan, { toValue: { x: -(width + 100), y: 0 }, useNativeDriver: true }).start(() => onSwipe("dislike"));
        } else {
          Animated.spring(pan, { toValue: { x: 0, y: 0 }, useNativeDriver: true }).start();
        }
      },
    }),
  ).current;

  const primary = profile.photos?.find((p: any) => p.isPrimary) || profile.photos?.[0];

  return (
    <Animated.View style={[styles.card, { transform: pan.getTranslateTransform() }]} {...panResponder.panHandlers}>
      <View style={styles.overlayLike} />
      <View style={styles.overlayDislike} />
      {primary ? (
        <Image source={{ uri: primary.url }} style={styles.image} />
      ) : (
        <View style={[styles.image, { backgroundColor: COLORS.light.disabled }]}>
          <Text style={styles.placeholder}>{profile.displayName || "Profile"}</Text>
        </View>
      )}
      <View style={styles.bottom}>
        <Text style={styles.name}>{profile.displayName}, {profile.age ?? ""}</Text>
        <Text style={styles.sub}>{profile.locationCity || ""}</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { width, height: width * 1.35, borderRadius: RADIUS.lg, overflow: "hidden", backgroundColor: COLORS.light.surface, elevation: 4, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  overlayLike: { position: "absolute", top: 0, left: 16, right: 16, bottom: 0, borderRadius: RADIUS.lg, borderColor: "rgba(76,175,80,0.3)", borderWidth: 2, alignItems: "flex-end", justifyContent: "center", opacity: 0 },
  overlayDislike: { position: "absolute", top: 0, left: 16, right: 16, bottom: 0, borderRadius: RADIUS.lg, borderColor: "rgba(244,67,54,0.3)", borderWidth: 2, alignItems: "flex-start", justifyContent: "center", opacity: 0 },
  image: { width: "100%", height: "100%" },
  placeholder: { color: COLORS.light.textSecondary, fontSize: 16 },
  bottom: { position: "absolute", bottom: 0, left: 0, right: 0, padding: SPACING.md, backgroundColor: "rgba(0,0,0,0.35)" },
  name: { color: "#fff", fontWeight: "bold", fontSize: 20 },
  sub: { color: "#fff", fontSize: 14, opacity: 0.9 },
});
