import { Ionicons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import React, { useCallback, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  ListRenderItem,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { LabelModal } from "@/components/LabelModal";
import { PhotoItem } from "@/components/PhotoItem";
import { useFieldCapture } from "@/hooks/useFieldCapture";
import { CapturedPhoto } from "@/types/CapturedPhoto";

export default function FieldCaptureScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const { photos, handleSave, handleDelete } = useFieldCapture();

  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);
  const [tempPhoto, setTempPhoto] = useState<{
    uri: string;
    capturedAt: string;
  } | null>(null);

  const cameraRef = useRef<CameraView>(null);

  const takePicture = async () => {
    if (!cameraRef.current || isCapturing) return;

    try {
      setIsCapturing(true);
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
      });

      const capturedAt = new Date().toISOString();

      if (photo?.uri) {
        setTempPhoto({ uri: photo.uri, capturedAt });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsCapturing(false);
    }
  };

  const onModalSave = useCallback(
    async (label: string) => {
      if (tempPhoto) {
        await handleSave(tempPhoto.uri, label, tempPhoto.capturedAt);
        setTempPhoto(null);
        setIsCameraActive(false);
      }
    },
    [tempPhoto, handleSave],
  );

  const onModalCancel = useCallback(() => {
    setTempPhoto(null);
  }, []);

  // Fixed TS Error: Using ListRenderItem type for FlatList compatibility
  const renderItem: ListRenderItem<CapturedPhoto> = useCallback(
    ({ item }) => <PhotoItem item={item} onDelete={handleDelete} />,
    [handleDelete],
  );

  if (!permission) return <View style={styles.centered} />;

  if (!permission.granted) {
    return (
      <View style={styles.centered}>
        <Ionicons name="lock-closed" size={48} color="#8E8E93" />
        <Text style={styles.permissionText}>
          Camera access is required for inspections.
        </Text>
        <TouchableOpacity style={styles.primaryBtn} onPress={requestPermission}>
          <Text style={styles.primaryBtnText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.cameraSection}>
        {isCameraActive ? (
          <CameraView style={styles.camera} ref={cameraRef}>
            <View style={styles.cameraOverlay}>
              <TouchableOpacity
                style={styles.closeBtn}
                onPress={() => setIsCameraActive(false)}
              >
                <Ionicons name="close" size={28} color="white" />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.captureBtn}
                onPress={takePicture}
                disabled={isCapturing}
              >
                {isCapturing ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <View style={styles.captureBtnInner} />
                )}
              </TouchableOpacity>
            </View>
          </CameraView>
        ) : (
          <TouchableOpacity
            style={styles.cameraPlaceholder}
            onPress={() => setIsCameraActive(true)}
          >
            <View style={styles.iconCircle}>
              <Ionicons name="camera" size={32} color="#007AFF" />
            </View>
            <Text style={styles.placeholderText}>
              Tap to Start Photo Capture
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.listSection}>
        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>Captured Evidence</Text>
          <Text style={styles.listCount}>{photos.length} photos</Text>
        </View>

        <FlatList
          data={photos}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContent}
          removeClippedSubviews={true}
          initialNumToRender={10}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="images-outline" size={48} color="#C7C7CC" />
              <Text style={styles.emptyText}>No evidence captured yet.</Text>
            </View>
          }
        />
      </View>

      <LabelModal
        isVisible={!!tempPhoto}
        onSave={onModalSave}
        onCancel={onModalCancel}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2F7",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  cameraSection: {
    height: "40%",
    backgroundColor: "#000",
  },
  camera: {
    flex: 1,
  },
  cameraPlaceholder: {
    flex: 1,
    backgroundColor: "#E5E5EA",
    justifyContent: "center",
    alignItems: "center",
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  placeholderText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#007AFF",
  },
  cameraOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    paddingBottom: 30,
  },
  captureBtn: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 4,
    borderColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  captureBtnInner: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },
  closeBtn: {
    position: "absolute",
    top: 20,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  listSection: {
    flex: 1,
  },
  listHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#C6C6C8",
  },
  listTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#1C1C1E",
  },
  listCount: {
    fontSize: 14,
    color: "#8E8E93",
  },
  listContent: {
    padding: 16,
  },
  emptyContainer: {
    alignItems: "center",
    marginTop: 60,
  },
  emptyText: {
    marginTop: 12,
    fontSize: 16,
    color: "#8E8E93",
  },
  permissionText: {
    fontSize: 16,
    color: "#3A3A3C",
    textAlign: "center",
    marginTop: 16,
    marginBottom: 24,
  },
  primaryBtn: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  primaryBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
