import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

const firebaseConfig = {
  apiKey: 'AIzaSyAS473TS9_DNzsh8EqXXoqVCp8Tn_yGjC4',
  authDomain: 'aml-1-kwd.firebaseapp.com',
  projectId: 'aml-1-kwd',
  storageBucket: 'aml-1-kwd.firebasestorage.app',
  messagingSenderId: '65468629274',
  appId: '1:65468629274:web:42e7f544ae321d56076ca3',
  measurementId: 'G-K8JW32LV0Y'
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
export { app, auth, db };
