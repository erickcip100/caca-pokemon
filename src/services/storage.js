import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@caca-pokemon:capturas';

export async function getCaptures() {
  const json = await AsyncStorage.getItem(KEY);
  return json ? JSON.parse(json) : [];
}

export async function saveCapture(capture) {
  const list = await getCaptures();
  if (list.some((item) => item.captureId === capture.captureId)) return;
  await AsyncStorage.setItem(KEY, JSON.stringify([capture, ...list]));
}

export async function removeCapture(captureId) {
  const list = await getCaptures();
  const updated = list.filter((item) => item.captureId !== captureId);
  await AsyncStorage.setItem(KEY, JSON.stringify(updated));
  return updated;
}
