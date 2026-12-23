import { app }
from "./firebase-config.js";

import {
getFirestore,
collection,
getDocs
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const db =
getFirestore(app);

const container =
document.getElementById(
"notesContainer"
);

const searchInput =
document.getElementById(
"searchInput"
);

const subjectFilter =
document.getElementById(
"subjectFilter"
);

let notes=[];

async function loadNotes(){

const snapshot =
await getDocs(
collection(db,"notes")
);

notes=[];

snapshot.forEach(doc=>{

notes.push({
id:doc.id,
...doc.data()
});

});

displayNotes(notes);

}

function displayNotes(data){

container.innerHTML="";

data.forEach(note=>{

container.innerHTML +=

`
<div class="note-card">

<h3>${note.title}</h3>

<p>
Subject:
${note.subject}
</p>

<a
href="${note.fileURL}"
target="_blank"
class="download-btn">

Download

</a>

<div class="rating">

<span class="star">⭐</span>
<span class="star">⭐</span>
<span class="star">⭐</span>
<span class="star">⭐</span>
<span class="star">⭐</span>

</div>

</div>
`;

});

}

searchInput.addEventListener(
"input",
filterNotes
);

subjectFilter.addEventListener(
"change",
filterNotes
);

function filterNotes(){

const search =
searchInput.value
.toLowerCase();

const subject =
subjectFilter.value;

const filtered =
notes.filter(note=>{

const matchTitle =
note.title
.toLowerCase()
.includes(search);

const matchSubject =
subject==="all"
||
note.subject===subject;

return matchTitle
&&
matchSubject;

});

displayNotes(filtered);

}

loadNotes();

/* Dark Mode */

document
.getElementById(
"darkModeBtn"
)
.addEventListener(
"click",
()=>{

document.body
.classList
.toggle("dark");

});