import { app }
from "./firebase-config.js";

import {
getFirestore,
collection,
getDocs,
deleteDoc,
doc
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const db = getFirestore(app);

const container =
document.getElementById(
"notesContainer"
);

async function loadNotes(){

const snapshot =
await getDocs(
collection(db,"notes")
);

container.innerHTML="";

snapshot.forEach((note)=>{

const data =
note.data();

container.innerHTML +=

`
<div class="note-card">

<h3>${data.title}</h3>

<p>${data.subject}</p>

<a href="${data.fileURL}"
target="_blank">

Download

</a>

<button
class="delete-btn"
onclick="deleteNote('${note.id}')">

Delete

</button>

</div>
`;

});

}

window.deleteNote =
async(id)=>{

await deleteDoc(
doc(db,"notes",id)
);

loadNotes();

};

loadNotes();