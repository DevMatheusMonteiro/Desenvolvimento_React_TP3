import {
  setDoc,
  doc,
  getDoc,
  getDocs,
  collection,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase";

export async function createUser({ id, name, email, telephone }) {
  try {
    const docRef = doc(db, "users", id);
    await setDoc(docRef, {
      name,
      email,
      telephone,
      created_at: new Date(),
    });
    return docRef.id;
  } catch (e) {
    console.error("Erro ao criar usuário:", e);
    throw e;
  }
}

export async function getUser(id) {
  const docRef = doc(db, "users", id);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) return { id: docSnap.id, ...docSnap.data() };
}

export async function updateUser({ id, name, telephone }) {
  try {
    const docRef = doc(db, "users", id);
    await updateDoc(docRef, { name, telephone });
    return docRef.id;
  } catch (e) {
    console.error("Erro ao atualizar usuário:", e);
    throw e;
  }
}
export async function deleteUser(id) {
  try {
    await deleteDoc(doc(db, "users", id));
    return id;
  } catch (e) {
    console.error("Erro ao deletar usuário:", e);
    throw e;
  }
}

export async function listUsers() {
  try {
    const querySnapshot = await getDocs(collection(db, "users"));
    const users = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    return users;
  } catch (e) {
    console.error("Erro ao listar usuários:", e);
    throw e;
  }
}
