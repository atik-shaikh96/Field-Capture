import React, { useState } from "react";
import { Button, Modal, StyleSheet, Text, TextInput, View } from "react-native";
import { LabelModalPropsType } from "./types";

export const LabelModal = ({
  isVisible,
  onSave,
  onCancel,
}: LabelModalPropsType) => {
  const [label, setLabel] = useState("");

  const handleSave = () => {
    const trimmed = label.trim();
    if (trimmed) {
      onSave(trimmed);
      setLabel("");
    }
  };

  return (
    <Modal visible={isVisible} transparent>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Photo Label</Text>
          <TextInput
            style={styles.input}
            placeholder="Photo description"
            value={label}
            onChangeText={setLabel}
            autoFocus
          />
          <View style={styles.buttonRow}>
            <Button title="Cancel" onPress={onCancel} color="#aaa" />
            <Button
              title="Save"
              onPress={handleSave}
              disabled={!label.trim()}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 20,
  },
  container: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 16,
  },
  title: {
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 12,
    textAlign: "center",
  },
  input: {
    backgroundColor: "#eee",
    borderRadius: 6,
    padding: 10,
    fontSize: 16,
    marginBottom: 16,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
