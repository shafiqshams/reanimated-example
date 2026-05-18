import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, { css } from "react-native-reanimated";

const rotate = {
  from: {
    transform: [{ rotate: "0deg" }],
  },
  to: {
    transform: [{ rotate: "360deg" }],
  },
};

const cssStyle = css.create({
  rotate: {
    animationName: rotate,
    animationDuration: "2000ms",
    animationDelay: "200ms",
    animationIterationCount: "infinite",
    animationTimingFunction: "ease-in-out",
    animationDirection: "alternate",
  },
});

const CSSAnimations = () => {
  const [isRotating, setIsRotating] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  return (
    <View style={styles.container}>
      {/* Animated circle with text */}
      <Animated.View
        style={[
          styles.circle,
          isRotating && cssStyle.rotate,
          {
            animationPlayState: isPaused ? "paused" : "running",
          },
        ]}
      >
        <Text style={styles.circleText}>Rotate</Text>
      </Animated.View>

      {/* Control buttons */}
      <TouchableOpacity
        onPress={() => {
          setIsRotating(!isRotating);
          setIsPaused(false);
        }}
        style={[styles.button, isRotating && styles.activeButton]}
      >
        <Text>{isRotating ? "Reset" : "Start"} Rotation</Text>
      </TouchableOpacity>

      {isRotating && (
        <TouchableOpacity
          onPress={() => setIsPaused(!isPaused)}
          style={[styles.button, isPaused && styles.activeButton]}
        >
          <Text>{isPaused ? "Resume" : "Pause"} Rotation</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  circle: {
    height: 120,
    width: 120,
    marginVertical: 64,
    backgroundColor: "orange",
    borderRadius: 60,
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: "#eee",
    borderRadius: 8,
    marginVertical: 8,
    minWidth: 150,
    alignItems: "center",
  },
  activeButton: {
    backgroundColor: "lightblue",
  },
  circleText: {
    fontWeight: "bold",
    color: "white",
  },
});

export default CSSAnimations;
