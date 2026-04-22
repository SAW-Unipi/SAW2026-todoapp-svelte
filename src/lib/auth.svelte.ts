import { getAuth, getRedirectResult, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, type User } from "firebase/auth";
import { app, auth } from "./firebase";

class AuthState {
    #user = $state<User | null | undefined>(undefined);
    
    constructor() {
        onAuthStateChanged(auth, (user) => {
            this.#user = user;
        });
    }

    get user() {
        return this.#user;
    }

    get isLoggedIn() {
        return !!this.#user;
    }

    login(username: string, password: string) {
        signInWithEmailAndPassword(auth, username, password);
    }

    logout() {
        signOut(auth);
    }

    async loginWithGoogle() {
        const provider = new GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });
        await signInWithPopup(auth, provider);
    }
    
}

export const authService = new AuthState();