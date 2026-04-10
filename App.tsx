import { StatusBar } from "expo-status-bar";
import { Button, StyleSheet, View } from "react-native";
import Animated, { useSharedValue, withTiming } from "react-native-reanimated";

export default function App() {
  const width = useSharedValue(150);
  const height = useSharedValue(150);

  const startAnimation = () => {
    const randomWidth = Math.random() * 300;
    const randomHeight = Math.random() * 300;

    width.value = withTiming(randomWidth);
    height.value = withTiming(randomHeight);
  };

  return (
    <View style={styles.container}>
      <Button onPress={startAnimation} title="Start Animation" />
      <Animated.View
        style={{
          width: width,
          height: height,
          backgroundColor: "red",
        }}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
