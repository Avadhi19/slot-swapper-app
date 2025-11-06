import React, { useState, useEffect, useRef } from 'react';

// --- Integrated Styles (UPDATED FOR DARK THEME) ---
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  :root {
    /* Colorful buttons */
    --primary-50: #eff6ff;
    --primary-100: #dbeafe;
    --primary-200: #bfdbfe;
    --primary-300: #93c5fd;
    --primary-400: #60a5fa;
    --primary-500: #3b82f6;
    --primary-600: #2563eb;
    --primary-700: #1d4ed8;
    --primary-800: #1e40af;
    --primary-900: #1e3a8a;
    
    --success-500: #10b981;
    --success-600: #059669;
    --success-700: #047857;
    
    --warning-500: #f59e0b;
    --warning-600: #d97706;
    
    --danger-500: #ef4444;
    --danger-600: #dc2626;
    
    /* Black and white theme (Adjusted for dark mode contrast) */
    --neutral-50: #ffffff;
    --neutral-100: #f5f5f5;
    --neutral-200: #e5e5e5;
    --neutral-300: #d4d4d4;
    --neutral-400: #a3a3a3;
    --neutral-500: #737373;
    --neutral-600: #525252;
    --neutral-700: #404040;
    --neutral-800: #262626;
    --neutral-900: #171717;

    /* Custom Dark Mode Colors */
    --dark-bg: #121212; /* Main background */
    --dark-panel: #1e1e1e; /* Panel/Card background */
    --dark-border: #333333; /* Border color */
    --dark-text: #ffffff; /* Primary text color */
    --dark-muted-text: #a3a3a3; /* Muted text color (light gray) */
  }

  body {
    margin: 0;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    font-size: 15px;
    line-height: 1.6;
    color: var(--dark-text); /* Primary text color is white */
    background: var(--dark-bg); /* Main background is dark */
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  .container {
    max-width: 1400px;
    margin: 0 auto;
    padding: 2.5rem 2rem;
  }

  /* APP HEADER */
  .app-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
    padding: 2rem 2.5rem;
    background: var(--dark-panel); /* Dark panel background */
    border-radius: 20px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.4), 0 2px 8px rgba(0, 0, 0, 0.2);
    margin-bottom: 3rem;
    position: relative;
    overflow: hidden;
    border: 2px solid var(--dark-border);
  }

  .app-header::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0) 100%);
    pointer-events: none;
  }

  .app-title {
    font-size: 2.25rem;
    font-weight: 900;
    color: var(--dark-text); /* White text */
    letter-spacing: -1px;
    margin: 0;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
  }

  .app-header .muted-small {
    color: var(--dark-muted-text); /* Gray text */
    font-size: 0.875rem;
    font-weight: 500;
  }

  .app-header .font-medium {
    color: var(--dark-text); /* White text */
    font-weight: 700;
  }

  .app-nav {
    display: flex;
    gap: 0.875rem;
    flex-wrap: wrap;
    align-items: center;
  }

  /* BUTTONS (Colors preserved via variables) */
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.625rem;
    padding: 0.875rem 1.75rem;
    border-radius: 12px;
    border: none;
    font-size: 0.9375rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 250ms cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3), 0 1px 2px rgba(0, 0, 0, 0.15);
    white-space: nowrap;
    line-height: 1.2;
    min-height: 42px;
  }

  .btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2), 0 3px 6px rgba(0, 0, 0, 0.1);
  }

  .btn:active {
    transform: translateY(0);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  }

  .btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none !important;
  }

  .app-nav .btn {
    background: rgba(255, 255, 255, 0.1);
    color: white;
    border: 1.5px solid rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(12px);
    font-weight: 600;
    padding: 0.75rem 1.5rem;
    min-height: 44px;
  }

  .app-nav .btn:hover {
    background: rgba(255, 255, 255, 0.2);
    border-color: rgba(255, 255, 255, 0.3);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
  }

  .app-nav .btn.blue {
    background: white;
    color: #000000;
    border-color: white;
    font-weight: 700;
    box-shadow: 0 4px 12px rgba(255, 255, 255, 0.3);
  }

  .app-nav .btn.blue:hover {
    background: #f5f5f5;
    box-shadow: 0 6px 18px rgba(255, 255, 255, 0.4);
  }

  .app-nav .btn.gray {
    background: var(--danger-600);
    border-color: var(--danger-600);
  }

  .app-nav .btn.gray:hover {
    background: var(--danger-500);
    border-color: var(--danger-500);
  }

  .btn.blue {
    background: linear-gradient(135deg, var(--primary-600) 0%, var(--primary-500) 100%);
    color: white;
    padding: 0.875rem 2rem;
  }

  .btn.green {
    background: linear-gradient(135deg, var(--success-600) 0%, var(--success-500) 100%);
    color: white;
    padding: 0.875rem 2rem;
  }

  .btn.purple {
    background: linear-gradient(135deg, var(--primary-700) 0%, var(--primary-600) 100%);
    color: white;
    padding: 0.875rem 1.75rem;
  }

  .btn.gray {
    background: linear-gradient(135deg, var(--neutral-500) 0%, var(--neutral-600) 100%);
    color: white;
    padding: 0.875rem 1.75rem;
  }

  .btn.yellow {
    background: linear-gradient(135deg, var(--warning-500) 0%, var(--warning-600) 100%);
    color: white;
    font-weight: 700;
    padding: 0.875rem 1.75rem;
  }

  .btn.red {
    background: linear-gradient(135deg, var(--danger-600) 0%, var(--danger-500) 100%);
    color: white;
    padding: 0.875rem 1.75rem;
  }
  
  /* PANELS / CARDS (Dark Themed) */
  .panel {
    background: var(--dark-panel);
    border-radius: 16px;
    padding: 2rem;       
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25), 0 1px 3px rgba(0, 0, 0, 0.15);
    border: 2px solid var(--dark-border);
    transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1);
  }

  .panel:hover {
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4), 0 4px 12px rgba(0, 0, 0, 0.2);
    border-color: #525252;
  }

  .panel.yellow {
    background: var(--dark-panel);
    border: 2px solid var(--dark-border);
    border-left: 4px solid var(--warning-500); /* Use warning color for accent */
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  }

  .panel.gray {
    background: #282828; /* Slightly lighter dark panel for contrast */
    border: 2px solid var(--dark-border);
    border-left: 4px solid var(--neutral-500);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }

  .slot-card {
    background: var(--dark-panel);
    border: 2px solid var(--dark-border);
    border-left: 4px solid var(--dark-text); /* Use white for accent */
    transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    overflow: hidden;
  }

  .slot-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.02) 0%, rgba(255, 255, 255, 0.01) 100%);
    opacity: 0;
    transition: opacity 300ms ease;
    pointer-events: none;
  }

  .slot-card:hover::before {
    opacity: 1;
  }

  .slot-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4), 0 4px 12px rgba(0, 0, 0, 0.2);
    border-color: #525252;
  }

  .title {
    font-size: 1.75rem;
    font-weight: 800;
    color: var(--dark-text); /* White text */
    margin-bottom: 1.25rem;
    letter-spacing: -0.75px;
    line-height: 1.2;
  }

  .slot-card .title {
    font-size: 1.125rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
    letter-spacing: -0.25px;
    color: var(--dark-text); /* White text */
  }

  .muted-small {
    color: var(--dark-muted-text); /* Gray text */
    font-size: 0.875rem;
    line-height: 1.5;
  }

  .font-medium {
    font-weight: 600;
    color: var(--dark-text); /* White text */
  }

  .text-xs {
    font-size: 0.75rem;
    color: var(--dark-muted-text); /* Gray text */
  }

  .main-grid {
    display: grid;
    gap: 2rem;
  }

  .three-col {
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  }

  @media (max-width: 991px) {
    .three-col {
      grid-template-columns: 1fr;
    }
  }

  .badge-completed {
    display: inline-block;
    padding: 0.375rem 0.875rem;
    background: linear-gradient(135deg, var(--success-500) 0%, var(--success-600) 100%);
    color: white;
    font-size: 0.6875rem;
    font-weight: 800;
    border-radius: 999px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    box-shadow: 0 2px 8px rgba(16, 185, 129, 0.25);
  }

  .nav-badge {
    position: absolute;
    top: -6px;
    right: -6px;
    min-width: 20px;
    height: 20px;
    padding: 0 6px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--danger-600);
    color: white;
    font-size: 0.75rem;
    font-weight: 700;
    border-radius: 999px;
    box-shadow: 0 2px 6px rgba(220, 38, 38, 0.4);
  }

  .toast-container {
    position: fixed;
    right: 1rem;
    top: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    z-index: 9999;
  }

  .toast {
    min-width: 220px;
    max-width: 360px;
    padding: 0.6rem 0.9rem;
    border-radius: 10px;
    color: white;
    box-shadow: 0 8px 20px rgba(15, 23, 36, 0.3);
    font-weight: 600;
    opacity: 0.98;
  }

  .toast.success {
    background: linear-gradient(135deg, var(--success-500) 0%, var(--success-600) 100%);
  }

  .toast.error {
    background: linear-gradient(135deg, var(--danger-500) 0%, var(--danger-600) 100%);
  }

  .toast.info {
    background: linear-gradient(135deg, var(--primary-600) 0%, var(--primary-700) 100%);
  }

  .modal-backdrop {
    position: fixed;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(0, 0, 0, 0.85); /* Darker backdrop */
    backdrop-filter: blur(4px);
    padding: 1rem;
    z-index: 60;
  }

  .modal {
    width: 100%;
    max-width: 480px;
    background: var(--dark-panel); /* Dark panel background */
    border-radius: 16px;
    padding: 2rem;
    box-shadow: 0 24px 48px rgba(0, 0, 0, 0.6);
    border: 2px solid var(--dark-border); /* Dark border */
  }

  .modal h2 {
    font-size: 1.5rem;
    font-weight: 700;
    margin-bottom: 1rem;
    color: var(--dark-text);
  }

  input[type="text"],
  input[type="email"],
  input[type="password"],
  select {
    width: 100%;
    padding: 0.875rem 1rem;
    border: 2px solid var(--dark-border); /* Dark border */
    border-radius: 10px;
    font-size: 0.9375rem;
    transition: all 200ms ease;
    background: #282828; /* Slightly lighter dark panel for input */
    color: var(--dark-text); /* White text */
  }

  input:focus,
  select:focus {
    outline: none;
    border-color: var(--dark-text); /* White focus border */
    box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.1);
  }

  input::placeholder {
    color: #737373;
  }

  label {
    display: block;
    font-size: 0.875rem;
    color: var(--dark-muted-text); /* Gray text */
    margin-bottom: 0.5rem;
    font-weight: 600;
  }

  .text-2xl {
    font-size: 1.5rem;
  }

  .font-bold {
    font-weight: 700;
  }

  /* Button Groups */
  .btn-group {
    display: flex;
    gap: 0.875rem;
    flex-wrap: wrap;
    align-items: center;
  }

  .btn-group-tight {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
    align-items: center;
  }

  .btn-group-wide {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
    align-items: center;
  }

  @media (max-width: 768px) {
    .app-header {
      flex-direction: column;
      align-items: flex-start;
      padding: 1.5rem;
    }

    .app-title {
      font-size: 1.75rem;
    }

    .app-nav {
      width: 100%;
      flex-direction: column;
      gap: 0.75rem;
    }

    .app-nav .btn {
      width: 100%;
      justify-content: center;
      padding: 0.875rem 1.5rem;
    }

    .container {
      padding: 1.5rem 1rem;
    }

    .main-grid {
      gap: 1.5rem;
    }

    .toast-container {
      right: 1rem;
      top: 1rem;
      left: 1rem;
    }

    .toast {
      min-width: auto;
    }

    .btn-group,
    .btn-group-tight,
    .btn-group-wide {
      width: 100%;
    }

    .btn-group .btn,
    .btn-group-tight .btn,
    .btn-group-wide .btn {
      flex: 1;
      min-width: 120px;
    }
  }
`;

// Inject styles into document
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = styles;
  document.head.appendChild(styleSheet);
}

// --- Firebase Imports ---
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  setDoc,
  getDocs,
  addDoc,
  collection,
  query,
  where,
  onSnapshot,
  runTransaction,
  serverTimestamp,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore';

// --- Firebase Configuration ---
const firebaseConfig = {
  apiKey: 'AIzaSyDNZiagz9FeRbI7Hn3yQe5N_Z5eidzXb8A',
  authDomain: 'my-slotswapper.firebaseapp.com',
  projectId: 'my-slotswapper',
  storageBucket: 'my-slotswapper.firebasestorage.app',
  messagingSenderId: '366561493943',
  appId: '1:366561493943:web:3d5878cdb00cd1e28d9e32',
  measurementId: 'G-1Z6CY6Y3MQ',
};

// --- Database Paths ---
const eventsPath = `events`;
const requestsPath = `swapRequests`;
const usersPath = `users`;

// Helper: safe wrappers to avoid calling Firestore on server (SSR) or when initialization failed
function isClient() {
  return typeof window !== 'undefined';
}

function SlotCard({ event, children }) {
  return (
    <div className="slot-card panel">
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
          <h3 className="title">{event.title}</h3>
          {event.status === 'COMPLETED' && (
            <span className="badge-completed">COMPLETED</span>
          )}
        </div>
        <span style={{padding: '0.25rem 0.65rem', borderRadius: 999, fontSize: '0.75rem', fontWeight: 700, color: '#ffffff', background: event.type === 'OFFICIAL_MEETING' ? '#ffffff' : '#525252', border: '2px solid ' + (event.type === 'OFFICIAL_MEETING' ? '#ffffff' : '#737373'), color: event.type === 'OFFICIAL_MEETING' ? '#000000' : '#ffffff'}}>
          {event.type === 'OFFICIAL_MEETING' ? 'Official' : 'Personal'}
        </span>
      </div>
      <p className="muted-small">{event.time}</p>
      <p className="muted-small">Owner: <span className="font-medium">{event.ownerEmail}</span></p>
      {event.type === 'OFFICIAL_MEETING' && event.assignedToEmail && (
        <p className="muted-small">Assigned to: <span className="font-medium">{event.assignedToEmail}</span></p>
      )}
      <p className="text-xs muted-small">Status: {event.status}</p>
      <div style={{marginTop: '0.75rem'}}>{children}</div>
    </div>
  );
}

function SwapModal({ mySwappableSlots, slotToRequest, onClose, onSendRequest }) {
  const [selectedOfferId, setSelectedOfferId] = useState(mySwappableSlots[0]?.id || '');

  useEffect(() => {
    setSelectedOfferId(mySwappableSlots[0]?.id || '');
  }, [mySwappableSlots]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedOfferId) {
      console.error('No slot selected');
      return;
    }
    onSendRequest(slotToRequest, selectedOfferId);
    onClose();
  };

  if (!slotToRequest) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2 className="text-2xl font-bold">Request Swap</h2>
        <p className="muted-small">You are requesting:</p>
        <div className="panel" style={{marginTop: '0.5rem', marginBottom: '0.5rem'}}>
          <h4 className="title">{slotToRequest.title}</h4>
          <p className="muted-small">{slotToRequest.time}</p>
          <p className="muted-small">Owner: {slotToRequest.ownerEmail}</p>
        </div>
        <form onSubmit={handleSubmit}>
          <label htmlFor="offerSlot" className="muted-small">In exchange for your slot:</label>
          {mySwappableSlots.length > 0 ? (
            <>
              <select id="offerSlot" value={selectedOfferId} onChange={(e) => setSelectedOfferId(e.target.value)} className="input" style={{marginTop: '0.5rem'}}>
                {mySwappableSlots.map((slot) => (
                  <option key={slot.id} value={slot.id}>
                    {slot.title} ({slot.time}) {slot.type === 'PERSONAL_TASK' ? '(Personal)' : '(Meeting)'}
                  </option>
                ))}
              </select>

              <div style={{display: 'flex', gap: '1rem', marginTop: '1.5rem'}}>
                <button type="button" onClick={onClose} className="btn gray">Cancel</button>
                <button type="submit" className="btn blue">Send Request</button>
              </div>
            </>
          ) : (
            <>
              <p className="panel" style={{textAlign: 'center', color: 'var(--danger-500)'}}>You have no swappable slots to offer.</p>
              <div style={{marginTop: '1.5rem'}}>
                <button type="button" onClick={onClose} className="btn gray">Close</button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
}

export default function App() {
  // Firebase refs will be initialized only on the client to avoid "Service firestore is not available" errors
  const firebaseRef = useRef({ app: null, auth: null, db: null });
  const [firebaseReady, setFirebaseReady] = useState(false);

  // --- App state ---
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [page, setPage] = useState('dashboard');
  const [mySlots, setMySlots] = useState([]);
  const [officialMeetings, setOfficialMeetings] = useState([]);
  const [marketplaceSlots, setMarketplaceSlots] = useState([]);
  const [incomingRequests, setIncomingRequests] = useState([]);
  const [outgoingRequests, setOutgoingRequests] = useState([]);
  const [allEmployees, setAllEmployees] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [slotToRequest, setSlotToRequest] = useState(null);
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'info', duration = 4200) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), duration);
  };

  // Initialize firebase only on client
  useEffect(() => {
    if (!isClient()) return; // don't run on server

    try {
      if (!firebaseRef.current.app) {
        const app = initializeApp(firebaseConfig);
        const auth = getAuth(app);
        const db = getFirestore(app);
        firebaseRef.current = { app, auth, db };
      }
      setFirebaseReady(true);
    } catch (e) {
      console.error('Firebase initialization failed (client-only).', e);
      // keep firebaseReady false so UI can show auth safely
    }
  }, []);

  // Auth listener (client-only)
  useEffect(() => {
    if (!firebaseReady) return;
    const auth = firebaseRef.current.auth;
    if (!auth) return;

    const unsubscribe = onAuthStateChanged(auth, (u) => {
      if (u) {
        setUser(u);
        setPage('dashboard');
      } else {
        setUser(null);
        setUserProfile(null);
        setPage('login');
      }
    });

    return () => unsubscribe();
  }, [firebaseReady]);

  // Load user profile when user logs in
  useEffect(() => {
    if (!firebaseReady) {
      setIsAuthReady(true); // allow AuthPage to render while firebase is not ready
      return;
    }

    const db = firebaseRef.current.db;
    if (!user || !db) {
      setIsAuthReady(true);
      return;
    }

    const userDocRef = doc(db, usersPath, user.uid);
    const unsubscribe = onSnapshot(
      userDocRef,
      (docSnap) => {
        if (docSnap.exists()) setUserProfile(docSnap.data());
        else {
          console.error('No user profile found for logged-in user!');
          setUserProfile(null);
        }
        setIsAuthReady(true);
      },
      (err) => {
        console.error('Failed to load user profile snapshot:', err);
        setIsAuthReady(true);
      }
    );

    return () => unsubscribe();
  }, [firebaseReady, user]);

  // Fetch employees for Admin dropdown
  useEffect(() => {
    if (!firebaseReady) return;
    const db = firebaseRef.current.db;
    if (!db) return;

    if (userProfile && userProfile.role === 'Admin') {
      const fetchEmployees = async () => {
        try {
          const q = query(collection(db, usersPath), where('role', '==', 'Employee'));
          const snapshot = await getDocs(q);
          setAllEmployees(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
        } catch (e) {
          console.error('Error fetching employees: ', e);
        }
      };
      fetchEmployees();
    } else {
      setAllEmployees([]);
    }
  }, [firebaseReady, userProfile]);

  // Main data listeners (role-based)
  useEffect(() => {
    if (!firebaseReady) return;
    const db = firebaseRef.current.db;
    if (!db || !isAuthReady) return;

    if (!userProfile) {
      // Clear data if no profile
      setMySlots([]);
      setOfficialMeetings([]);
      setMarketplaceSlots([]);
      setIncomingRequests([]);
      setOutgoingRequests([]);
      return;
    }

    let unsubMySlots;
    let unsubOfficialMeetings;

    try {
      if (userProfile.role === 'Admin') {
        const qMySlots = query(collection(db, eventsPath), where('type', '==', 'OFFICIAL_MEETING'), where('ownerId', '==', user.uid));
        unsubMySlots = onSnapshot(qMySlots, (snapshot) => {
          setMySlots(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
        });
        setOfficialMeetings([]);
      } else {
        const qMySlots = query(collection(db, eventsPath), where('ownerId', '==', user.uid), where('type', '==', 'PERSONAL_TASK'));
        unsubMySlots = onSnapshot(qMySlots, (snapshot) => setMySlots(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))));

        const qOfficial = query(collection(db, eventsPath), where('type', '==', 'OFFICIAL_MEETING'), where('assignedToId', '==', user.uid));
        unsubOfficialMeetings = onSnapshot(qOfficial, (snapshot) => setOfficialMeetings(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))));
      }

      const qMarketplace = query(collection(db, eventsPath), where('status', '==', 'SWAPPABLE'));
      // Note: Firestore doesn't support != easily on client without indexes; we filter client-side
      const unsubMarketplace = onSnapshot(qMarketplace, (snapshot) => {
        setMarketplaceSlots(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })).filter((s) => s.ownerId !== user.uid));
      });

      const qIncoming = query(collection(db, requestsPath), where('responderId', '==', user.uid), where('status', '==', 'PENDING'));
      const unsubIncoming = onSnapshot(qIncoming, (snapshot) => setIncomingRequests(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))));

      const qOutgoing = query(collection(db, requestsPath), where('requesterId', '==', user.uid), where('status', '==', 'PENDING'));
      const unsubOutgoing = onSnapshot(qOutgoing, (snapshot) => setOutgoingRequests(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))));

      return () => {
        if (unsubMySlots) unsubMySlots();
        if (unsubOfficialMeetings) unsubOfficialMeetings();
        unsubMarketplace();
        unsubIncoming();
        unsubOutgoing();
      };
    } catch (e) {
      console.error('Failed to attach listeners:', e);
    }
  }, [firebaseReady, isAuthReady, userProfile, user]);

  // --- Core functions ---
  const handleCreateEvent = async (e) => {
    e.preventDefault();
    const title = e.target.title.value;
    const time = e.target.time.value;
    if (!title || !time || !userProfile || !firebaseRef.current.db) return;

    const db = firebaseRef.current.db;

    if (userProfile.role === 'Admin') {
      const assignedToId = e.target.assignedTo.value;
      if (!assignedToId) {
        console.error('Please select an employee to assign the meeting to.');
        return;
      }
      const assignedEmployee = allEmployees.find((emp) => emp.id === assignedToId);

      try {
        await addDoc(collection(db, eventsPath), {
          title,
          time,
          status: 'BUSY',
          type: 'OFFICIAL_MEETING',
          ownerId: user.uid,
          ownerEmail: user.email,
          assignedToId: assignedEmployee.id,
          assignedToEmail: assignedEmployee.email,
          createdAt: serverTimestamp(),
        });
        e.target.reset();
      } catch (error) {
        console.error('Error creating meeting:', error);
      }
    } else {
      try {
        await addDoc(collection(db, eventsPath), {
          title,
          time,
          status: 'BUSY',
          type: 'PERSONAL_TASK',
          ownerId: user.uid,
          ownerEmail: user.email,
          assignedToId: null,
          assignedToEmail: null,
          createdAt: serverTimestamp(),
        });
        e.target.reset();
      } catch (error) {
        console.error('Error creating event:', error);
      }
    }
  };

  const handleToggleSwappable = async (event) => {
    if (!firebaseRef.current.db) return;
    const canToggle =
      (userProfile.role === 'Admin' && event.type === 'OFFICIAL_MEETING' && event.ownerId === user.uid) ||
      (userProfile.role === 'Employee' && event.type === 'PERSONAL_TASK' && event.ownerId === user.uid) ||
      (userProfile.role === 'Employee' && event.type === 'OFFICIAL_MEETING' && event.assignedToId === user.uid);

    if (!canToggle) {
      console.error('Permission Denied: You cannot toggle this event.');
      return;
    }

    const newStatus = event.status === 'BUSY' ? 'SWAPPABLE' : 'BUSY';
    const eventRef = doc(firebaseRef.current.db, eventsPath, event.id);
    try {
      await updateDoc(eventRef, { status: newStatus });
    } catch (error) {
      console.error('Error toggling swappable:', error);
    }
  };

  const handleCompleteTask = async (event) => {
    if (!firebaseRef.current.db) return;
    // only the owner can mark their personal task completed
    if (!(user && userProfile && userProfile.role === 'Employee' && event.type === 'PERSONAL_TASK' && event.ownerId === user.uid)) {
      console.error('Permission Denied: You cannot complete this task.');
      return;
    }

    const eventRef = doc(firebaseRef.current.db, eventsPath, event.id);
    try {
      await updateDoc(eventRef, { status: 'COMPLETED' });
      console.log('Task marked as completed');
      addToast('Task marked as completed', 'success');
    } catch (err) {
      console.error('Failed to mark task completed:', err);
      addToast(`Failed to complete task: ${err.message || err}`, 'error');
    }
  };

  const handleDeleteTask = async (event) => {
    if (!firebaseRef.current.db) return;
    // only the owner can delete their personal task
    if (!(user && userProfile && event.ownerId === user.uid)) {
      console.error('Permission Denied: You cannot delete this task.');
      return;
    }

    if (!window.confirm('Delete this task? This action cannot be undone.')) return;

    const eventRef = doc(firebaseRef.current.db, eventsPath, event.id);
    try {
      await deleteDoc(eventRef);
      console.log('Task deleted');
      addToast('Task deleted', 'success');
    } catch (err) {
      console.error('Failed to delete task:', err);
      addToast(`Failed to delete task: ${err.message || err}`, 'error');
    }
  };

  const handleSendSwapRequest = async (requestedSlot, offeredSlotId) => {
    if (!firebaseRef.current.db) return;
    const allMyPossibleSlots = [...mySlots, ...officialMeetings];
    const offeredSlot = allMyPossibleSlots.find((s) => s.id === offeredSlotId);

    if (!offeredSlot || !requestedSlot || !user) {
      console.error('Slot not found or user not logged in.');
      return;
    }

    try {
      await runTransaction(firebaseRef.current.db, async (transaction) => {
        const requestedSlotRef = doc(firebaseRef.current.db, eventsPath, requestedSlot.id);
        const offeredSlotRef = doc(firebaseRef.current.db, eventsPath, offeredSlot.id);

        const reqSlotDoc = await transaction.get(requestedSlotRef);
        const offSlotDoc = await transaction.get(offeredSlotRef);

        if (!reqSlotDoc.exists() || !offSlotDoc.exists()) throw new Error('One or both slots no longer exist.');

        if (reqSlotDoc.data().status !== 'SWAPPABLE' || offSlotDoc.data().status !== 'SWAPPABLE') {
          throw new Error('One or both slots are no longer swappable.');
        }

        const requestCollectionRef = collection(firebaseRef.current.db, requestsPath);
        const newRequestRef = doc(requestCollectionRef);

        transaction.set(newRequestRef, {
          requesterId: user.uid,
          requesterEmail: user.email,
          responderId: requestedSlot.type === 'OFFICIAL_MEETING' ? requestedSlot.assignedToId : requestedSlot.ownerId,
          responderEmail: requestedSlot.type === 'OFFICIAL_MEETING' ? requestedSlot.assignedToEmail : requestedSlot.ownerEmail,
          requestedSlotId: requestedSlot.id,
          requestedSlotTitle: requestedSlot.title,
          requestedSlotTime: requestedSlot.time,
          offeredSlotId: offeredSlot.id,
          offeredSlotTitle: offeredSlot.title,
          offeredSlotTime: offeredSlot.time,
          status: 'PENDING',
          createdAt: serverTimestamp(),
        });

        transaction.update(requestedSlotRef, { status: 'SWAP_PENDING' });
        transaction.update(offeredSlotRef, { status: 'SWAP_PENDING' });
      });

      console.log('Swap request sent!');
      closeModal();
    } catch (e) {
      console.error('Transaction failed: ', e);
    }
  };

  const handleSwapResponse = async (request, response) => {
    if (!firebaseRef.current.db) return;
    try {
      await runTransaction(firebaseRef.current.db, async (transaction) => {
        const requestRef = doc(firebaseRef.current.db, requestsPath, request.id);
        const requestedSlotRef = doc(firebaseRef.current.db, eventsPath, request.requestedSlotId);
        const offeredSlotRef = doc(firebaseRef.current.db, eventsPath, request.offeredSlotId);

        const reqSlotDoc = await transaction.get(requestedSlotRef);
        const offSlotDoc = await transaction.get(offeredSlotRef);

        if (!reqSlotDoc.exists() || !offSlotDoc.exists()) {
          transaction.update(requestRef, { status: 'REJECTED', statusMessage: 'One or more slots were deleted.' });
          return;
        }

        const reqSlotData = reqSlotDoc.data();
        const offSlotData = offSlotDoc.data();

        if (response === 'REJECTED') {
          transaction.update(requestRef, { status: 'REJECTED' });
          if (reqSlotData.status === 'SWAP_PENDING') transaction.update(requestedSlotRef, { status: 'SWAPPABLE' });
          if (offSlotData.status === 'SWAP_PENDING') transaction.update(offeredSlotRef, { status: 'SWAPPABLE' });
        } else if (response === 'ACCEPTED') {
          transaction.update(requestRef, { status: 'ACCEPTED' });

          if (reqSlotData.type === 'OFFICIAL_MEETING') {
            transaction.update(requestedSlotRef, {
              assignedToId: request.requesterId,
              assignedToEmail: request.requesterEmail,
              status: 'BUSY',
            });
          } else {
            transaction.update(requestedSlotRef, {
              ownerId: request.requesterId,
              ownerEmail: request.requesterEmail,
              status: 'BUSY',
            });
          }

          if (offSlotData.type === 'OFFICIAL_MEETING') {
            transaction.update(offeredSlotRef, {
              assignedToId: request.responderId,
              assignedToEmail: request.responderEmail,
              status: 'BUSY',
            });
          } else {
            transaction.update(offeredSlotRef, {
              ownerId: request.responderId,
              ownerEmail: request.responderEmail,
              status: 'BUSY',
            });
          }
        }
      });

      console.log(`Swap ${response} successfully!`);
    } catch (e) {
      console.error('Swap response transaction failed: ', e);
    }
  };

  // Modal controls
  const openModal = (slot) => {
    setSlotToRequest(slot);
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
    setSlotToRequest(null);
  };

  // AuthPage component
  const AuthPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    // Split name state into first and last name to match the image
    const [firstName, setFirstName] = useState(''); 
    const [lastName, setLastName] = useState('');
    // Role selection is removed from the visible form but still defaults to Employee for sign up logic
    const [role] = useState('Employee'); 
    const [isLogin, setIsLogin] = useState(true);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
      e.preventDefault();
      setError('');

      // If firebase is not ready, show an error instead of crashing
      if (!firebaseRef.current.auth || !firebaseRef.current.db) {
        setError('Firebase is not initialized yet. Please wait and try again.');
        return;
      }

      try {
        if (isLogin) {
          await signInWithEmailAndPassword(firebaseRef.current.auth, email, password);
        } else {
          // --- SIGN UP LOGIC (Updated to use first/last name) ---
          if (!firstName || !lastName) {
            setError('Please enter your first and last name.');
            return;
          }
          const name = `${firstName} ${lastName}`; // Combine for storage/display
          
          const userCredential = await createUserWithEmailAndPassword(firebaseRef.current.auth, email, password);
          await setDoc(doc(firebaseRef.current.db, usersPath, userCredential.user.uid), {
            name, // Stores combined name
            email,
            role,
          });
        }
      } catch (err) {
        setError(err.message || String(err));
      }
    };

    return (
      // *** AUTH PAGE DARK THEME STYLES APPLIED HERE ***
      <div className="auth-wrapper" style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        backgroundColor: 'var(--dark-bg)', // Main dark background
        padding: '1rem'
      }}>
        <div className="auth-card" style={{ 
          maxWidth: '400px', 
          width: '100%', 
          padding: '2rem', 
          borderRadius: '8px', 
          backgroundColor: 'var(--dark-panel)', // Panel background
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5)'
        }}>
          <h2 className="text-3xl font-bold" style={{ color: 'var(--dark-text)', marginBottom: '0.25rem' }}>
            {isLogin ? 'Log into your account' : 'Create an account'}
          </h2>
          <p className="muted-small" style={{ color: 'var(--dark-muted-text)', marginBottom: '2rem' }}>
            Already have an account? 
            <button type="button" onClick={() => setIsLogin(!isLogin)} style={{ 
              color: '#9086FF', // Main link color (Purple)
              background: 'transparent', 
              border: 'none', 
              marginLeft: '0.25rem', 
              padding: 0, 
              fontWeight: 600,
              textDecoration: 'underline',
              cursor: 'pointer'
            }}>
              {isLogin ? 'Sign up' : 'Log in'}
            </button>
          </p>

          <form onSubmit={handleSubmit} className="mt-6">
            {!isLogin && (
              <>
                {/* First Name and Last Name fields, side-by-side */}
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                  <input className="auth-input" style={{ flex: 1, backgroundColor: '#282828', color: 'var(--dark-text)', border: '1px solid var(--dark-border)', padding: '0.75rem 1rem', borderRadius: '8px' }} type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="First Name" required />
                  <input className="auth-input" style={{ flex: 1, backgroundColor: '#282828', color: 'var(--dark-text)', border: '1px solid var(--dark-border)', padding: '0.75rem 1rem', borderRadius: '8px' }} type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Last Name" required />
                </div>
              </>
            )}
            
            <div style={{ marginBottom: '1rem' }}>
              <input className="auth-input" style={{ width: '100%', backgroundColor: '#282828', color: 'var(--dark-text)', border: '1px solid var(--dark-border)', padding: '0.75rem 1rem', borderRadius: '8px' }} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
            </div>

            <div style={{ marginBottom: '1rem', position: 'relative' }}>
              <input className="auth-input" style={{ width: '100%', backgroundColor: '#282828', color: 'var(--dark-text)', border: '1px solid var(--dark-border)', padding: '0.75rem 1rem', borderRadius: '8px', paddingRight: '3rem' }} type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" required />
              {/* Eye icon for password visibility (stylistic element) */}
              <span style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--dark-muted-text)', cursor: 'pointer' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              </span>
            </div>

            {!isLogin && (
              <>
                {/* Checkbox and Terms & Conditions link */}
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
                  {/* Custom styled checkbox for visual match */}
                  <input id="terms" type="checkbox" required style={{ 
                    marginRight: '0.5rem', 
                    appearance: 'none', 
                    width: '20px', 
                    height: '20px', 
                    border: '2px solid var(--dark-text)', // White border
                    borderRadius: '4px', 
                    backgroundColor: 'transparent', 
                    cursor: 'pointer',
                    // Basic styling for a checkmark on checked state
                    background: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'white\' stroke-width=\'3\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpolyline points=\'20 6 9 17 4 12\'%3E%3C/polyline%3E%3C/svg%3E") no-repeat center / 80% 80%'
                  }}/>
                  <label htmlFor="terms" className="muted-small" style={{ color: 'var(--dark-text)', fontSize: '0.95rem' }}>
                    I agree to the 
                    <a href="#" style={{ color: '#9086FF', marginLeft: '0.25rem', fontWeight: 600 }}>Terms & Conditions</a>
                  </label>
                </div>
              </>
            )}
            
            {error && <p className="text-sm text-center" style={{ color: 'var(--danger-500)', marginBottom: '1rem' }}>{error}</p>}

            <div className="form-actions">
              <button type="submit" style={{ 
                width: '100%', 
                padding: '0.75rem', 
                fontWeight: 700, 
                borderRadius: '8px', 
                border: 'none', 
                backgroundColor: '#9086FF', // Main purple button color
                color: 'white',
                cursor: 'pointer'
              }}>
                {isLogin ? 'Log In' : 'Create account'}
              </button>
            </div>
            
            {/* Social Logins Section */}
            <div style={{ textAlign: 'center', margin: '1.5rem 0', color: 'var(--dark-muted-text)', position: 'relative' }}>
                <span style={{ backgroundColor: 'var(--dark-panel)', padding: '0 10px', position: 'relative', zIndex: 1 }}>Or register with</span>
                <hr style={{ position: 'absolute', top: '50%', left: 0, right: 0, border: 'none', borderTop: '1px solid #38304d' }}/>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="button" className="btn gray" style={{ 
                  flex: 1, 
                  padding: '0.75rem', 
                  backgroundColor: '#282828', // Slightly lighter dark background
                  color: 'var(--dark-text)', 
                  border: 'none', 
                  borderRadius: '8px',
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  gap: '0.5rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}>
                    <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="Google Logo" style={{ width: '20px', height: '20px' }}/> Google
                </button>
                <button type="button" className="btn gray" style={{ 
                  flex: 1, 
                  padding: '0.75rem', 
                  backgroundColor: '#282828', // Slightly lighter dark background
                  color: 'var(--dark-text)', 
                  border: 'none', 
                  borderRadius: '8px',
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  gap: '0.5rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22ZM12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4Z"></path><path d="M17.5 12C17.5 14.7614 15.2614 17 12.5 17C9.73858 17 7.5 14.7614 7.5 12C7.5 9.23858 9.73858 7 12.5 7C15.2614 7 17.5 9.23858 17.5 12Z" fill="black"/></svg>
                     Apple 
                </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  // Render gating
  if (!isAuthReady) {
    return (
      <div className="flex items-center justify-center min-h-screen text-xl font-semibold text-gray-700">Loading...</div>
    );
  }

  if (!user || !userProfile) {
    return <AuthPage />;
  }

  return (
    <div style={{minHeight: '100vh', padding: '2rem 1rem'}}>
      <div className="container">
        <header className="app-header">
          <div>
            <h1 className="app-title">SlotSwapper</h1>
            <p className="muted-small" style={{marginTop: '0.25rem'}}>
              Logged in by <span className="font-medium">{userProfile.name || user.email}</span>
            </p>
          </div>
          <nav className="app-nav">
            <button onClick={() => setPage('dashboard')} className={`btn ${page === 'dashboard' ? 'blue' : ''}`}>Dashboard</button>
            <button onClick={() => setPage('marketplace')} className={`btn ${page === 'marketplace' ? 'blue' : ''}`}>Marketplace</button>
            {(() => {
              const pendingNotifications = (incomingRequests ? incomingRequests.length : 0) + (outgoingRequests ? outgoingRequests.length : 0);
              return (
                <button
                  onClick={() => setPage('notifications')}
                  className={`btn ${page === 'notifications' ? 'blue' : ''}`}
                  aria-label={pendingNotifications > 0 ? `Notifications, ${pendingNotifications} pending` : 'Notifications'}
                >
                  Notifications
                  {pendingNotifications > 0 && <span className="nav-badge" aria-hidden>{pendingNotifications}</span>}
                </button>
              );
            })()}
            <button onClick={() => firebaseRef.current.auth && signOut(firebaseRef.current.auth)} className="btn gray">Logout</button>
          </nav>
        </header>

        <div style={{
          marginTop: '0.5rem',
          padding: '1rem',
          background: '#282828',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
          border: '2px solid #333333'
        }}>
          <p className="muted-small">📧 <span className="font-medium">{user.email}</span></p>
          <p className="muted-small">👤 Role: <span className="font-medium" style={{
            padding: '0.25rem 0.75rem',
            background: userProfile.role === 'Admin' ? 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            borderRadius: '999px',
            fontSize: '0.85rem',
            fontWeight: '700'
          }}>{userProfile.role}</span></p>
        </div>

        <main style={{marginTop: '1.5rem'}}>
          {/* Dashboard-only: form to create meetings/tasks */}
          {page === 'dashboard' && (
            <form onSubmit={handleCreateEvent} className="panel" style={{
              display: 'grid',
              gap: '1rem',
              marginBottom: '2rem',
              background: 'var(--dark-panel)',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.3)'
            }}>
              <h3 style={{fontSize: '1.25rem', fontWeight: '700', color: 'var(--dark-text)', marginBottom: '0.5rem'}}>
                {userProfile.role === 'Admin' ? '➕ Create New Meeting' : '➕ Create New Task'}
              </h3>
              <div>
                <label className="muted-small" style={{fontWeight: '600'}}>{userProfile.role === 'Admin' ? 'Meeting Title' : 'Task Title'}</label>
                <input name="title" type="text" required />
              </div>
              <div>
                <label className="muted-small" style={{fontWeight: '600'}}>Time (e.g., "Mon 10am-11am")</label>
                <input name="time" type="text" required />
              </div>

              {userProfile.role === 'Admin' && (
                <div>
                  <label className="muted-small" style={{fontWeight: '600'}}>Assign to Employee</label>
                  <select name="assignedTo" required>
                    <option value="">Select Employee...</option>
                    {allEmployees.map((emp) => (
                      <option key={emp.id} value={emp.id}>{emp.name} ({emp.email})</option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <button type="submit" className="btn green" style={{width: '100%'}}>{userProfile.role === 'Admin' ? ' Create Meeting' : ' Create Task'}</button>
              </div>
            </form>
          )}

          {/* Dashboard lists */}
          {page === 'dashboard' && (
            <>
              {userProfile.role === 'Admin' ? (
                <>
                  <h2 className="title">My Created Meetings</h2>
                  <div className="main-grid three-col">
                    {mySlots.length > 0 ? (
                      mySlots.map((slot) => (
                        <SlotCard key={slot.id} event={slot}>
                          <button onClick={() => handleToggleSwappable(slot)} disabled={slot.status === 'SWAP_PENDING'} className={`btn ${slot.status === 'BUSY' ? 'blue' : 'gray'}`}>
                            {slot.status === 'BUSY' ? 'Make Swappable' : 'Make Busy'}
                          </button>
                        </SlotCard>
                      ))
                    ) : (
                      <p className="muted-small">You have not created any official meetings.</p>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <h2 className="title">Assigned Meetings</h2>
                  <div className="main-grid three-col">
                    {officialMeetings.length > 0 ? (
                      officialMeetings.map((slot) => (
                        <SlotCard key={slot.id} event={slot}>
                          <button onClick={() => handleToggleSwappable(slot)} disabled={slot.status === 'SWAP_PENDING'} className={`btn ${slot.status === 'BUSY' ? 'blue' : 'gray'}`}>
                            {slot.status === 'BUSY' ? 'Make Swappable' : 'Make Busy'}
                          </button>
                        </SlotCard>
                      ))
                    ) : (
                      <p className="muted-small">No official meetings assigned to you.</p>
                    )}
                  </div>

                  <h2 className="title" style={{marginTop: '1rem'}}>My Personal Tasks</h2>
                  <div className="main-grid three-col">
                    {mySlots.length > 0 ? (
                      mySlots.map((slot) => (
                        <SlotCard key={slot.id} event={slot}>
                          <div style={{display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap'}}>
                            <button
                              onClick={() => handleToggleSwappable(slot)}
                              disabled={slot.status === 'SWAP_PENDING'}
                              className={`btn ${slot.status === 'BUSY' ? 'purple' : 'gray'}`}
                            >
                              {slot.status === 'BUSY' ? 'Make Swappable' : 'Make Busy'}
                            </button>

                            <button
                              onClick={() => handleCompleteTask(slot)}
                              disabled={slot.status === 'COMPLETED' || slot.status === 'SWAP_PENDING'}
                              className={`btn ${slot.status === 'COMPLETED' ? 'green' : 'yellow'}`}
                            >
                              {slot.status === 'COMPLETED' ? 'Completed' : 'Task Completed'}
                            </button>

                            <button
                              onClick={() => handleDeleteTask(slot)}
                              disabled={slot.status === 'SWAP_PENDING'}
                              className="btn red"
                            >
                              Delete Task
                            </button>
                          </div>
                        </SlotCard>
                      ))
                    ) : (
                      <p className="muted-small">You have no personal tasks. Create one!</p>
                    )}
                  </div>
                </>
              )}
            </>
          )}

          {/* Marketplace */}
          {page === 'marketplace' && (
            <section>
              <h2 className="title">Find Swaps</h2>
              <div className="main-grid three-col">
                {marketplaceSlots.length > 0 ? (
                  marketplaceSlots.map((slot) => (
                    <SlotCard key={slot.id} event={slot}>
                      <button onClick={() => openModal(slot)} className="btn green">Request Swap</button>
                    </SlotCard>
                  ))
                ) : (
                  <p className="muted-small">No swappable slots available right now.</p>
                )}
              </div>
            </section>
          )}

          {/* Notifications */}
          {page === 'notifications' && (
            <section style={{display: 'grid', gap: '1rem', gridTemplateColumns: '1fr', maxWidth: '100%'}}>
              <div>
                <h2 className="title">Incoming Requests</h2>
                <div style={{display: 'grid', gap: '0.75rem'}}>
                  {incomingRequests.length > 0 ? (
                    incomingRequests.map((req) => (
                      <div key={req.id} className="panel yellow">
                        <p style={{fontWeight: 700, color: 'var(--dark-text)'}}>{req.requesterEmail} wants to swap!</p>
                        <ul style={{marginTop: '0.5rem', fontSize: '0.95rem', color: 'var(--dark-muted-text)'}}>
                          <li><strong>They want:</strong> {req.requestedSlotTitle} ({req.requestedSlotTime})</li>
                          <li><strong>They offer:</strong> {req.offeredSlotTitle} ({req.offeredSlotTime})</li>
                        </ul>
                        <div style={{display: 'flex', gap: '0.875rem', marginTop: '1.25rem', flexWrap: 'wrap'}}>
                          <button onClick={() => handleSwapResponse(req, 'ACCEPTED')} className="btn green">Accept</button>
                          <button onClick={() => handleSwapResponse(req, 'REJECTED')} className="btn gray">Reject</button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="muted-small">No new incoming requests.</p>
                  )}
                </div>
              </div>

              <div>
                <h2 className="title">Outgoing Requests</h2>
                <div style={{display: 'grid', gap: '0.75rem'}}>
                  {outgoingRequests.length > 0 ? (
                    outgoingRequests.map((req) => (
                      <div key={req.id} className="panel gray">
                        <p style={{fontWeight: 700, color: 'var(--dark-text)'}}>Request to {req.responderEmail}</p>
                        <ul style={{marginTop: '0.5rem', fontSize: '0.95rem', color: 'var(--dark-muted-text)'}}>
                          <li><strong>You want:</strong> {req.requestedSlotTitle} ({req.requestedSlotTime})</li>
                          <li><strong>You offered:</strong> {req.offeredSlotTitle} ({req.offeredSlotTime})</li>
                        </ul>
                        <p style={{marginTop: '0.5rem', fontWeight: 600, textAlign: 'center', color: 'var(--dark-muted-text)'}}>Status: {req.status || 'PENDING'}</p>
                      </div>
                    ))
                  ) : (
                    <p className="muted-small">No pending outgoing requests.</p>
                  )}
                </div>
              </div>
            </section>
          )}
        </main>
      </div>

      {isModalOpen && (
        <SwapModal
          mySwappableSlots={[...mySlots, ...officialMeetings].filter((s) => s.status === 'SWAPPABLE')}
          slotToRequest={slotToRequest}
          onClose={closeModal}
          onSendRequest={handleSendSwapRequest}
        />
      )}

      {/* Toast container */}
      <div className="toast-container" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.type}`} role="status">
            {t.message}
          </div>
        ))}
      </div>
    </div>
  );
}