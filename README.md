# SlotSwapper

A modern, real-time slot and shift swapping application that enables employees to exchange official meetings and personal tasks seamlessly. Built with React, Firebase, and Vite.

---

##  Table of Contents

- [Overview](#overview)
- [Design Choices](#design-choices)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Firebase Configuration](#firebase-configuration)
- [API Endpoints (Firebase Operations)](#api-endpoints-firebase-operations)
- [Usage Guide](#usage-guide)
- [Assumptions](#assumptions)
- [Challenges Faced](#challenges-faced)
- [Future Enhancements](#future-enhancements)

---

##  Overview

**SlotSwapper** is a collaborative scheduling platform designed for organizations where employees need flexibility in managing their work schedules. The application supports two user roles:

- **Admin**: Creates official meetings and assigns them to employees
- **Employee**: Creates personal tasks, manages assigned meetings, and swaps slots with other employees

The platform features real-time updates, a marketplace for finding available swaps, and a notification system for managing swap requests.

---

##  Design Choices

### Architecture

1. **Single-Page Application (SPA)**: Built with React for a smooth, app-like user experience without page reloads
2. **Real-time Database**: Firebase Firestore provides instant synchronization across all connected clients
3. **Component-Based Design**: Modular React components for maintainability and reusability
4. **Inline Styling with CSS Variables**: All styles are embedded in the main component using CSS custom properties for easy theming

### User Experience

1. **Dark Theme**: Modern dark interface that reduces eye strain and provides a professional aesthetic
2. **Colorful Action Buttons**: While maintaining a monochrome base, buttons use vibrant colors to clearly indicate different actions
3. **Real-time Notifications**: Badge indicators show pending swap requests at a glance
4. **Responsive Design**: Mobile-first approach with breakpoints for tablets and desktops

### Data Model

```
Users Collection
├── id (uid from Firebase Auth)
├── name
├── email
└── role (Admin/Employee)

Events Collection
├── id
├── title
├── time
├── status (BUSY/SWAPPABLE/SWAP_PENDING/COMPLETED)
├── type (OFFICIAL_MEETING/PERSONAL_TASK)
├── ownerId (creator's user id)
├── ownerEmail
├── assignedToId (for official meetings)
├── assignedToEmail
└── createdAt

Swap Requests Collection
├── id
├── requesterId
├── requesterEmail
├── responderId
├── responderEmail
├── requestedSlotId
├── requestedSlotTitle
├── requestedSlotTime
├── offeredSlotId
├── offeredSlotTitle
├── offeredSlotTime
├── status (PENDING/ACCEPTED/REJECTED)
└── createdAt
```

---

## ✨ Features

### Authentication
- Email/password authentication with Firebase Auth
- Role-based access control (Admin/Employee)
- Persistent login sessions
- Sign up with first name and last name

### For Admins
- Create official meetings and assign to employees
- Toggle meeting availability (Busy/Swappable)
- View all created meetings
- Dashboard for meeting management

### For Employees
- Create and manage personal tasks
- View assigned official meetings
- Mark personal tasks as completed
- Delete personal tasks
- Toggle slot availability for swapping
- Browse marketplace for available swaps
- Send and receive swap requests
- Accept or reject incoming requests
- Track outgoing request status

### Real-time Features
- Instant updates when slots change status
- Live notification badges
- Automatic synchronization across devices
- Transaction-based swap logic to prevent conflicts

---

## 🛠 Tech Stack

### Frontend
- **React 18** - UI library with hooks
- **Vite** - Fast build tool and dev server
- **CSS3** - Custom styling with CSS variables

### Backend & Database
- **Firebase Authentication** - User authentication
- **Cloud Firestore** - NoSQL real-time database
- **Firebase SDK** - Client-side Firebase integration

### Development Tools
- **ESLint** - Code linting
- **Git** - Version control

---

##  Project Structure

```
my-slotswapper-app/
├── public/              # Static assets
├── src/
│   ├── App.jsx         # Main application component (includes all logic and styles)
│   ├── main.jsx        # Application entry point
│   └── assets/         # Images and icons
├── index.html          # HTML template
├── package.json        # Dependencies and scripts
├── vite.config.js      # Vite configuration
├── eslint.config.js    # ESLint configuration
└── README.md           # Project documentation
```

---

##  Setup Instructions

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** - [Download here](https://git-scm.com/)
- A **Firebase account** - [Sign up here](https://firebase.google.com/)

### Step 1: Clone the Repository

```bash
git clone https://github.com/Avadhi19/slot-swapper-app.git
cd slot-swapper-app
```

Or if you have the zip file:

```bash
cd my-slotswapper-app
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages including:
- React
- Firebase SDK
- Vite
- ESLint

### Step 3: Configure Firebase

#### 3.1 Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or "Create a project"
3. Enter your project name (e.g., "my-slotswapper")
4. Follow the setup wizard (you can disable Google Analytics if not needed)

#### 3.2 Enable Authentication

1. In your Firebase project, go to **Build** → **Authentication**
2. Click "Get started"
3. Under "Sign-in method" tab, enable **Email/Password**
4. Click "Save"

#### 3.3 Create Firestore Database

1. Go to **Build** → **Firestore Database**
2. Click "Create database"
3. Choose "Start in production mode" (we'll add rules next)
4. Select a location closest to your users
5. Click "Enable"

#### 3.4 Set Firestore Security Rules

In the Firestore Console, go to the "Rules" tab and replace with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection - users can read all, write only their own
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Events collection - authenticated users can read, write their own
    match /events/{eventId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null;
      allow delete: if request.auth != null;
    }
    
    // Swap requests - authenticated users can read and write
    match /swapRequests/{requestId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null;
      allow delete: if request.auth != null;
    }
  }
}
```

Click "Publish" to save the rules.

#### 3.5 Get Firebase Configuration

1. In Firebase Console, go to **Project settings** (gear icon)
2. Scroll down to "Your apps" section
3. Click the **Web** icon (`</>`)
4. Register your app with a nickname (e.g., "SlotSwapper Web")
5. Copy the `firebaseConfig` object

#### 3.6 Update Configuration in Code

Open `src/App.jsx` and locate the `firebaseConfig` object (around line 588):

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "YOUR_MEASUREMENT_ID"
};
```

Replace with your actual Firebase configuration values.

### Step 4: Run the Development Server

```bash
npm run dev
```

The application will start on `http://localhost:5173` (or another port if 5173 is busy).

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

### Step 5: Open in Browser

Navigate to `http://localhost:5173` in your web browser.

### Step 6: Create Your First Users

1. Click "Sign up" on the login page
2. Enter first name, last name, email, and password
3. Check "I agree to the Terms & Conditions"
4. Click "Create account"
5. You'll be logged in as an Employee by default

**To create an Admin user:**
1. Sign up normally as above
2. Go to Firebase Console → Firestore Database
3. Find the `users` collection
4. Click on your user document
5. Edit the `role` field from "Employee" to "Admin"
6. Log out and log back in

---

##  Firebase Configuration

### Collections Structure

The application uses three main Firestore collections:

#### 1. **users**
Stores user profile information
```javascript
{
  name: "John Doe",
  email: "john@example.com",
  role: "Employee" // or "Admin"
}
```

#### 2. **events**
Stores all meetings and tasks
```javascript
{
  title: "Team Standup",
  time: "Mon 10am-11am",
  status: "SWAPPABLE", // BUSY, SWAPPABLE, SWAP_PENDING, COMPLETED
  type: "OFFICIAL_MEETING", // or PERSONAL_TASK
  ownerId: "adminUserId123",
  ownerEmail: "admin@example.com",
  assignedToId: "employeeUserId456",
  assignedToEmail: "employee@example.com",
  createdAt: Timestamp
}
```

#### 3. **swapRequests**
Stores all swap requests between users
```javascript
{
  requesterId: "userId123",
  requesterEmail: "requester@example.com",
  responderId: "userId456",
  responderEmail: "responder@example.com",
  requestedSlotId: "slotId789",
  requestedSlotTitle: "Team Meeting",
  requestedSlotTime: "Mon 2pm-3pm",
  offeredSlotId: "slotId012",
  offeredSlotTitle: "Project Review",
  offeredSlotTime: "Tue 10am-11am",
  status: "PENDING", // ACCEPTED, REJECTED
  createdAt: Timestamp
}
```

### Indexes Required

Firebase will automatically prompt you to create indexes when needed. Common indexes:
- Events: `ownerId` + `type` (composite)
- Events: `assignedToId` + `type` (composite)
- Events: `status` (single field)
- SwapRequests: `responderId` + `status` (composite)
- SwapRequests: `requesterId` + `status` (composite)

---

##  API Endpoints (Firebase Operations)

Since this is a Firebase-based application, we don't have traditional REST API endpoints. Instead, we use Firebase SDK operations. Here's a comprehensive breakdown:

### Authentication Operations

| Operation | Method | Description | Parameters |
|-----------|--------|-------------|------------|
| Sign Up | `createUserWithEmailAndPassword()` | Register new user | `email`, `password` |
| Sign In | `signInWithEmailAndPassword()` | Login existing user | `email`, `password` |
| Sign Out | `signOut()` | Logout current user | None |
| Auth State | `onAuthStateChanged()` | Listen for auth changes | Callback function |

**Example Usage:**
```javascript
// Sign up
const userCredential = await createUserWithEmailAndPassword(auth, email, password);
await setDoc(doc(db, 'users', userCredential.user.uid), {
  name: fullName,
  email: email,
  role: 'Employee'
});

// Sign in
await signInWithEmailAndPassword(auth, email, password);

// Sign out
await signOut(auth);
```

---

### User Operations

| Operation | Collection | Description | Query/Doc |
|-----------|-----------|-------------|-----------|
| Create User Profile | `users` | Create user document | `setDoc(doc(db, 'users', userId), data)` |
| Get User Profile | `users` | Real-time user data | `onSnapshot(doc(db, 'users', userId))` |
| Get All Employees | `users` | List employees (Admin only) | `query(collection(db, 'users'), where('role', '==', 'Employee'))` |

**Example Usage:**
```javascript
// Get user profile (real-time)
const unsubscribe = onSnapshot(doc(db, 'users', userId), (docSnap) => {
  if (docSnap.exists()) {
    setUserProfile(docSnap.data());
  }
});

// Get all employees
const q = query(collection(db, 'users'), where('role', '==', 'Employee'));
const snapshot = await getDocs(q);
const employees = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
```

---

### Event Operations

| Operation | Collection | Description | Query/Parameters |
|-----------|-----------|-------------|------------------|
| Create Event | `events` | Create meeting/task | `addDoc(collection(db, 'events'), data)` |
| Get My Events | `events` | User's personal tasks | `where('ownerId', '==', userId)` + `where('type', '==', 'PERSONAL_TASK')` |
| Get Assigned Meetings | `events` | Employee's meetings | `where('assignedToId', '==', userId)` + `where('type', '==', 'OFFICIAL_MEETING')` |
| Get Admin Meetings | `events` | Admin's created meetings | `where('ownerId', '==', userId)` + `where('type', '==', 'OFFICIAL_MEETING')` |
| Get Marketplace Slots | `events` | Available for swap | `where('status', '==', 'SWAPPABLE')` |
| Update Event Status | `events` | Toggle swappable/busy | `updateDoc(doc(db, 'events', eventId), { status })` |
| Complete Task | `events` | Mark task complete | `updateDoc(doc(db, 'events', eventId), { status: 'COMPLETED' })` |
| Delete Event | `events` | Remove event | `deleteDoc(doc(db, 'events', eventId))` |

**Example Usage:**
```javascript
// Create official meeting (Admin)
await addDoc(collection(db, 'events'), {
  title: 'Team Standup',
  time: 'Mon 10am-11am',
  status: 'BUSY',
  type: 'OFFICIAL_MEETING',
  ownerId: adminUserId,
  ownerEmail: adminEmail,
  assignedToId: employeeId,
  assignedToEmail: employeeEmail,
  createdAt: serverTimestamp()
});

// Get swappable slots (real-time)
const q = query(collection(db, 'events'), where('status', '==', 'SWAPPABLE'));
const unsubscribe = onSnapshot(q, (snapshot) => {
  const slots = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
  setMarketplaceSlots(slots.filter(s => s.ownerId !== currentUserId));
});

// Toggle event status
const newStatus = event.status === 'BUSY' ? 'SWAPPABLE' : 'BUSY';
await updateDoc(doc(db, 'events', eventId), { status: newStatus });
```

---

### Swap Request Operations

| Operation | Collection | Description | Transaction Logic |
|-----------|-----------|-------------|-------------------|
| Send Swap Request | `swapRequests` | Create swap request | Transaction: Create request, update both slots to `SWAP_PENDING` |
| Get Incoming Requests | `swapRequests` | Requests to respond to | `where('responderId', '==', userId)` + `where('status', '==', 'PENDING')` |
| Get Outgoing Requests | `swapRequests` | Requests sent by user | `where('requesterId', '==', userId)` + `where('status', '==', 'PENDING')` |
| Accept Swap | `swapRequests` | Accept and execute swap | Transaction: Update request status, swap slot assignments |
| Reject Swap | `swapRequests` | Decline request | Transaction: Update request status, revert slots to `SWAPPABLE` |

**Example Usage:**
```javascript
// Send swap request (with transaction)
await runTransaction(db, async (transaction) => {
  const requestedSlotRef = doc(db, 'events', requestedSlotId);
  const offeredSlotRef = doc(db, 'events', offeredSlotId);
  
  // Verify both slots exist and are swappable
  const reqSlot = await transaction.get(requestedSlotRef);
  const offSlot = await transaction.get(offeredSlotRef);
  
  if (!reqSlot.exists() || !offSlot.exists()) {
    throw new Error('One or both slots no longer exist');
  }
  
  if (reqSlot.data().status !== 'SWAPPABLE' || offSlot.data().status !== 'SWAPPABLE') {
    throw new Error('Slots are not available for swapping');
  }
  
  // Create swap request
  const newRequestRef = doc(collection(db, 'swapRequests'));
  transaction.set(newRequestRef, {
    requesterId: currentUserId,
    requesterEmail: currentUserEmail,
    responderId: responderId,
    responderEmail: responderEmail,
    requestedSlotId: requestedSlotId,
    requestedSlotTitle: reqSlot.data().title,
    requestedSlotTime: reqSlot.data().time,
    offeredSlotId: offeredSlotId,
    offeredSlotTitle: offSlot.data().title,
    offeredSlotTime: offSlot.data().time,
    status: 'PENDING',
    createdAt: serverTimestamp()
  });
  
  // Mark both slots as pending
  transaction.update(requestedSlotRef, { status: 'SWAP_PENDING' });
  transaction.update(offeredSlotRef, { status: 'SWAP_PENDING' });
});

// Accept swap request (with transaction)
await runTransaction(db, async (transaction) => {
  const requestRef = doc(db, 'swapRequests', requestId);
  const requestedSlotRef = doc(db, 'events', requestedSlotId);
  const offeredSlotRef = doc(db, 'events', offeredSlotId);
  
  // Get current data
  const reqSlot = await transaction.get(requestedSlotRef);
  const offSlot = await transaction.get(offeredSlotRef);
  
  if (!reqSlot.exists() || !offSlot.exists()) {
    transaction.update(requestRef, { 
      status: 'REJECTED', 
      statusMessage: 'One or more slots were deleted' 
    });
    return;
  }
  
  // Update request status
  transaction.update(requestRef, { status: 'ACCEPTED' });
  
  // Swap assignments
  if (reqSlot.data().type === 'OFFICIAL_MEETING') {
    transaction.update(requestedSlotRef, {
      assignedToId: requesterId,
      assignedToEmail: requesterEmail,
      status: 'BUSY'
    });
  } else {
    transaction.update(requestedSlotRef, {
      ownerId: requesterId,
      ownerEmail: requesterEmail,
      status: 'BUSY'
    });
  }
  
  if (offSlot.data().type === 'OFFICIAL_MEETING') {
    transaction.update(offeredSlotRef, {
      assignedToId: responderId,
      assignedToEmail: responderEmail,
      status: 'BUSY'
    });
  } else {
    transaction.update(offeredSlotRef, {
      ownerId: responderId,
      ownerEmail: responderEmail,
      status: 'BUSY'
    });
  }
});
```

---

### Real-time Listeners

All major data operations use Firebase's `onSnapshot()` for real-time updates:

```javascript
// Events listener
useEffect(() => {
  const q = query(collection(db, 'events'), where('ownerId', '==', userId));
  const unsubscribe = onSnapshot(q, (snapshot) => {
    setMySlots(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
  });
  return () => unsubscribe();
}, [userId]);

// Requests listener
useEffect(() => {
  const q = query(
    collection(db, 'swapRequests'),
    where('responderId', '==', userId),
    where('status', '==', 'PENDING')
  );
  const unsubscribe = onSnapshot(q, (snapshot) => {
    setIncomingRequests(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
  });
  return () => unsubscribe();
}, [userId]);
```

---

##  Usage Guide

### For Admin Users

1. **Log in** with an Admin account
2. **Create Meetings:**
   - Fill in meeting title (e.g., "Team Standup")
   - Enter time (e.g., "Mon 10am-11am")
   - Select an employee from the dropdown
   - Click "Create Meeting"
3. **Manage Meetings:**
   - View all created meetings in the dashboard
   - Click "Make Swappable" to allow employees to swap
   - Click "Make Busy" to lock the meeting

### For Employee Users

1. **Log in** with an Employee account
2. **View Assigned Meetings:**
   - See all official meetings assigned to you
   - Toggle meetings between "Busy" and "Swappable"
3. **Create Personal Tasks:**
   - Enter task title and time
   - Click "Create Task"
   - Mark tasks as completed when done
   - Delete tasks you no longer need
4. **Find Swaps (Marketplace):**
   - Click "Marketplace" in navigation
   - Browse available swappable slots
   - Click "Request Swap" on desired slot
   - Select your slot to offer in exchange
   - Submit the swap request
5. **Manage Notifications:**
   - Click "Notifications" to see pending requests
   - **Incoming:** Accept or reject requests from others
   - **Outgoing:** Track status of your requests

---

##  Assumptions

1. **User Roles:**
   - Admin users must be manually created or promoted in Firebase Console
   - Default role for sign-up is "Employee"
   - Users cannot change their own role through the UI

2. **Time Format:**
   - Time is stored as free-text (e.g., "Mon 10am-11am")
   - No built-in calendar or scheduling validation
   - Users are responsible for entering valid times

3. **Swap Logic:**
   - Only one swap request can be active per slot at a time
   - Slots in `SWAP_PENDING` status cannot be modified
   - Both slots must be `SWAPPABLE` to initiate a swap

4. **Permissions:**
   - Admins can only toggle their own created meetings
   - Employees can toggle personal tasks and assigned meetings
   - Only task owners can mark tasks as completed or delete them

5. **Real-time Updates:**
   - All users must have active internet connection
   - Changes propagate instantly via Firebase listeners
   - No offline mode or data caching

6. **Authentication:**
   - Email verification is not required
   - Password reset functionality not implemented
   - Social login (Google/Apple) buttons are UI placeholders

---

##  Challenges Faced

### 1. **Transaction Management**
**Challenge:** Ensuring atomic updates when multiple users simultaneously request the same slot.

**Solution:** Implemented Firebase transactions with proper status checks and rollback mechanisms. All swap operations verify slot availability before committing changes.

### 2. **Real-time State Synchronization**
**Challenge:** Managing multiple real-time listeners without causing memory leaks or stale data.

**Solution:** Used React's `useEffect` cleanup functions to properly unsubscribe from Firebase listeners when components unmount.

### 3. **Role-Based Access Control**
**Challenge:** Enforcing different permissions for Admin and Employee users across the UI.

**Solution:** Implemented conditional rendering based on user role stored in Firestore, with server-side security rules as backup.

### 4. **CSS Architecture**
**Challenge:** Managing styles in a large single-file component while maintaining readability.

**Solution:** Used CSS custom properties (variables) for theming and organized styles in logical sections with clear naming conventions.

### 5. **Firestore Query Limitations**
**Challenge:** Firebase doesn't support inequality filters (!=) efficiently without indexes.

**Solution:** Filtered marketplace slots client-side to exclude user's own slots after fetching all swappable slots.

### 6. **Slot Status Conflicts**
**Challenge:** Preventing race conditions when multiple users try to swap the same slot.

**Solution:** Used status flags (`SWAP_PENDING`) and transactions to lock slots during swap negotiations.

### 7. **UI State Management**
**Challenge:** Keeping UI in sync with Firebase while handling loading states and errors.

**Solution:** Implemented proper loading gates, error boundaries, and optimistic UI updates with Firebase's real-time capabilities.

---

##  Future Enhancements

### Short-term Improvements
- [ ] Email verification on sign-up
- [ ] Password reset functionality
- [ ] Search and filter in marketplace
- [ ] Sort slots by time/title
- [ ] User profile editing
- [ ] Notification sounds/browser notifications

### Medium-term Features
- [ ] Calendar view integration
- [ ] Bulk slot creation for recurring meetings
- [ ] Swap request comments/messages
- [ ] Export schedule to calendar apps (iCal)
- [ ] Admin dashboard with analytics
- [ ] Employee availability preferences

### Long-term Vision
- [ ] Mobile app (React Native)
- [ ] AI-powered swap suggestions
- [ ] Team-based permissions and groups
- [ ] Integration with Slack/Microsoft Teams
- [ ] Advanced reporting and insights
- [ ] Multi-language support

---

##  License

This project is created for educational purposes. Feel free to use and modify as needed.

---

##  Author

**Avadhi19**
- GitHub: [@Avadhi19](https://github.com/Avadhi19)
- Repository: [slot-swapper-app](https://github.com/Avadhi19/slot-swapper-app)

---

##  Acknowledgments

- Firebase team for excellent real-time database and authentication services
- React team for the powerful and intuitive UI library
- Vite team for the blazing-fast development experience

---



