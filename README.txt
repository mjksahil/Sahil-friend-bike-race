SAHIL VS FRIEND — 3D BIKE RACE STARTER

This is a real-time two-player web game starter. It includes the two uploaded photos as player profile images, a Three.js 3D-style track and Socket.IO room sync.

IMPORTANT:
- It is a starter prototype, not a published game link yet.
- It needs Node.js hosting with WebSocket/Socket.IO support.
- Both players must open the same deployed website URL on separate phones.
- One player taps Create room and shares the 4-character code; the other taps Join room.
- This prototype syncs room readiness, player progress and winner state. The 3D bikes/track are a lightweight prototype, not production-grade realistic motorcycle physics.

RUN LOCALLY:
1. Install Node.js.
2. Unzip the project.
3. In the project folder run: npm install
4. Run: npm start
5. Open http://localhost:3000

For two phones over the internet, deploy the project to a Node.js host that supports WebSockets, then share the deployed HTTPS URL. Do not share private account credentials.
