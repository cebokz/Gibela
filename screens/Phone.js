import React, { useRef, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { FirebaseRecaptchaVerifierModal } from "expo-firebase-recaptcha";
import { PhoneAuthProvider, signInWithPhoneNumber } from "firebase/auth";
import { auth } from "../firebase";

export default function Phone({ navigation, route }) {
  const mode = route.params?.mode || "signin";
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const recaptchaVerifier = useRef(null);

  const normalize = (value) => value.replace(/\D/g, "");

  const onChange = (value) => {
    const normalized = normalize(value);
    setPhone(normalized);
    if (normalized.length < 10) {
      setError("Enter a valid cellphone number");
    } else {
      setError("");
    }
  };

  const canContinue = phone.length >= 10;

  const onContinue = async () => {
    if (!canContinue) return;
    try {
      setSending(true);
      const phoneE164 = phone.startsWith("+") ? phone : `+${phone}`;
      const verifier = recaptchaVerifier.current;
      const provider = new PhoneAuthProvider(auth);
      const verificationId = await provider.verifyPhoneNumber(phoneE164, verifier);
      navigation.navigate("Otp", { phone: phoneE164, mode, verificationId });
    } catch (err) {
      setError("Could not send code. Check the number and try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <View style={styles.container}>
      <FirebaseRecaptchaVerifierModal ref={recaptchaVerifier} firebaseConfig={auth.app.options} />
      <Text style={styles.title}>Enter your cellphone number</Text>
      <Text style={styles.helper}>Used for login & account recovery.</Text>

      <TextInput
        keyboardType="phone-pad"
        value={phone}
        onChangeText={onChange}
        placeholder="+27 82 123 4567"
        placeholderTextColor="#606060"
        style={styles.input}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity style={[styles.button, (!canContinue || sending) && styles.disabled]} onPress={onContinue} disabled={!canContinue || sending}>
        <Text style={styles.buttonText}>{sending ? "Sending..." : "Continue"}</Text>
      </TouchableOpacity>

      {mode !== "signup" ? (
        <TouchableOpacity onPress={() => navigation.replace("Phone", { mode: "forgot" })}>
          <Text style={styles.link}>Forgot password / OTP login</Text>
        </TouchableOpacity>
      ) : null}

      <Text style={styles.footer}>By continuing you agree to Terms & Privacy.</Text>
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
    fontSize: 18,
    letterSpacing: 0.5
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
  link: { color: "#2dd36f", marginTop: 14, fontWeight: "600" },
  footer: { color: "#747474", marginTop: 16 }
});
