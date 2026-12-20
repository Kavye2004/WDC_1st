const passwordInput = document.getElementById('passwordInput');
const toggleBtn = document.getElementById('togglePassword');
const eyeOpen = document.getElementById('eyeOpen');
const eyeClosed = document.getElementById('eyeClosed');
import { jwtDecode } from "https://cdn.jsdelivr.net/npm/jwt-decode@4.0.0/+esm"; // to require this module -> require("jwt-decode") => Aap kr sakte ho but voh sab Node.js ke func. hain => You can make the browser use that function .... by : 

// In index.js :
// app.use("/jwt-decode", express.static(path.join(__dirname, "node_modules/jwt-decode/build/esm")));

// In index.ejs :
// <script type="module" src="/script.js"></script>

// In script.js :
// import { jwtDecode } from "/jwt-decode/index.js";
toggleBtn.addEventListener('click', () => {
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    eyeOpen.style.display = isPassword ? 'none' : 'block';
    eyeClosed.style.display = isPassword ? 'block' : 'none';
    toggleBtn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
});

// Google sign in button
window.addEventListener("load", () => {
    google.accounts.id.initialize({
        client_id: "1017000898609-pn1jtae44g62u8vt11asru1d50gtfi10.apps.googleusercontent.com",
        callback: handleCredentialResponse
    });
    google.accounts.id.renderButton(
        document.getElementById("googleButton"),
        {
            theme: "outline",
            size: "large",
            shape: "rectangular",
            text: "continue_with"
        }
    );
});
function handleCredentialResponse(res) { 
if (res.credential) {
        console.log(res.credential); // will print the credentials in browser's console .... jwt-encoded string
        // now decoding the jwt-encoded string
        const user = jwtDecode(res.credential);
        console.log(user);
        console.log(Object.keys(user));
        console.log(user.sub);
        //email
        console.log(user.email);
        console.log(user.email_verified);
        //profile
        console.log(user.name);
        console.log(user.given_name);
        console.log(user.family_name);
        console.log(user.picture);
        console.log("Google credential received");
    }
}