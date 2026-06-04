import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  ActivityIndicator,
} from "react-native";
import { StatusBar } from "expo-status-bar";

export default function App() {
  // State nomor HP
  const [phone, setPhone] = useState("");

  // State OTP
  const [otp, setOtp] = useState("");

  // Menentukan apakah OTP sudah dikirim
  const [otpSent, setOtpSent] = useState(false);

  // Menyimpan nomor tujuan OTP
  const [sentTo, setSentTo] = useState("");

  // Loading kirim OTP
  const [sending, setSending] = useState(false);

  // Loading verifikasi OTP
  const [verifying, setVerifying] = useState(false);

  /*
   * Fungsi simulasi API Kirim OTP
   * Nanti bagian ini bisa diganti Firebase
   */
  const sendOTP = async () => {
    if (!phone.trim()) {
      Alert.alert(
        "Peringatan",
        "Masukkan nomor HP terlebih dahulu"
      );
      return;
    }

    try {
      setSending(true);

      // Simulasi request API 2 detik
      await new Promise((resolve) =>
        setTimeout(resolve, 2000)
      );

      setOtpSent(true);
      setSentTo(phone);

      Alert.alert(
        "Berhasil",
        `Kode OTP berhasil dikirim ke ${phone}`
      );
    } catch (error) {
      Alert.alert(
        "Error",
        "Terjadi kesalahan saat mengirim OTP"
      );
    } finally {
      setSending(false);
    }
  };

  /*
   * Fungsi simulasi Verifikasi OTP
   * OTP yang benar = 123456
   */
  const verifyOTP = async () => {
    if (!otp.trim()) {
      Alert.alert(
        "Peringatan",
        "Masukkan kode OTP"
      );
      return;
    }

    try {
      setVerifying(true);

      // Simulasi request API
      await new Promise((resolve) =>
        setTimeout(resolve, 2000)
      );

      if (otp === "123456") {
        Alert.alert(
          "Berhasil",
          "Nomor berhasil diverifikasi"
        );
      } else {
        Alert.alert(
          "Gagal",
          "Kode OTP salah"
        );
      }
    } catch (error) {
      Alert.alert(
        "Error",
        "Gagal melakukan verifikasi"
      );
    } finally {
      setVerifying(false);
    }
  };

  /*
   * Simulasi Kirim Ulang OTP
   */
  const resendOTP = async () => {
    try {
      setSending(true);

      await new Promise((resolve) =>
        setTimeout(resolve, 2000)
      );

      Alert.alert(
        "Berhasil",
        `OTP berhasil dikirim ulang ke ${sentTo}`
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      {/* Icon */}
      <Text style={styles.logo}>📱</Text>

      {/* Judul */}
      <Text style={styles.title}>
        Verifikasi Nomor HP
      </Text>

      {/* Sub Judul */}
      <Text style={styles.subtitle}>
        Masukkan nomor HP untuk menerima kode OTP
      </Text>

      {!otpSent ? (
        <>
          {/* Input Nomor HP */}
          <TextInput
            style={styles.input}
            placeholder="+628xxxxxxxxxx"
            placeholderTextColor="#94A3B8"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />

          {/* Tombol Kirim OTP */}
          <TouchableOpacity
            style={styles.button}
            onPress={sendOTP}
            disabled={sending}
          >
            {sending ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>
                Kirim OTP
              </Text>
            )}
          </TouchableOpacity>
        </>
      ) : (
        <>
          {/* Informasi OTP terkirim */}
          <Text style={styles.sentText}>
            Kode OTP telah dikirim ke
          </Text>

          <Text style={styles.phoneText}>
            {sentTo}
          </Text>

          {/* Input OTP */}
          <TextInput
            style={styles.input}
            placeholder="Masukkan OTP"
            placeholderTextColor="#94A3B8"
            keyboardType="number-pad"
            maxLength={6}
            value={otp}
            onChangeText={setOtp}
          />

          {/* Tombol Verifikasi */}
          <TouchableOpacity
            style={styles.button}
            onPress={verifyOTP}
            disabled={verifying}
          >
            {verifying ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>
                Verifikasi OTP
              </Text>
            )}
          </TouchableOpacity>

          {/* Tombol Kirim Ulang */}
          <TouchableOpacity
            onPress={resendOTP}
            disabled={sending}
          >
            <Text style={styles.resendText}>
              Kirim Ulang OTP
            </Text>
          </TouchableOpacity>

          {/* OTP Simulasi */}
          <Text style={styles.info}>
            OTP Simulasi : 123456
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
    fontSize: 14,
    color: "#CBD5E1",
    textAlign: "center",
    marginBottom: 30,
  },

  input: {
    backgroundColor: "#1E293B",
    borderWidth: 1,
    borderColor: "#334155",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: "#FFFFFF",
    fontSize: 16,
    marginBottom: 15,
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
    marginTop: 20,
    fontWeight: "600",
  },

  info: {
    textAlign: "center",
    color: "#94A3B8",
    marginTop: 20,
  },
});