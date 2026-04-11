import React, { useState } from "react";
import { Button, StyleSheet, View } from "react-native";
import Animated from "react-native-reanimated";

const StretchView = () => {
  const [isToggled, setIsToggle] = useState<boolean>(false);
  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.box,
          {
            width: isToggled ? 240 : 120,
            backgroundColor: isToggled ? "orange" : "teal",
            transitionProperty: ["width", "backgroundColor"],
            transitionDuration: 500,
          },
        ]}
      />

      <Button
        onPress={() => setIsToggle(!isToggled)}
        title="Click to Stretch"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  box: {
    height: 120,
    width: 120,
    marginVertical: 64,
    backgroundColor: "orange",
  },
});

export default StretchView;
