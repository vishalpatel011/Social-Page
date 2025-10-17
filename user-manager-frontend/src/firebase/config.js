import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyC7YwTinwai9MEsjKkRbyINOqwT2UQASyM",
  authDomain: "indiabuys-4d887.firebaseapp.com",
  projectId: "indiabuys-4d887",
  storageBucket: "indiabuys-4d887.appspot.com",
  messagingSenderId: "382942431481",
  appId: "1:382942431481:web:c9b8d0b80ab309f335fa28"
};

const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);

export const uploadFileToFirebase = async (file, folderPath = 'user-photos') => {
  const timestamp = Date.now();
  const fileName = `${timestamp}_${file.name}`;
  const storageRef = ref(storage, `${folderPath}/${fileName}`);
  
  const snapshot = await uploadBytes(storageRef, file);
  return await getDownloadURL(snapshot.ref);
};


