import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";

import { createUser } from "./userService";

export async function registerUser({ email, name, telephone, password }) {
  try {
    const auth = getAuth();
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;
    await createUser({
      id: user.uid,
      name,
      email,
      telephone,
    });
    return user.uid;
  } catch (e) {
    console.error("Erro ao registrar usuário:", e);
    throw e;
  }
}

export async function login({ email, password }) {
  try {
    const auth = getAuth();
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    return userCredential.user.uid;
  } catch (e) {
    console.error("Erro ao fazer login:", e);
    throw e;
  }
}
