// AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";
import { auth, provider, db } from "../firebase";
import { signInWithPopup } from "firebase/auth";
import {
    doc,
    setDoc,
    getDoc,
    onSnapshot,
    collection,
    query,
    where
} from "firebase/firestore";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const [walletBalance, setWalletBalance] = useState(0);
    const [leasedBooks, setLeasedBooks] = useState([]);
    const [cart, setCart] = useState([]);

    useEffect(() => {
        let unsubscribeUser = () => { };
        let unsubscribeLeases = () => { };

        const unsubscribeAuth = auth.onAuthStateChanged(async (currentUser) => {
            setUser(currentUser);

            if (currentUser) {
                // Reference to the user's Firestore document
                const userRef = doc(db, "users", currentUser.uid);
                const userSnap = await getDoc(userRef);

                // If user doc doesn't exist, create it
                if (!userSnap.exists()) {
                    await setDoc(userRef, {
                        displayName: currentUser.displayName,
                        email: currentUser.email,
                        walletBalance: 500, // default balance
                        createdAt: new Date().toISOString(),
                    });
                }

                // Real-time wallet updates
                unsubscribeUser = onSnapshot(userRef, (docSnap) => {
                    if (docSnap.exists()) setWalletBalance(docSnap.data().walletBalance);
                });

                // Real-time leased books for THIS user only
                const leasesQuery = query(
                    collection(db, "leases"),
                    where("userId", "==", currentUser.uid)
                );

                unsubscribeLeases = onSnapshot(leasesQuery, (snapshot) => {
                    const userLeases = snapshot.docs.map((doc) => ({
                        id: doc.id,
                        ...doc.data(),
                    }));
                    setLeasedBooks(userLeases);
                });
            }

            setLoading(false); // auth check finished
        });

        return () => {
            unsubscribeAuth();
            unsubscribeUser();
            unsubscribeLeases();
        };
    }, []);

    // Login with Google
    const loginWithGoogle = async () => {
        const result = await signInWithPopup(auth, provider);
        const loggedInUser = result.user;

        const userRef = doc(db, "users", loggedInUser.uid);
        const userSnap = await getDoc(userRef);
        if (!userSnap.exists()) {
            await setDoc(userRef, {
                displayName: loggedInUser.displayName,
                email: loggedInUser.email,
                walletBalance: 500,
                createdAt: new Date().toISOString(),
            });
        }

        setUser(loggedInUser);
        return loggedInUser;
    };

    // Logout function
    const logout = async () => {
        await auth.signOut();
        setUser(null);
        setWalletBalance(0);
        setLeasedBooks([]);
        setCart([]);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                setUser,
                loading,
                walletBalance,
                setWalletBalance,
                leasedBooks,
                setLeasedBooks,
                cart,
                setCart,
                loginWithGoogle,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
