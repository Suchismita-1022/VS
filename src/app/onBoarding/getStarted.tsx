import { TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import Animated from "react-native-reanimated";
import { AnimatedIcon } from "@/components/animated-icon";
import { Spacing } from "@/constants/theme";

export default function GetStarted() {

  // async function handleGetStarted() {
  //   // Mark onboarding as seen — will never show again
  //   await AsyncStorage.setItem("hasSeenOnboarding", "true");
  //   router.replace("/auth/login");
  // }

  return (
    <ThemedView style={styles.container}>
      <AnimatedIcon />
      <ThemedText type="title" style={styles.title}>
                  Welcome to&nbsp; 
                  VoiceSecure
                </ThemedText>
      <ThemedText style={{ fontSize: 18, fontWeight: "600" }}>An AI-Powered Panic Voice Detection App</ThemedText>

      <TouchableOpacity style={styles.button} 
        onPress={() => router.replace("/auth/login")}>
        <ThemedText style={ { fontSize: 18, fontWeight: "600" } }>
          Get Started
        </ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", gap: 20 },
  title: {
    textAlign: "center",
  },
   button: {
    paddingHorizontal: Spacing.four,  // increase horizontal padding
    paddingVertical: Spacing.three,   // increase vertical padding
    borderRadius: Spacing.four,
    width: 200,                            // fixed width (optional)
    alignItems: "center",                  // center text inside
    color: "#0b57fd",
    backgroundColor: "#0b57fd", // light background color for better visibility
  },
  
});