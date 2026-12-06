const databaseName = "heritia-media-v1";
const storeName = "avatars";

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(databaseName, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(storeName);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(new Error("Le stockage de la photo est indisponible sur cet appareil."));
  });
}

function transact<T>(mode: IDBTransactionMode, run: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return openDatabase().then(database => new Promise<T>((resolve, reject) => {
    const transaction = database.transaction(storeName, mode);
    const request = run(transaction.objectStore(storeName));
    transaction.oncomplete = () => { database.close(); resolve(request.result); };
    transaction.onerror = () => { database.close(); reject(new Error("La photo n'a pas pu être enregistrée.")); };
    transaction.onabort = () => { database.close(); reject(new Error("L'enregistrement de la photo a été interrompu.")); };
  }));
}

async function prepareImage(file: File): Promise<Blob> {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) throw new Error("Choisissez une image JPG, PNG ou WebP.");
  if (file.size > 3 * 1024 * 1024) throw new Error("La photo ne doit pas dépasser 3 Mo.");
  let bitmap: ImageBitmap;
  try { bitmap = await createImageBitmap(file); }
  catch { throw new Error("Le fichier sélectionné n'est pas une image valide."); }
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) { bitmap.close(); throw new Error("La préparation de la photo est indisponible."); }
  const crop = Math.min(bitmap.width, bitmap.height);
  context.drawImage(bitmap, (bitmap.width - crop) / 2, (bitmap.height - crop) / 2, crop, crop, 0, 0, size, size);
  bitmap.close();
  const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob(result => result ? resolve(result) : reject(new Error("La photo n'a pas pu être préparée.")), "image/webp", 0.85));
  if (blob.size > 512 * 1024) throw new Error("La photo compressée reste trop volumineuse.");
  return blob;
}

// IndexedDB garde la photo hors du stockage JSON du profil. Une API pourra fournir une URL à la place.
export const avatarService = {
  prepare: prepareImage,
  get: (id: string) => transact<Blob | undefined>("readonly", store => store.get(id)),
  save: (id: string, blob: Blob) => transact<IDBValidKey>("readwrite", store => store.put(blob, id)),
  remove: (id: string) => transact<undefined>("readwrite", store => store.delete(id)),
};
