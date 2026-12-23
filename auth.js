import { app }
from "./firebase-config.js";

import {
getAuth,
createUserWithEmailAndPassword,
signInWithEmailAndPassword
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const auth = getAuth(app);

/* Sign Up */

const signupForm =
document.getElementById("signupForm");

if(signupForm){

signupForm.addEventListener(
"submit",
(e)=>{

e.preventDefault();

const email =
document.getElementById(
"signupEmail"
).value;

const password =
document.getElementById(
"signupPassword"
).value;

createUserWithEmailAndPassword(
auth,
email,
password
)

.then(()=>{

alert(
"Account Created Successfully"
);

window.location =
"login.html";

})

.catch(error=>{

alert(error.message);

});

});
}

/* Login */

const loginForm =
document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener(
"submit",
(e)=>{

e.preventDefault();

const email =
document.getElementById(
"loginEmail"
).value;

const password =
document.getElementById(
"loginPassword"
).value;

signInWithEmailAndPassword(
auth,
email,
password
)

.then(()=>{

alert("Login Successful");

window.location =
"dashboard.html";

})

.catch(error=>{

alert(error.message);

});

});
}

window.toggleLoginPassword =
function(){

let pass =
document.getElementById(
"loginPassword"
);

pass.type =
pass.type==="password"
?
"text"
:
"password";
}

window.toggleSignupPassword =
function(){

let pass =
document.getElementById(
"signupPassword"
);

pass.type =
pass.type==="password"
?
"text"
:
"password";
}