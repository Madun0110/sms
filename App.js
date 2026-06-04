import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  SafeAreaView,
} from "react-native";
import { StatusBar } from "expo-status-bar";

export default function App() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [sentTo, setSentTo] = useState("");

  const sendOTP = () => {
    if (!phone.trim()) {
      Alert.alert("Peringatan", "Masukkan nomor HP terlebih dahulu");
      return;
    }

    setOtpSent(true);
    setSentTo(phone);

    Alert.alert(
      "OTP Terkirim",
      `Kode OTP berhasil dikirim ke ${phone}`
    );
  };

  const verifyOTP = () => {
    if (otp === "123456") {
      Alert.alert(
        "Berhasil",
        "Nomor berhasil diverifikasi"
      );
    } else {
      Alert.alert(
        "Gagal",
        "Kode OTP yang dimasukkan salah"
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <Text style={styles.logo}>📱</Text>

      <Text style={styles.title}>
        Verifikasi Nomor HP
      </Text>

      <Text style={styles.subtitle}>
        Masukkan nomor HP untuk menerima kode OTP
      </Text>

      {!otpSent ? (
        <>
          <TextInput
            style={styles.input}
            placeholder="+628xxxxxxxxxx"
            placeholderTextColor="#94A3B8"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />

          <TouchableOpacity
            style={styles.button}
            onPress={sendOTP}
          >
            <Text style={styles.buttonText}>
              Kirim OTP
            </Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Text style={styles.sentText}>
            Kode OTP telah dikirim ke
          </Text>

          <Text style={styles.phoneText}>
            {sentTo}
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Masukkan OTP"
            placeholderTextColor="#94A3B8"
            keyboardType="number-pad"
            value={otp}
            onChangeText={setOtp}
            maxLength={6}
          />

          <TouchableOpacity
            style={styles.button}
            onPress={verifyOTP}
          >
            <Text style={styles.buttonText}>
              Verifikasi OTP
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setOtp("");
              Alert.alert(
                "OTP Terkirim",
                `Kode OTP berhasil dikirim ulang ke ${sentTo}`
              );
            }}
          >
            <Text style={styles.resendText}>
              Kirim Ulang OTP
            </Text>
          </TouchableOpacity>

          <Text style={styles.info}>
            Simulasi OTP: 123456
          </Text>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    justifyContent: "center",
    paddingHorizontal: 24,
  },

  logo: {
    fontSize: 60,
    textAlign: "center",
    marginBottom: 10,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 10,
  },

  subtitle: {
    color: "#CBD5E1",
    textAlign: "center",
    marginBottom: 30,
    fontSize: 14,
  },

  input: {
    backgroundColor: "#1E293B",
    color: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#334155",
  },

  button: {
    backgroundColor: "#2563EB",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },

  sentText: {
    color: "#CBD5E1",
    textAlign: "center",
    marginBottom: 5,
    fontSize: 14,
  },

  phoneText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 20,
  },

  resendText: {
    textAlign: "center",
    color: "#60A5FA",
    marginTop: 15,
    fontWeight: "600",
  },

  info: {
    textAlign: "center",
    color: "#94A3B8",
    marginTop: 20,
    fontSize: 13,
  },
});