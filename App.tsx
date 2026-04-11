import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
import { AnimatedBasic } from "./components/AnimatedBasic";

export default function App() {
  return (
    <View style={styles.container}>
      <AnimatedBasic />
      {/* <StretchView /> */}
      {/* <AnimatedPulse /> */}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});
