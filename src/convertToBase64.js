import axios from "axios";

export const convertToBase64 = (file) => {
    return new Promise((resolve,reject) => {
        if (!(file instanceof Blob)) {
            reject(new TypeError("A feltöltött elem nem érvényes fájl."))
            return
        }

        const reader = new FileReader();
        reader.readAsDataURL(file)
        reader.onload = () => resolve(reader.result)
        reader.onerror = (error) => reject(error)
    })
};

const API_URL = "http://localhost:5000/api";

export const uploadImage = async(file) => {
    const base64 = await convertToBase64(file);
    const rs = await axios.post(API_URL+"/upload",{image : base64})
    return rs.data;//{msg,url,public_id}
}