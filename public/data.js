//IndexedDB
DB_VERSION = 2

const idbSaveNote = (data) => {
    const request = indexedDB.open("postit", DB_VERSION);

    request.onupgradeneeded = function (event) {
        let db = event.target.result;
        let objectStore = db.createObjectStore("notes", { keyPath: "id", autoIncrement: true })
    };

    request.onsuccess = (event) => {
        let db = event.target.result;
        let transaction = db.transaction("notes", "readwrite")
        let objectStore = transaction.objectStore("notes");
        objectStore.add(data);
    }

    request.onerror = (event) => {
        console.error("Could not open local db", event.target.error);
    };
}

const idbGetAll = () => {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open("postit", DB_VERSION);

        request.onupgradeneeded = function (event) {
            let db = event.target.result;
            let objectStore = db.createObjectStore("notes", { keyPath: "id", autoIncrement: true })
        };

        request.onsuccess = (event) => {
            let db = event.target.result;
            let transaction = db.transaction("notes", "readwrite");
            let objectStore = transaction.objectStore("notes");
            let getAllReq = objectStore.getAll();

            getAllReq.onsuccess = () => resolve(getAllReq.result);
            getAllReq.onerror = () => reject(getAllReq.error);
        };

        request.onerror = (event) => reject(event.target.error);
    });
};

const idbDelete = (id) => {
    const request = indexedDB.open("postit", DB_VERSION);

    request.onupgradeneeded = function (event) {
        let db = event.target.result;
        let objectStore = db.createObjectStore("notes", { keyPath: "id", autoIncrement: true })
    };  

    request.onsuccess = (event) => {
        let db = event.target.result;
        let transaction = db.transaction("notes", "readwrite")
        let objectStore = transaction.objectStore("notes");
        objectStore.delete(id);
    }

    request.onerror = (event) => {
        console.error("Could not open local db", event.target.error);
    };
}