import { StatusBar } from "expo-status-bar";
import { SafeAreaView, Text, View } from "react-native";
import { theme } from "./src/theme";

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      {/* Light pink canvas -> dark status bar icons */}
      <StatusBar style="dark" />
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
        }}
      >
        <Text
          style={{ fontSize: 32, fontWeight: "800", color: theme.foreground }}
        >
          KasiQuest
        </Text>
        <View
          style={{
            width: 56,
            height: 4,
            borderRadius: 2,
            backgroundColor: theme.accentSoft,
            marginTop: 10,
          }}
        />
        <Text
          style={{
            marginTop: 12,
            color: theme.muted,
            textAlign: "center",
          }}
        >
          Keep your township alive.
        </Text>
        {/* TODO: wire navigation (Guest Mode -> Onboarding -> Dashboard) */}
      </View>
    </SafeAreaView>
  );
}
