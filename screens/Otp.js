import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { PhoneAuthProvider, signInWithCredential } from "firebase/auth";
import { auth } from "../firebase";

export default function Otp({ navigation, route }) {
  const { phone, mode, verificationId } = route.params;
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [cooldown, setCooldown] = useState(30);

  useEffect(() => {
    if (cooldown <= 0) return;
    const id = setInterval(() => setCooldown((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [cooldown]);

  const onVerify = async () => {
    if (code.length !== 6) {
      setError("Enter the 6-digit code");
      return;
    }
    try {
      const credential = PhoneAuthProvider.credential(verificationId, code);
      await signInWithCredential(auth, credential);
      if (mode === "signup") navigation.replace("Profile", { phone });
      else navigation.replace("Done", { phone });
    } catch (err) {
      setError("Code invalid or expired. Try again.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter the 6-digit code</Text>
      <Text style={styles.helper}>Sent to {phone}</Text>

      <TextInput
        keyboardType="number-pad"
        maxLength={6}
        value={code}
        onChangeText={setCode}
        placeholder="• • • • • •"
        placeholderTextColor="#606060"
        style={styles.input}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity style={[styles.button, code.length !== 6 && styles.disabled]} onPress={onVerify} disabled={code.length !== 6}>
        <Text style={styles.buttonText}>Verify</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.resend} onPress={() => cooldown <= 0 && setCooldown(30)} disabled={cooldown > 0}>
        <Text style={styles.resendText}>{cooldown > 0 ? `Resend in ${cooldown}s` : "Resend code"}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.link}>Change number</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0c0c0c", padding: 24, paddingTop: 100 },
  title: { color: "#f5f5f5", fontSize: 22, fontWeight: "700" },
  helper: { color: "#c9c9c9", marginTop: 6, marginBottom: 18 },
  input: {
    borderWidth: 1,
    borderColor: "#2dd36f",
    borderRadius: 12,
    padding: 14,
    color: "#f5f5f5",
    fontSize: 22,
    letterSpacing: 12,
    textAlign: "center"
  },
  error: { color: "#ff7676", marginTop: 8 },
  button: {
    backgroundColor: "#2dd36f",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 24
  },
  buttonText: { color: "#0c0c0c", fontWeight: "700", fontSize: 16 },
  disabled: { opacity: 0.4 },
  resend: { marginTop: 18 },
  resendText: { color: "#c9c9c9" },
  link: { color: "#2dd36f", marginTop: 12 }
});
