import { setDoc, doc, getDoc, getDocs, collection } from "firebase/firestore";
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
  // Função para buscar dados do usuário no Firestore (a ser implementada)
}
export async function updateUser(id, data) {
  // Função para atualizar dados do usuário no Firestore (a ser implementada)
}
export async function deleteUser(id) {
  // Função para deletar usuário no Firestore (a ser implementada)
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
