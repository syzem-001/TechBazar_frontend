import { addDoc, collection, doc, getDoc, getDocs, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "./firebase";

export const getCategories = async() => {
    try {
        const result = await getDocs(collection(db,"categories"))
        if(!result.empty){
            const categList = result.docs.map((doc) => ({id : doc.id,...doc.data()}))
            return categList
        }
    } catch (error) {
        console.log(error);
        
    }
}

export const SaveUsers = async(user) => {
    try {
        const userRef = doc(db,"users",user.uid)
        const userDoc = await getDoc(userRef)
        if(!userDoc.exists()){
            await setDoc(doc(db,"users",user.uid),{
            name: user.displayName ?? '',
            email: user.email ?? null,
            photoURL: user.photoURL ?? null,
            role : "user",
            createdAt : serverTimestamp()
            });
        }
        return true
        
    } catch (error) {
        console.log(error.message)
    }
}


export const getConditions = async() => {

    try {
        const result = await getDocs(collection(db,"conditions"))
        if(!result.empty){
            const CondList = result.docs.map((doc) => ({id : doc.id,...doc.data()}))
            return CondList
        }
    } catch (error) {
        console.log(error);
        
    }
}

export const addProduct = async(product) => {
    try {
        const  docRef = await addDoc(collection(db,"products"), {...product,createdAt:serverTimestamp()})
        return docRef 
    } catch (error) {
        console.log(error.message);
        
    }
}


export const getProducts = async() => {
    try {
        const result = await getDocs(collection(db,"products"))
        if(!result.empty){
            const productList = result.docs.map((doc) => ({id : doc.id,...doc.data()}))
            return productList
        }
    } catch (error) {
        console.log(error);
        
    }
}

