// declare variables
const usern = "ljthecoolest";
const pword = "bonnieandalexa";

// add the function
function loginFunction() {
    let userNameInput = document.getElementById("Username").value;
    let passCodeInput = document.getElementById("Password").value;
    let fb = document.getElementById("fb");

// text by using if-them-else
if (usern === userNameInput && pword === passCodeInput) {
// feedback if username and password are correct
window.alert("Welcome " + userNameInput + "!");
fb.innerHTML = "Access granted";
        
} else if (userNameInput === "" || passCodeInput === "") {

window.alert("Please input details");
fb.innerHTML = "Fields are empty";

} else {

window.alert("Incorrect username and/or password");
fb.innerHTML = "Access denied";
    }
}

function clearFback() {
    document.getElementById("fb").innerHTML = "";
}