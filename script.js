document.querySelector(".search-box button")
.addEventListener("click", () => {

const search =
document.querySelector(".search-box input").value;

if(search === ""){
alert("Please enter a subject name.");
}
else{
alert("Searching for: " + search);
}

});