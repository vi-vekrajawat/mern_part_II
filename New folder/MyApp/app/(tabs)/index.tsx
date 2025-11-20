import { View, Text, Button } from "react-native";
import { router } from "expo-router";

export default function Home() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>Welcome to Home Page!</Text>
      <Button title="Go to Login" onPress={() => router.push("/login")} />
    </View>
  );
}
