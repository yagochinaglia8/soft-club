/** Day photos are kept only on the device (IndexedDB). Nothing is uploaded. */
export type DayPhoto = { id: string; date: string; program: string; tag: string; blob: Blob };
const DB = "softclub-photos";
const STORE = "photos";

function open(): Promise<IDBDatabase> {
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE, { keyPath: "id" });
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}

export async function savePhoto(p: DayPhoto) {
  const db = await open();
  await new Promise<void>((res, rej) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put(p);
    tx.oncomplete = () => res();
    tx.onerror = () => rej(tx.error);
  });
}

export async function listPhotos(): Promise<DayPhoto[]> {
  try {
    const db = await open();
    return await new Promise((res, rej) => {
      const r = db.transaction(STORE).objectStore(STORE).getAll();
      r.onsuccess = () => res((r.result as DayPhoto[]).sort((a, b) => b.id.localeCompare(a.id)));
      r.onerror = () => rej(r.error);
    });
  } catch {
    return [];
  }
}

export async function clearPhotos() {
  try {
    indexedDB.deleteDatabase(DB);
  } catch {
    /* ignore */
  }
}
