import React from "react";
import Colors from "../../theme/colors";
import Spacing from "../../theme/spacing";
import Radius from "../../theme/radius";
import Typography from "../../theme/typography";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
} from "react-native";

type ButtonProps = {
  title: string;
  onPress?: () => void;
};

export default function Button({
  title,
  onPress,
}: ButtonProps) {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={styles.text}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    borderRadius: Radius.lg,
    alignItems: "center",
  },

  text: {
    color: Colors.white,
    fontSize: Typography.button,
    fontWeight: "600",
  },
});