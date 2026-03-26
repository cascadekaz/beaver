// // Import the functions you need from the SDKs you need
// import exp from "constants";
// import { initializeApp } from "firebase/app";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries
// import { getAuth, //
//     signInWithPopup, 
//     GoogleAuthProvider, 
//     onAuthStateChanged, //help us detect if the user is signed in or out 
//     User
// } from "firebase/auth";
// import { runInContext } from "vm";

// // Your web app's Firebase configuration
// const firebaseConfig = {
//     apiKey: "AIzaSyB8s0MgZ1nDC9wDkla16mr11rnbLulVcpQ",
//     authDomain: "beaver-in.firebaseapp.com",
//     projectId: "beaver-in",
//     appId: "1:980060234841:web:b7aa044bed493a12ebfd48"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);

// const auth = getAuth(app)

// /**
//  * Signs the user in with a Google popup. 
//  * @returns A promise that resolves with the user's credentials
//  */
// export function signInWithGoogle(){
//     return signInWithPopup(auth,new GoogleAuthProvider());
// }

// /**
//  * Sign the user out. 
//  * @returns A promise that resolves when the user is signed out. 
//  * 
//  */
// export function signOut(){
//     return auth.signOut();
// }

// /**
//  * Trigger a callback when a user auth state changes
//  * @returns A function to unsubscribe callback. 
//  */
// export function onAuthStateChangedHelper(callback:(user:User | null)=> void){
//     return onAuthStateChanged(auth, callback);

// }

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { 
    getAuth, 
    signInWithPopup, 
    GoogleAuthProvider,  
    onAuthStateChanged,
    User
} from "firebase/auth";
import { getFunctions } from "firebase/functions";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyB8s0MgZ1nDC9wDkla16mr11rnbLulVcpQ",
    authDomain: "beaver-in.firebaseapp.com",
    projectId: "beaver-in",
    appId: "1:980060234841:web:b7aa044bed493a12ebfd48"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth
const auth = getAuth(app);

const region = "us-central1";
export const functions = getFunctions(app, region);

/**
 * Signs the user in with a Google popup
 * @returns A promise that resolves with the user's credentials
 */
export function signInWithGoogle() {
    return signInWithPopup(auth, new GoogleAuthProvider());
}

/**
 * Signs the user out.
 * @returns A promise that resolves when the user is signed out.
 */
export function signOut() {
    return auth.signOut();
}

/**
 * Trigger a callback when user auth state changes.
 * @returns A function to unsubscribe callback.
 */
export function onAuthStateChangedHelper(callback: (user: User | null) => void) {
    return onAuthStateChanged(auth, callback);
}
