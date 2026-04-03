import React from "react";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useTheme } from "@/hooks/use-theme";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const Profile = () => {
  const theme = useTheme();

   const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    header: {
      alignItems: "center",
      paddingVertical: 30,
      backgroundColor: theme.backgroundElement,
      borderBottomWidth: 1,
      borderBottomColor: theme.backgroundSelected,
    },
    avatar: {
      width: 100,
      height: 100,
      borderRadius: 50,
      marginBottom: 10,
    },
    name: {
      fontSize: 24,
      fontWeight: "bold",
      marginBottom: 5,
      color: theme.text,
    },
    email: {
      fontSize: 14,
      color: theme.textSecondary,
    },
    section: {
      backgroundColor: theme.backgroundElement,
      paddingHorizontal: 20,
      paddingVertical: 15,
      marginTop: 10,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: "600",
      marginBottom: 10,
      color: theme.text,
    },
    description: {
      fontSize: 14,
      color: theme.textSecondary,
      lineHeight: 20,
    },
    contactItem: {
      flexDirection: "row",
      marginVertical: 8,
    },
    contactLabel: {
      fontWeight: "600",
      color: theme.text,
    },
    contactValue: {
      color: theme.textSecondary,
    },
    button: {
      backgroundColor: "#007AFF", // Keeping this as is, or could use a theme color if defined
      marginHorizontal: 20,
      marginVertical: 20,
      paddingVertical: 12,
      borderRadius: 8,
      alignItems: "center",
    },
    buttonText: {
      color: "#fff", // Keeping this as is
      fontSize: 16,
      fontWeight: "600",
    },
  });

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <Image
          source={{ uri: "https://via.placeholder.com/100" }}
          style={styles.avatar}
        />
        <ThemedText style={styles.name}>John Doe</ThemedText>
        <ThemedText style={styles.email}>john.doe@example.com</ThemedText>
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText style={styles.sectionTitle}>About</ThemedText>
        <ThemedText style={styles.description}>
          Software developer passionate about mobile and web technologies.
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText style={styles.sectionTitle}>Contact</ThemedText>
        <TouchableOpacity style={styles.contactItem}>
          <ThemedText style={styles.contactLabel}>Phone: </ThemedText>
          <ThemedText style={styles.contactValue}>+1 (555) 123-4567</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={styles.contactItem}>
          <ThemedText style={styles.contactLabel}>Location: </ThemedText>
          <ThemedText style={styles.contactValue}>San Francisco, CA</ThemedText>
        </TouchableOpacity>
      </ThemedView>

      <TouchableOpacity style={styles.button}>
        <ThemedText style={styles.buttonText}>Edit Profile</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
};

export default Profile;
