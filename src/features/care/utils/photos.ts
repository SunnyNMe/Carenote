import { Asset } from 'expo-asset';
import { Directory, File, Paths } from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';

import { newID } from '@/features/care/utils/ids';

export const SEED_PHOTOS: Record<string, number> = {
  'seed:ethan': require('@/assets/images/art/ethan.png'),
  'seed:lily': require('@/assets/images/art/lily.png'),
  'seed:noah': require('@/assets/images/art/noah.png'),
};

export function photoSource(uri?: string): number | { uri: string } | null {
  if (!uri) return null;
  if (SEED_PHOTOS[uri]) return SEED_PHOTOS[uri];
  return { uri };
}

function photoDir(): Directory {
  const dir = new Directory(Paths.document, 'photos');
  if (!dir.exists) dir.create({ idempotent: true });
  return dir;
}

/** Opens the photo library and keeps a private copy of the chosen photo on this device. */
export async function pickPhoto(): Promise<string | null> {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.7,
  });
  if (result.canceled || !result.assets[0]) return null;
  const source = new File(result.assets[0].uri);
  const target = new File(photoDir(), `${newID()}.jpg`);
  await source.copy(target);
  return target.uri;
}

export function deleteAllPhotos(): void {
  const dir = new Directory(Paths.document, 'photos');
  if (dir.exists) dir.delete();
}

export async function photoDataURI(uri?: string): Promise<string | null> {
  if (!uri) return null;
  try {
    if (SEED_PHOTOS[uri]) {
      const asset = await Asset.fromModule(SEED_PHOTOS[uri]).downloadAsync();
      if (!asset.localUri) return null;
      return `data:image/png;base64,${await new File(asset.localUri).base64()}`;
    }
    return `data:image/jpeg;base64,${await new File(uri).base64()}`;
  } catch {
    return null;
  }
}
