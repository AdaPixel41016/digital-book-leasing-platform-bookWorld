import { db } from "./firebase";
import { collection, onSnapshot } from "firebase/firestore";

const unsubscribe = onSnapshot(collection(db, "books"), (snapshot) => {
    console.log(snapshot.docs.map(doc => doc.data()));
});
