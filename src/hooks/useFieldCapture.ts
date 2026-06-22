import { useCallback, useEffect, useState } from "react";
import { DBService } from "../services/db.service";
import { CapturedPhoto } from "../types/CapturedPhoto";

export const useFieldCapture = () => {
  const [photos, setPhotos] = useState<CapturedPhoto[]>([]);

  const loadPhotos = useCallback(async () => {
    const data = await DBService.getAll();
    setPhotos(data);
  }, []);

  useEffect(() => {
    DBService.init().then(loadPhotos);
  }, [loadPhotos]);

  const handleSave = async (uri: string, label: string, timestamp: string) => {
    await DBService.save(uri, label, timestamp);
    await loadPhotos();
  };

  const handleDelete = useCallback(
    async (id: number) => {
      await DBService.delete(id);
      await loadPhotos();
    },
    [loadPhotos],
  );

  return { photos, handleSave, handleDelete };
};
