import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile
} from "firebase/auth";
import { auth, googleProvider } from "../config/firebase.js";
import api from "../lib/api.js";

const AuthContext = createContext(null);
const TOKEN_KEY = "fundflow_access_token";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [firebaseUser, setFirebaseUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const exchangeToken = async (fbUser, requestedRole) => {
    const idToken = await fbUser.getIdToken(true);
    const { data } = await api.post("/auth/firebase", { idToken, requestedRole });
    localStorage.setItem(TOKEN_KEY, data.accessToken);
    setUser(data.user);
    return data.user;
  };

  const refreshUser = async () => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return null;
    const { data } = await api.get("/auth/me");
    setUser(data.user);
    return data.user;
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setFirebaseUser(fbUser);
      try {
        if (fbUser) await exchangeToken(fbUser);
        else if (localStorage.getItem(TOKEN_KEY)) await refreshUser();
        else setUser(null);
      } catch {
        localStorage.removeItem(TOKEN_KEY);
        setUser(null);
      } finally {
        setLoading(false);
      }
    });
    return unsubscribe;
  }, []);

  const register = async ({ name, email, password, photoUrl, role }) => {
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(credential.user, { displayName: name, photoURL: photoUrl || "" });
    return exchangeToken(credential.user, role);
  };

  const login = async (email, password) => {
    const credential = await signInWithEmailAndPassword(auth, email, password);
    return exchangeToken(credential.user);
  };

  const googleLogin = async (role = "supporter") => {
    const credential = await signInWithPopup(auth, googleProvider);
    return exchangeToken(credential.user, role);
  };

  const logout = async () => {
    await signOut(auth);
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  };

  const value = useMemo(() => ({
    user, firebaseUser, loading, register, login, googleLogin, logout, refreshUser
  }), [user, firebaseUser, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
