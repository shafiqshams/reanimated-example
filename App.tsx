import { StatusBar } from "expo-status-bar";
import { Button, StyleSheet, View } from "react-native";
import Animated, {
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

export default function App() {
  const width = useSharedValue(150);
  const height = useSharedValue(150);
  const backgroundColor = useSharedValue("teal");

  const startAnimation = () => {
    const randomWidth = Math.random() * 300;
    const randomHeight = Math.random() * 300;
    const randomColor = `hsl(${Math.floor(Math.random() * 360)}, 100%, 50%)`;

    width.value = withSpring(randomWidth);
    height.value = withSpring(randomHeight);
    backgroundColor.value = withTiming(randomColor, { duration: 1000 });
  };

  return (
    <View style={styles.container}>
      <Button onPress={startAnimation} title="Start Animation" />
      <Animated.View
        style={{
          width: width,
          height: height,
          backgroundColor: backgroundColor,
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
