# IndexedDB Reference

## Initialization boilerplate

```js
let db;
const DB_NAME = 'MyAppDB';
const DB_VER  = 1; // bump when schema changes

function initDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VER);

    req.onupgradeneeded = e => {
      const d = e.target.result;

      // Example store with index
      if (!d.objectStoreNames.contains('items')) {
        const store = d.createObjectStore('items', { keyPath: 'id', autoIncrement: true });
        store.createIndex('categoryId', 'categoryId', { unique: false });
        store.createIndex('name', 'name', { unique: false });
      }
    };

    req.onsuccess = e => { db = e.target.result; resolve(); };
    req.onerror   = e => reject(e.target.error);
  });
}
```

## Version migration pattern

```js
req.onupgradeneeded = e => {
  const d = e.target.result;
  const oldVersion = e.oldVersion;

  if (oldVersion < 1) {
    // initial schema
    d.createObjectStore('users', { keyPath: 'id', autoIncrement: true });
  }
  if (oldVersion < 2) {
    // add sessions store in v2
    const ss = d.createObjectStore('sessions', { keyPath: 'id', autoIncrement: true });
    ss.createIndex('userId', 'userId');
  }
  if (oldVersion < 3) {
    // add index to existing store (must use e.target.transaction)
    const store = e.target.transaction.objectStore('users');
    store.createIndex('email', 'email', { unique: true });
  }
};
```

## One-liner helpers

```js
const dbGetAll = s       => new Promise((r,j)=>{ const q=db.transaction(s,'readonly').objectStore(s).getAll(); q.onsuccess=()=>r(q.result); q.onerror=j; });
const dbGet    = (s,id)  => new Promise((r,j)=>{ const q=db.transaction(s,'readonly').objectStore(s).get(id); q.onsuccess=()=>r(q.result); q.onerror=j; });
const dbAdd    = (s,d)   => new Promise((r,j)=>{ const q=db.transaction(s,'readwrite').objectStore(s).add(d); q.onsuccess=()=>r(q.result); q.onerror=j; });
const dbPut    = (s,d)   => new Promise((r,j)=>{ const q=db.transaction(s,'readwrite').objectStore(s).put(d); q.onsuccess=()=>r(q.result); q.onerror=j; });
const dbDel    = (s,id)  => new Promise((r,j)=>{ const q=db.transaction(s,'readwrite').objectStore(s).delete(id); q.onsuccess=()=>r(); q.onerror=j; });
const dbClear  = s       => new Promise((r,j)=>{ const q=db.transaction(s,'readwrite').objectStore(s).clear(); q.onsuccess=()=>r(); q.onerror=j; });
const dbByIdx  = (s,i,v) => new Promise((r,j)=>{ const q=db.transaction(s,'readonly').objectStore(s).index(i).getAll(v); q.onsuccess=()=>r(q.result); q.onerror=j; });
const dbCount  = s       => new Promise((r,j)=>{ const q=db.transaction(s,'readonly').objectStore(s).count(); q.onsuccess=()=>r(q.result); q.onerror=j; });
```

## Range queries

```js
// All items where score >= 50
const range = IDBKeyRange.lowerBound(50);
const q = db.transaction('scores','readonly').objectStore('scores').index('score').getAll(range);

// All items between two dates
const range2 = IDBKeyRange.bound('2025-01-01', '2025-12-31');
const q2 = db.transaction('sessions','readonly').objectStore('sessions').index('data').getAll(range2);
```

## Bulk insert (faster than individual dbAdd calls)

```js
async function bulkInsert(storeName, items) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    items.forEach(item => store.put(item));
    tx.oncomplete = resolve;
    tx.onerror = e => reject(e.target.error);
  });
}
```

## Multi-store transaction

```js
async function transferItem(fromId) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(['pending', 'completed'], 'readwrite');
    const pending   = tx.objectStore('pending');
    const completed = tx.objectStore('completed');
    const getReq = pending.get(fromId);
    getReq.onsuccess = () => {
      const item = getReq.result;
      if (!item) return;
      pending.delete(fromId);
      completed.add({ ...item, completedAt: new Date().toISOString() });
    };
    tx.oncomplete = resolve;
    tx.onerror = e => reject(e.target.error);
  });
}
```

## Full export / import

```js
async function exportAll(storeNames) {
  const data = { exportedAt: new Date().toISOString(), version: DB_VER };
  for (const name of storeNames) data[name] = await dbGetAll(name);
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `backup-${new Date().toISOString().slice(0,10)}.json`;
  a.click();
}

async function importAll(file, storeNames) {
  const text  = await file.text();
  const data  = JSON.parse(text);
  for (const name of storeNames) {
    await dbClear(name);
    if (data[name]) for (const item of data[name]) await dbPut(name, item);
  }
}
```

## Two-file shared DB

When splitting admin/student into separate HTML files:

```js
// BOTH files must have identical:
const DB_NAME = 'SharedAppDB';  // exact same string
const DB_VER  = 3;              // exact same number

// AND identical onupgradeneeded body
// They will open the same IndexedDB and see each other's data
```

## Gotchas

- `dbGet` returns `undefined` (not null) when key not found — always check `if (result)`
- Incrementing `DB_VER` without handling `onupgradeneeded` will block the DB open
- `dbAdd` fails if the record has an `id` field and that id already exists — use `dbPut` to upsert
- IndexedDB is per-origin — `file:///` is its own origin, same for `http://localhost:3000`
- Clearing browser site data wipes IndexedDB — always have an export feature
- Indexes must be created inside `onupgradeneeded`, never outside
