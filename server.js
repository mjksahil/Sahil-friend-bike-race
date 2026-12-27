const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const app = express();
const server = http.createServer(app);
const io = new Server(server);
app.use(express.static("public"));
const rooms = new Map();
function code(){ return Math.random().toString(36).slice(2,6).toUpperCase(); }
io.on("connection", socket => {
  socket.on("createRoom", name => {
    let id=code(); while(rooms.has(id)) id=code();
    rooms.set(id,{players:{},started:false});
    socket.join(id); socket.data.room=id; socket.data.player="p1";
    rooms.get(id).players.p1={id:socket.id,name:(name||"Sahil").slice(0,18),progress:0,ready:false};
    socket.emit("roomCreated",{code:id,player:"p1"});
    io.to(id).emit("roomState",rooms.get(id));
  });
  socket.on("joinRoom", ({code:id,name}) => {
    id=String(id||"").toUpperCase();
    const room=rooms.get(id);
    if(!room){socket.emit("errorMsg","Room code nahi mila.");return;}
    if(room.players.p2){socket.emit("errorMsg","Room full hai.");return;}
    socket.join(id); socket.data.room=id; socket.data.player="p2";
    room.players.p2={id:socket.id,name:(name||"Friend").slice(0,18),progress:0,ready:false};
    socket.emit("joinedRoom",{code:id,player:"p2"});
    io.to(id).emit("roomState",room);
  });
  socket.on("ready",()=>{
    const id=socket.data.room, room=rooms.get(id); if(!room)return;
    const p=room.players[socket.data.player]; if(p)p.ready=true;
    if(room.players.p1?.ready && room.players.p2?.ready){room.started=true;room.startAt=Date.now()+3500;io.to(id).emit("raceStart",{startAt:room.startAt});}
    io.to(id).emit("roomState",room);
  });
  socket.on("progress",value=>{
    const id=socket.data.room, room=rooms.get(id); if(!room||!room.started)return;
    const p=room.players[socket.data.player]; if(!p)return;
    p.progress=Math.max(0,Math.min(100,Number(value)||0));
    io.to(id).emit("roomState",room);
    if(p.progress>=100&&!room.winner){room.winner=socket.data.player;io.to(id).emit("winner",{player:room.winner,name:p.name});}
  });
  socket.on("disconnect",()=>{
    const id=socket.data.room, room=rooms.get(id); if(!room)return;
    delete room.players[socket.data.player];
    io.to(id).emit("roomState",room);
    if(!room.players.p1&&!room.players.p2)rooms.delete(id);
  });
});
const port=process.env.PORT||3000;
server.listen(port,()=>console.log("Bike race server on "+port));