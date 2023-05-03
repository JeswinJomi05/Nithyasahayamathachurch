import firebase from 'firebase/compat/app';
import 'firebase/compat/storage';
import 'firebase/compat/firestore';
const firebaseConfig = {
    apiKey: "AIzaSyAxIrX18jruS6HRc8FtwK9BI-1o4Te41jI",
    authDomain: "nithyasahayamatha-church.firebaseapp.com",
    projectId: "nithyasahayamatha-church",
    storageBucket: "nithyasahayamatha-church.appspot.com",
    messagingSenderId: "467582112777",
    appId: "1:467582112777:web:9caff149cc182829f794d8",
    measurementId: "G-YMQ51235NS"
  };

export const Firebase = firebase.initializeApp(firebaseConfig);
export const storage = firebase.storage(Firebase);