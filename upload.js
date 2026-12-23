import { app } from "./firebase-config.js";

import {
getStorage,
ref,
uploadBytes,
getDownloadURL
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

import {
getFirestore,
collection,
addDoc,
Timestamp
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const storage = getStorage(app);
const db = getFirestore(app);

const uploadForm =
document.getElementById("uploadForm");

uploadForm.addEventListener(
"submit",
async(e)=>{

e.preventDefault();

const title =
document.getElementById("title").value;

const subject =
document.getElementById("subject").value;

const file =
document.getElementById("file").files[0];

const status =
document.getElementById("status");

try{

status.innerHTML =
"Uploading...";

const storageRef =
ref(storage,
`notes/${Date.now()}_${file.name}`);

await uploadBytes(
storageRef,
file
);

const fileURL =
await getDownloadURL(storageRef);

await addDoc(
collection(db,"notes"),
{
title,
subject,
fileURL,
createdAt:
Timestamp.now()
}
);

status.innerHTML =
"✅ Upload Successful";

uploadForm.reset();

}
catch(error){

status.innerHTML =
error.message;

}

});