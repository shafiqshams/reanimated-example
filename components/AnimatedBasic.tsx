import { StatusBar } from "expo-status-bar";
import { Button, StyleSheet, TextInput, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

const AnimatedInput = Animated.createAnimatedComponent(TextInput);

export const AnimatedBasic = () => {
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

  const animatedStyles = useAnimatedStyle(() => {
    return {
      width: width.value,
      height: height.value,
      backgroundColor: backgroundColor.value,
    };
  });

  const animatedInputStyles = useAnimatedStyle(() => {
    return {
      backgroundColor: backgroundColor.value,
    };
  });

  return (
    <View style={styles.container}>
      <Button onPress={startAnimation} title="Start Animation" />
      <AnimatedInput
        style={[animatedInputStyles, { height: 50, margin: 10 }]}
      />
      <Animated.View style={animatedStyles} />

      <StatusBar style="auto" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
});
