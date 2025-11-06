import React, { useState } from 'react';

// --- Dummy Data ---
// This is our simulated database of all slots for all users.
const initialSlots = [
  // Alice's Slots
  { id: 1, owner: 'Alice', title: 'Team Meeting', time: 'Tue 10:00-11:00 AM', isSwappable: true },
  { id: 2, owner: 'Alice', title: 'Dentist', time: 'Tue 02:00-03:00 PM', isSwappable: false },
  { id: 3, owner: 'Alice', title: 'Focus Block', time: 'Wed 09:00-11:00 AM', isSwappable: true },
  // Bob's Slots
  { id: 4, owner: 'Bob', title: '1-on-1', time: 'Tue 01:00-01:30 PM', isSwappable: true },
  { id: 5, owner: 'Bob', title: 'Focus Block', time: 'Wed 02:00-03:00 PM', isSwappable: true },
  { id: 6, owner: 'Bob', title: 'Code Review', time: 'Thu 11:00-12:00 PM', isSwappable: false },
  // Charlie's Slots
  { id: 7, owner: 'Charlie', title: 'Planning', time: 'Tue 10:00-11:00 AM', isSwappable: false },
  { id: 8, owner: 'Charlie', title: 'Gym', time: 'Wed 03:00-04:00 PM', isSwappable: true },
];

// This is our simulated database of swap requests.
const initialRequests = [
  { id: 1, requesterId: 'Charlie', responderId: 'Alice', requestedSlotId: 3, offeredSlotId: 8, status: 'pending' }
];


// --- Helper Component: SlotCard ---
// A simple card to display slot info. Actions (buttons/toggles) are passed as `children`.
function SlotCard({ slot, children }) {
  return (
    <div className={`p-4 rounded-xl shadow-lg border ${slot.isSwappable ? 'bg-white' : 'bg-gray-100'}`}>
      <h3 className="text-lg font-bold text-gray-800">{slot.title}</h3>
      <p className="text-sm text-gray-600">{slot.time}</p>
      <p className="text-sm text-gray-500">Owner: <span className="font-medium">{slot.owner}</span></p>
      <div className="mt-4">{children}</div>
    </div>
  );
}

// --- Helper Component: SwapModal ---
// This modal pops up when you try to request a swap.
function SwapModal({ mySwappableSlots, slotToRequest, onClose, onSendRequest }) {
  const [selectedOfferId, setSelectedOfferId] = useState(mySwappableSlots[0]?.id || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedOfferId) {
      alert("Please select one of your swappable slots to offer.");
      return;
    }
    onSendRequest(slotToRequest.id, selectedOfferId);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
      <div className="w-full max-w-md p-6 bg-white rounded-xl shadow-2xl">
        <h2 className="text-2xl font-bold text-gray-900">Request Swap</h2>
        <p className="mt-2 text-gray-600">You are requesting:</p>
        <div className="p-4 mt-2 mb-4 bg-gray-100 rounded-lg">
          <h4 className="font-semibold">{slotToRequest.title}</h4>
          <p className="text-sm">{slotToRequest.time}</p>
          <p className="text-sm text-gray-500">Owner: {slotToRequest.owner}</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="offerSlot" className="block text-sm font-medium text-gray-700">
            In exchange for your slot:
          </label>
          {mySwappableSlots.length > 0 ? (
            <>
              <select
                id="offerSlot"
                value={selectedOfferId}
                onChange={(e) => setSelectedOfferId(e.target.value)}
                className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {mySwappableSlots.map(slot => (
                  <option key={slot.id} value={slot.id}>
                    {slot.title} ({slot.time})
                  </option>
                ))}
              </select>
              <div className="flex gap-4 mt-6">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full px-4 py-2 font-semibold text-gray-700 bg-gray-200 rounded-lg shadow-md hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-full px-4 py-2 font-semibold text-white bg-blue-500 rounded-lg shadow-md hover:bg-blue-600"
                >
                  Send Request
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="p-4 mt-2 text-center text-red-700 bg-red-100 rounded-lg">
                You have no swappable slots to offer.
              </p>
               <button
                  type="button"
                  onClick={onClose}
                  className="w-full px-4 py-2 mt-4 font-semibold text-gray-700 bg-gray-200 rounded-lg shadow-md hover:bg-gray-300"
                >
                  Cancel
                </button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}


// --- Main App Component ---
export default function LocalDemo() {
  // --- State ---
  const [allSlots, setAllSlots] = useState(initialSlots);
  const [swapRequests, setSwapRequests] = useState(initialRequests);
  const [currentUser, setCurrentUser] = useState(''); // Simulates a "logged in" user
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [slotToRequest, setSlotToRequest] = useState(null);

  // --- Derived Data ---
  // These are calculated from state, not stored in state.
  const mySlots = allSlots.filter(s => s.owner === currentUser);
  const mySwappableSlots = mySlots.filter(s => s.isSwappable);
  const otherSwappableSlots = allSlots.filter(s => s.owner !== currentUser && s.isSwappable);
  
  // Find requests *for me* that are *pending*
  const incomingRequests = swapRequests.filter(
    r => r.responderId === currentUser && r.status === 'pending'
  );

  // --- Helper Functions ---
  const getSlotById = (id) => allSlots.find(s => s.id === id);

  // --- Logic / Functions ---

  // Simple "login"
  const handleLogin = (name) => {
    setCurrentUser(name);
  };
  const handleLogout = () => {
    setCurrentUser('');
  };

  // Toggles a slot's "swappable" status
  const toggleSwappable = (idToToggle) => {
    setAllSlots(prevSlots =>
      prevSlots.map(slot =>
        slot.id === idToToggle && slot.owner === currentUser
          ? { ...slot, isSwappable: !slot.isSwappable }
          : slot
      )
    );
  };

  // Modal Controls
  const openSwapModal = (slot) => {
    setSlotToRequest(slot);
    setIsModalOpen(true);
  };
  const closeSwapModal = () => {
    setIsModalOpen(false);
    setSlotToRequest(null);
  };

  // Creates a new swap request
  const handleSwapRequest = (requestedSlotId, offeredSlotId) => {
    const requestedSlot = getSlotById(requestedSlotId);
    if (!requestedSlot) return;

    const newRequest = {
      id: swapRequests.length + 1, // Simple ID generation
      requesterId: currentUser,
      responderId: requestedSlot.owner,
      requestedSlotId: requestedSlotId,
      offeredSlotId: parseInt(offeredSlotId), // Ensure it's a number
      status: 'pending',
    };

    setSwapRequests(prev => [...prev, newRequest]);
    closeSwapModal();
  };

  // Accepts a swap
  const handleAcceptSwap = (requestToAccept) => {
    // 1. Update the owners of the slots
    setAllSlots(prevSlots =>
      prevSlots.map(slot => {
        if (slot.id === requestToAccept.requestedSlotId) {
          // This is the slot I'm giving away
          return { ...slot, owner: requestToAccept.requesterId, isSwappable: false };
        }
        if (slot.id === requestToAccept.offeredSlotId) {
          // This is the slot I'm receiving
          return { ...slot, owner: requestToAccept.responderId, isSwappable: false };
        }
        return slot;
      })
    );

    // 2. Update the request status to "accepted"
    setSwapRequests(prevReqs =>
      prevReqs.map(req =>
        req.id === requestToAccept.id ? { ...req, status: 'accepted' } : req
      )
    );
  };

  // Rejects a swap
  const handleRejectSwap = (requestToReject) => {
    // Update the request status to "rejected"
    setSwapRequests(prevReqs =>
      prevReqs.map(req =>
        req.id === requestToReject.id ? { ...req, status: 'rejected' } : req
      )
    );
  };


  // --- JSX (HTML-like) Output ---
  return (
    <div className="min-h-screen p-4 bg-gray-50 font-inter">
      <div className="container p-6 mx-auto bg-white max-w-7xl rounded-xl shadow-md">
        <h1 className="text-4xl font-bold text-center text-blue-600">
          SlotSwapper (Local Demo)
        </h1>
        
        {/* --- Login Section --- */}
        {!currentUser ? (
          <div className="p-4 mt-6 text-center">
            <h2 className="text-xl font-semibold">Please log in to start</h2>
            <div className="flex justify-center gap-4 mt-4">
              <button onClick={() => handleLogin('Alice')} className="px-6 py-2 font-semibold text-white bg-blue-500 rounded-lg shadow-md hover:bg-blue-600">Login as Alice</button>
              <button onClick={() => handleLogin('Bob')} className="px-6 py-2 font-semibold text-white bg-green-500 rounded-lg shadow-md hover:bg-green-600">Login as Bob</button>
              <button onClick={() => handleLogin('Charlie')} className="px-6 py-2 font-semibold text-white bg-purple-500 rounded-lg shadow-md hover:bg-purple-600">Login as Charlie</button>
            </div>
          </div>
        ) : (
          <>
            {/* --- Logged In Header --- */}
            <div className="flex items-center justify-between gap-4 p-4 mt-4 bg-green-100 rounded-lg">
              <p className="text-lg font-semibold text-green-800">
                Welcome, <span className="font-bold">{currentUser}</span>!
              </p>
              <button
                onClick={handleLogout}
                className="px-4 py-2 font-semibold text-white bg-gray-500 rounded-lg shadow-md hover:bg-gray-600"
              >
                Logout
              </button>
            </div>

            {/* --- Main App Layout (3 columns) --- */}
            <div className="grid grid-cols-1 gap-8 mt-8 lg:grid-cols-3">
              
              {/* --- Column 1: My Calendar --- */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 border-b-2 border-blue-500 pb-2 mb-4">
                  My Calendar
                </h2>
                <div className="flex flex-col gap-4">
                  {mySlots.length > 0 ? mySlots.map(slot => (
                    <SlotCard key={slot.id} slot={slot}>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Make Swappable?</span>
                        <button
                          onClick={() => toggleSwappable(slot.id)}
                          className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${
                            slot.isSwappable ? 'bg-green-500' : 'bg-gray-300'
                          }`}
                        >
                          <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${
                            slot.isSwappable ? 'translate-x-6' : 'translate-x-1'
                          }`} />
                        </button>
                      </div>
                    </SlotCard>
                  )) : <p className="text-gray-500">You have no slots.</p>}
                </div>
              </section>

              {/* --- Column 2: Find Swaps --- */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 border-b-2 border-green-500 pb-2 mb-4">
                  Find Swaps
                </h2>
                <div className="flex flex-col gap-4">
                  {otherSwappableSlots.length > 0 ? otherSwappableSlots.map(slot => (
                    <SlotCard key={slot.id} slot={slot}>
                      <button
                        onClick={() => openSwapModal(slot)}
                        className="w-full px-4 py-2 font-semibold text-white bg-green-500 rounded-lg shadow-md hover:bg-green-600"
                      >
                        Request Swap
                      </button>
                    </SlotCard>
                  )) : <p className="text-gray-500">No swappable slots available.</p>}
                </div>
              </section>

              {/* --- Column 3: Notifications --- */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 border-b-2 border-purple-500 pb-2 mb-4">
                  Notifications
                </h2>
                <div className="flex flex-col gap-4">
                  {incomingRequests.length > 0 ? incomingRequests.map(req => {
                    const offeredSlot = getSlotById(req.offeredSlotId);
                    const requestedSlot = getSlotById(req.requestedSlotId);
                    if (!offeredSlot || !requestedSlot) return null; // Data integrity check

                    return (
                      <div key={req.id} className="p-4 bg-yellow-100 rounded-lg shadow-md">
                        <p className="font-semibold text-yellow-900">
                          {req.requesterId} wants to swap!
                        </p>
                        <ul className="mt-2 text-sm list-disc list-inside text-yellow-800">
                          <li>
                            <span className="font-medium">They want:</span> {requestedSlot.title} ({requestedSlot.time})
                          </li>
                          <li>
                            <span className="font-medium">They offer:</span> {offeredSlot.title} ({offeredSlot.time})
                          </li>
                        </ul>
                        <div className="flex gap-2 mt-4">
                          <button
                            onClick={() => handleAcceptSwap(req)}
                            className="w-full px-3 py-1 text-sm font-semibold text-white bg-green-500 rounded-lg shadow hover:bg-green-600"
                          >
                            Accept
                          </button>
                          <button
                            onClick={() => handleRejectSwap(req)}
                            className="w-full px-3 py-1 text-sm font-semibold text-white bg-red-500 rounded-lg shadow hover:bg-red-600"
                          >
                            Reject
                          </button>
                        </div>
                      </div>
                    );
                  }) : <p className="text-gray-500">No new swap requests.</p>}
                </div>
              </section>

            </div>
          </>
        )}
      </div>

      {/* --- Modal --- */}
      {isModalOpen && (
        <SwapModal
          mySwappableSlots={mySwappableSlots}
          slotToRequest={slotToRequest}
          onClose={closeSwapModal}
          onSendRequest={handleSwapRequest}
        />
      )}
    </div>
  );
}
