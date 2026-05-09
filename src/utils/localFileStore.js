const DB_NAME = 'daybook-local-files'
const DB_VERSION = 1
const STORE_NAME = 'files'

function openLocalFileDb() {
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, DB_VERSION)

    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME)
      }
    }

    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

function runFileTransaction(mode, action) {
  return openLocalFileDb().then(db => new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, mode)
    const store = transaction.objectStore(STORE_NAME)
    const request = action(store)

    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
    transaction.oncomplete = () => db.close()
    transaction.onerror = () => {
      db.close()
      reject(transaction.error)
    }
    transaction.onabort = () => {
      db.close()
      reject(transaction.error)
    }
  }))
}

export function saveLocalFile(storageKey, file) {
  return runFileTransaction('readwrite', store => store.put(file, storageKey))
}

export function getLocalFile(storageKey) {
  return runFileTransaction('readonly', store => store.get(storageKey))
}

export function deleteLocalFile(storageKey) {
  return runFileTransaction('readwrite', store => store.delete(storageKey))
}
