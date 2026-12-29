import { Directory, File, Paths } from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';

import type { BuiltInPhoto, Machine } from '@/features/gym/types/gym';
import { newID } from '@/features/gym/utils/ids';

export const BUILT_IN_PHOTOS: Record<BuiltInPhoto, number> = {
  treadmill: require('@/assets/images/machines/treadmill.jpg'),
  bike: require('@/assets/images/machines/bike.jpg'),
  track: require('@/assets/images/machines/track.jpg'),
  legpress: require('@/assets/images/machines/legpress.jpg'),
  chestpress: require('@/assets/images/machines/chestpress.jpg'),
};

export function machinePhoto(machine: Machine): number | { uri: string } | null {
  if (machine.photo) return { uri: machine.photo };
  if (machine.builtInPhoto) return BUILT_IN_PHOTOS[machine.builtInPhoto];
  return null;
}

function photoDir(): Directory {
  const dir = new Directory(Paths.document, 'photos');
  if (!dir.exists) dir.create({ idempotent: true });
  return dir;
}

async function keepCopy(result: ImagePicker.ImagePickerResult): Promise<string | null> {
  if (result.canceled || !result.assets[0]) return null;
  const source = new File(result.assets[0].uri);
  const target = new File(photoDir(), `${newID()}.jpg`);
  await source.copy(target);
  return target.uri;
}

/** Opens the photo library and keeps a private copy of the chosen photo on this phone. */
export async function pickPhoto(aspect: [number, number] = [3, 2]): Promise<string | null> {
  const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect, quality: 0.7 });
  return keepCopy(result);
}

/** Opens the camera and keeps a private copy of the photo on this phone. */
export async function takePhoto(aspect: [number, number] = [3, 2]): Promise<string | null> {
  const permission = await ImagePicker.requestCameraPermissionsAsync();
  if (!permission.granted) return null;
  const result = await ImagePicker.launchCameraAsync({ mediaTypes: ['images'], allowsEditing: true, aspect, quality: 0.7 });
  return keepCopy(result);
}

export function deletePhoto(uri?: string): void {
  if (!uri) return;
  try {
    const file = new File(uri);
    if (file.exists) file.delete();
  } catch {
    // Already gone.
  }
}

export function deleteAllPhotos(): void {
  const dir = new Directory(Paths.document, 'photos');
  if (dir.exists) dir.delete();
}
