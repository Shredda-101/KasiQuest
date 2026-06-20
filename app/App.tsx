import { StatusBar } from "expo-status-bar";
import { SafeAreaView, Text, View } from "react-native";
import { theme } from "./src/theme";

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      <StatusBar style="light" />
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 24 }}>
        <Text style={{ fontSize: 32, fontWeight: "800", color: theme.accent }}>
          KasiQuest
        </Text>
        <Text style={{ marginTop: 8, color: theme.muted, textAlign: "center" }}>
          Keep your township alive.
        </Text>
        {/* TODO: wire navigation (Guest Mode -> Onboarding -> Dashboard) */}
      </View>
    </SafeAreaView>
  );
}
