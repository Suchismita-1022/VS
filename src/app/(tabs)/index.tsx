import * as Device from "expo-device";
import { ActivityIndicator, Platform, StyleSheet, TouchableOpacity, TextInput,} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AnimatedIcon } from "@/components/animated-icon";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { BottomTabInset, MaxContentWidth, Spacing } from "@/constants/theme";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";
import { Asset } from "expo-asset";

export default function HomeScreen() {

  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function handlePredict() {
    try {
    setLoading(true);

    const asset = Asset.fromModule(require("../assets/audio/sample.wav"));
    await asset.downloadAsync();

    const formData = new FormData();

    formData.append("file", {
      uri: asset.uri,
      name: "sample.wav",
      type: "audio/wav",
    });

    const response = await fetch("http: YOUR_IP:5000/predict", {
      method: "POST",
      body: formData,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    const data = await response.json();
    setResult(data.prediction);
    } catch (error) {
    console.log(error);
    setResult("Error getting prediction");
    } finally {
    setLoading(false);
    }
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedView style={styles.heroSection}>  
           </ThemedView>
    <ThemedView style={styles.heroSection}>
        <AnimatedIcon />
    </ThemedView>

        <ThemedView style={styles.container1}>
      <ThemedText type="title">Audio Prediction</ThemedText>

      <TouchableOpacity style={styles.button} onPress={handlePredict}>
        <ThemedText style={styles.buttonText}>Predict from Audio</ThemedText>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" />}

      {result !== "" && (
        <ThemedText style={styles.result}>
          Result: {result}
        </ThemedText>
      )}
    </ThemedView>

    

          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push("/profile")}
          >
            <ThemedText style={{ fontSize: 18, fontWeight: "600" }}>Go to Profile</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={async () => {
          await AsyncStorage.clear();
          router.replace("/onBoarding/getStarted");
          }}>
          <ThemedText> Reset App </ThemedText>
          </TouchableOpacity>

          

      </SafeAreaView>
    </ThemedView>
    
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    flexDirection: "row",
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: "center",
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: "center",
  },
  code: {
    textTransform: "uppercase",
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: "stretch",
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
  button: {
  paddingHorizontal: Spacing.four,     
  paddingVertical: Spacing.three,     
  borderRadius: Spacing.four,
  width: 200,                             
  alignItems: "center",                    
  color: "#0b57fd",
  backgroundColor: "#0b57fd",    
},
 input: { width: "80%", borderWidth: 1, padding: 12, borderRadius: 8 },
  result: { marginTop: 20, fontSize: 18 },
   buttonText: { color: "#fff" },
   container1: { flex: 1, alignItems: "center", justifyContent: "center", gap: 16 },
});
