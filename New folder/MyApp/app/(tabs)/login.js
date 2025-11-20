import { View, TextInput, Button, Text, TouchableOpacity } from "react-native";
import { useEffect, useState } from "react";
import { router } from "expo-router";
import { useAuth } from "@/contexts/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { signIn, user } = useAuth();

  useEffect(() => {
    if (user) {
      router.replace("/(tabs)/attendance");
    }
  }, [user]);

  const handleLogin = async () => {
    setError(null);
    setIsSubmitting(true);
    try {
      await signIn(email.trim(), password);
      router.replace("/(tabs)/attendance");
    } catch (e) {
      const msg = e?.message || "Invalid credentials";
      setError(msg);
      if (msg.toLowerCase().includes("invalid") || msg.toLowerCase().includes("unauthorized")) {
        router.push("/signup");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text style={{ fontSize: 28, fontWeight: "bold", textAlign: "center", marginBottom: 30 }}>
        Login
      </Text>
      {!!error && (
        <Text style={{ color: "red", textAlign: "center", marginBottom: 10 }}>{error}</Text>
      )}
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 10,
          padding: 12,
          marginBottom: 15,
        }}
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 10,
          padding: 12,
          marginBottom: 15,
        }}
      />
      <Button title={isSubmitting ? "Signing in..." : "Login"} onPress={handleLogin} disabled={isSubmitting} />
      <TouchableOpacity onPress={() => router.push("/signup")} style={{ marginTop: 14 }}>
        <Text style={{ textAlign: "center", color: "#007AFF" }}>Create an account</Text>
      </TouchableOpacity>
    </View>
  );
}
