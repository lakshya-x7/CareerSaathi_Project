
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  sendEmailVerification,
  updateProfile,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence
} from "firebase/auth";

import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from "firebase/firestore";

import { auth, db } from "../firebase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [emailVerified, setEmailVerified] = useState(false);

  /* =================================
     MONITOR AUTHENTICATION
  ================================= */

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (currentUser) => {
        setUser(currentUser);
        setEmailVerified(
          currentUser?.emailVerified || false
        );
        setLoading(false);
      },
      (error) => {
        console.error("Auth state error:", error.code);
        setUser(null);
        setEmailVerified(false);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  /* =================================
     CREATE OR RESTORE USER DOCUMENT
  ================================= */

  const createUserDocument = async (
    firebaseUser,
    name = ""
  ) => {

    if (!firebaseUser) return;

    const userRef = doc(
      db,
      "users",
      firebaseUser.uid
    );

    const snapshot = await getDoc(userRef);

    if (!snapshot.exists()) {

      await setDoc(userRef, {
        uid: firebaseUser.uid,
        name: name || firebaseUser.displayName || "",
        email: firebaseUser.email || "",
        photoURL: firebaseUser.photoURL || "",
        createdAt: serverTimestamp()
      });

    }
  };

  /* =================================
     EMAIL SIGNUP
  ================================= */

  const signup = async (email, password, name) => {

    const result =
      await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

    if (name?.trim()) {
      await updateProfile(result.user, {
        displayName: name.trim()
      });
    }

    await createUserDocument(
      result.user,
      name?.trim()
    );

    await sendEmailVerification(result.user);

    setUser(result.user);
    setEmailVerified(result.user.emailVerified);

    return result;
  };

  /* =================================
     EMAIL LOGIN
  ================================= */

  const login = async (
    email,
    password,
    rememberMe = true
  ) => {

    await setPersistence(
      auth,
      rememberMe
        ? browserLocalPersistence
        : browserSessionPersistence
    );

    const result =
      await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

    await createUserDocument(result.user);

    return result;
  };

  /* =================================
     GOOGLE LOGIN / SIGNUP
  ================================= */

  const loginWithGoogle = async (
    rememberMe = true
  ) => {

    await setPersistence(
      auth,
      rememberMe
        ? browserLocalPersistence
        : browserSessionPersistence
    );

    const provider = new GoogleAuthProvider();

    provider.setCustomParameters({
      prompt: "select_account"
    });

    const result = await signInWithPopup(
      auth,
      provider
    );

    await createUserDocument(result.user);

    return result;
  };

  /* =================================
     PASSWORD RESET
  ================================= */

  const resetPassword = async (email) => {

    return sendPasswordResetEmail(
      auth,
      email.trim()
    );

  };

  /* =================================
     EMAIL VERIFICATION
  ================================= */

  const resendVerification = async () => {

    const currentUser = auth.currentUser;

    if (!currentUser) {
      throw new Error("No authenticated user.");
    }

    if (!currentUser.emailVerified) {
      await sendEmailVerification(currentUser);
    }

  };

  /* =================================
     REFRESH VERIFICATION STATUS
  ================================= */

  const refreshUser = async () => {

    if (!auth.currentUser) return false;

    await auth.currentUser.reload();

    const currentUser = auth.currentUser;

    if (!currentUser) return false;

    await currentUser.getIdToken(true);

    setUser(currentUser);
    setEmailVerified(currentUser.emailVerified);

    return currentUser.emailVerified;
  };

  /* =================================
     LOGOUT
  ================================= */

  const logout = async () => {

    await signOut(auth);

    // Remove legacy shared user cache.

    Object.keys(localStorage).forEach((key) => {

      if (
        key === "careerSaathiProfile" ||
        key === "careerSaathiAssessment" ||
        key === "careerSaathiAssessmentResult" ||
        key === "careerSaathiSelectedCareer" ||
        key.startsWith("careerSaathiRoadmap_")
      ) {
        localStorage.removeItem(key);
      }

    });

    setUser(null);
    setEmailVerified(false);

  };

  /* =================================
     CONTEXT VALUES
  ================================= */

  const value = {
    user,
    currentUser: user,
    loading,
    emailVerified,
    signup,
    login,
    logout,
    loginWithGoogle,
    resetPassword,
    resendVerification,
    refreshUser,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {

  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}

export default AuthProvider;
