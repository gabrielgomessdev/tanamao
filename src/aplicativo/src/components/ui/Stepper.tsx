import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

type StepperProps = {
  currentStep: number;
  totalSteps: number;
  onStepPress?: (step: number) => void;
};

export function Stepper({ currentStep, totalSteps, onStepPress }: StepperProps) {
  const steps = Array.from({ length: totalSteps }, (_, index) => index + 1);

  return (
    <View style={styles.container}>
      {steps.map((step, index) => {
        const isActive = step === currentStep;
        const isCompleted = step < currentStep;
        const isLast = index === steps.length - 1;

        return (
          <React.Fragment key={step}>
            <TouchableOpacity
              style={[
                styles.circle,
                isActive || isCompleted
                  ? styles.circleActive
                  : styles.circleInactive,
              ]}
              onPress={() => onStepPress?.(step)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.text,
                  isActive || isCompleted
                    ? styles.textActive
                    : styles.textInactive,
                ]}
              >
                {String(step).padStart(2, "0")}
              </Text>
            </TouchableOpacity>

            {!isLast && (
              <View
                style={[
                  styles.line,
                  isCompleted && styles.lineCompleted,
                ]}
              />
            )}
          </React.Fragment>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
  },

  circle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
  },

  circleActive: {
    backgroundColor: "#F59E0B",
  },

  lineCompleted: {
    backgroundColor: "#F59E0B",
  },

  text: {
    fontSize: 13,
    fontFamily: "Poppins_600SemiBold",
  },

  textActive: {
    color: "#FFFFFF",
  },

  textInactive: {
    color: "#374151",
  },

  circleInactive: {
    backgroundColor: "#D1D5DB",
  },

  line: {
    flex: 1,
    height: 2,
    minWidth: 12,
    marginHorizontal: 8,
    backgroundColor: "#9CA3AF",
  },
});
