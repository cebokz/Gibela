import React, { useState } from "react";
import { View, Text, ScrollView, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import Chip from "../components/Chip";
import Section from "../components/Section";
import { LANGUAGES, TRAVEL_FREQUENCY, AGE_GROUPS, GENDERS, PURPOSES } from "../constants";

export default function Profile({ navigation, route }) {
  const { phone } = route.params;
  const [language, setLanguage] = useState("");
  const [homeArea, setHomeArea] = useState({ province: "", city: "", area: "" });
  const [routes, setRoutes] = useState([]);
  const [routeDraft, setRouteDraft] = useState("");
  const [travelFreq, setTravelFreq] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [purpose, setPurpose] = useState("");
  const [consent, setConsent] = useState(false);

  const canFinish =
    language &&
    homeArea.province &&
    homeArea.city &&
    homeArea.area &&
    travelFreq &&
    age &&
    consent;

  const addRoute = () => {
    if (!routeDraft.trim()) return;
    setRoutes((prev) => [...prev, routeDraft.trim()]);
    setRouteDraft("");
  };

  const onSubmit = () => {
    if (!canFinish) return;
    // Normally submit to backend here.
    navigation.replace("Done", { phone });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 24, paddingBottom: 80 }}>
      <Text style={styles.header}>Set up your profile</Text>
      <Text style={styles.helper}>This keeps suggestions local and relevant.</Text>

      <Section title="Preferred language" required>
        <View style={styles.wrap}>
          {LANGUAGES.map((lang) => (
            <Chip key={lang} label={lang} selected={language === lang} onPress={() => setLanguage(lang)} />
          ))}
        </View>
      </Section>

      <Section title="Where do you catch taxis most often?" required>
        <Text style={styles.subtle}>Province → suburb/township → area</Text>
        <TextInput
          placeholder="Province (e.g., Gauteng)"
          placeholderTextColor="#606060"
          style={styles.input}
          value={homeArea.province}
          onChangeText={(v) => setHomeArea((s) => ({ ...s, province: v }))}
        />
        <TextInput
          placeholder="Suburb / township (e.g., Soweto)"
          placeholderTextColor="#606060"
          style={styles.input}
          value={homeArea.city}
          onChangeText={(v) => setHomeArea((s) => ({ ...s, city: v }))}
        />
        <TextInput
          placeholder="Area (e.g., Diepkloof)"
          placeholderTextColor="#606060"
          style={styles.input}
          value={homeArea.area}
          onChangeText={(v) => setHomeArea((s) => ({ ...s, area: v }))}
        />
      </Section>

      <Section title="Main taxi routes you use" required={false}>
        <Text style={styles.subtle}>Optional but valuable. Add common routes (e.g., Soweto → Joburg CBD).</Text>
        <View style={styles.row}>
          <TextInput
            placeholder="Type a route and tap add"
            placeholderTextColor="#606060"
            style={[styles.input, { flex: 1 }]}
            value={routeDraft}
            onChangeText={setRouteDraft}
          />
          <TouchableOpacity style={[styles.addBtn, !routeDraft.trim() && styles.disabled]} onPress={addRoute} disabled={!routeDraft.trim()}>
            <Text style={styles.addBtnText}>Add</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.wrap}>
          {routes.map((r) => (
            <Chip key={r} label={r} selected={true} onPress={() => setRoutes((prev) => prev.filter((item) => item !== r))} />
          ))}
        </View>
      </Section>

      <Section title="How often do you take taxis?" required>
        <View style={styles.wrap}>
          {TRAVEL_FREQUENCY.map((f) => (
            <Chip key={f} label={f} selected={travelFreq === f} onPress={() => setTravelFreq(f)} />
          ))}
        </View>
      </Section>

      <Section title="Select your age group" required>
        <View style={styles.wrap}>
          {AGE_GROUPS.map((a) => (
            <Chip key={a} label={a} selected={age === a} onPress={() => setAge(a)} />
          ))}
        </View>
      </Section>

      <Section title="Gender (optional)">
        <View style={styles.wrap}>
          {GENDERS.map((g) => (
            <Chip key={g} label={g} selected={gender === g} onPress={() => setGender(g)} />
          ))}
        </View>
      </Section>

      <Section title="Why do you use taxis most often? (optional)">
        <View style={styles.wrap}>
          {PURPOSES.map((p) => (
            <Chip key={p} label={p} selected={purpose === p} onPress={() => setPurpose(p)} />
          ))}
        </View>
      </Section>

      <TouchableOpacity style={[styles.consent, consent && styles.consentChecked]} onPress={() => setConsent((s) => !s)}>
        <Text style={[styles.consentText, consent && styles.consentTextChecked]}>
          {consent ? "✔ " : ""}I agree to Gibela using anonymous movement data to improve transport planning and city
          services. We never sell personal information.
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, !canFinish && styles.disabled]} onPress={onSubmit} disabled={!canFinish}>
        <Text style={styles.buttonText}>Finish</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0c0c0c" },
  header: { color: "#f5f5f5", fontSize: 24, fontWeight: "700" },
  helper: { color: "#c9c9c9", marginTop: 6, marginBottom: 18 },
  wrap: { flexDirection: "row", flexWrap: "wrap" },
  subtle: { color: "#909090", marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#2dd36f",
    borderRadius: 12,
    padding: 12,
    color: "#f5f5f5",
    fontSize: 16,
    marginBottom: 10
  },
  row: { flexDirection: "row", alignItems: "center", gap: 10 },
  addBtn: {
    backgroundColor: "#2dd36f",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12
  },
  addBtnText: { color: "#0c0c0c", fontWeight: "700" },
  button: {
    backgroundColor: "#2dd36f",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10
  },
  buttonText: { color: "#0c0c0c", fontWeight: "700", fontSize: 16 },
  disabled: { opacity: 0.4 },
  consent: {
    borderWidth: 1,
    borderColor: "#2dd36f",
    borderRadius: 12,
    padding: 12,
    marginTop: 12
  },
  consentChecked: { backgroundColor: "#112b1d" },
  consentText: { color: "#c9c9c9" },
  consentTextChecked: { color: "#2dd36f" }
});
