import { CapturedPhoto } from "@/types/CapturedPhoto";
import { Ionicons } from "@expo/vector-icons";
import { format } from "date-fns";
import React, { memo } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Props {
  item: CapturedPhoto;
  onDelete: (id: number) => void;
}

export const PhotoItem = memo(({ item, onDelete }: Props) => {
  const formattedDate = format(new Date(item.capturedAt), "dd/MM/yyyy HH:mm");

  return (
    <View style={styles.container}>
      <Image source={{ uri: item.uri }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.label} numberOfLines={1}>
          {item.label}
        </Text>
        <Text style={styles.date}>{formattedDate}</Text>
      </View>
      <TouchableOpacity
        onPress={() => onDelete(item.id)}
        style={styles.delete}
        accessibilityLabel="Delete Photo"
        accessibilityRole="button"
        hitSlop={{ top: 6, right: 6, bottom: 6, left: 6 }}
      >
        <Ionicons name="trash-outline" size={22} color="#FF3B30" />
      </TouchableOpacity>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 8,
  },
  image: {
    width: 56,
    height: 56,
    borderRadius: 6,
    backgroundColor: "#f0f0f0",
  },
  info: {
    flex: 1,
    marginLeft: 10,
    justifyContent: "center",
  },
  label: {
    fontSize: 16,
    color: "#222",
  },
  date: {
    fontSize: 12,
    color: "#888",
    marginTop: 2,
  },
  delete: {
    padding: 6,
  },
});
