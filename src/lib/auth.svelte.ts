import { getAuth, getRedirectResult, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, type User } from "firebase/auth";
import { app } from "./firebase";

class AuthState {
    #user = $state<User | null | undefined>(undefined);
    #auth = getAuth(app);
    
    constructor() {
        onAuthStateChanged(this.#auth, (user) => {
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
        signInWithEmailAndPassword(this.#auth, username, password);
    }

    logout() {
        signOut(this.#auth);
    }

    async loginWithGoogle() {
        const provider = new GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });
        await signInWithPopup(this.#auth, provider);
    }
    
}

export const authService = new AuthState();