import { app }
from "./firebase-config.js";

import {
getAuth,
signOut
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const auth = getAuth(app);

document
.getElementById("logoutBtn")
.addEventListener("click",()=>{

signOut(auth)

.then(()=>{

alert("Logged Out");

window.location =
"login.html";

})

.catch(error=>{

alert(error.message);

});

});