import express from "express";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";

const PORT = process.env.PORT || 4100;

const app = express();
app.use(cors());
app.use(express.json());

const httpServer = http.createServer(app);
const io = new Server(httpServer, {
  cors: { origin: "*" },
});

const MEMBER_COLORS = [
  "#E5484D", "#3E63DD", "#30A46C", "#F76B15",
  "#8E4EC6", "#00A2C7", "#E93D82", "#A18072",
];

/**
 * groups: Map<code, {
 *   code: string,
 *   createdAt: number,
 *   destination: { latitude, longitude, label } | null,
 *   members: Map<socketId, { id, name, color, location, updatedAt }>
 * }>
 */
const groups = new Map();

function generateCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I
  let code = "";
  do {
    code = Array.from({ length: 6 }, () =>
      alphabet[Math.floor(Math.random() * alphabet.length)]
    ).join("");
  } while (groups.has(code));
  return code;
}

function serializeGroup(group) {
  return {
    code: group.code,
    destination: group.destination,
    members: [...group.members.values()],
  };
}

function broadcastGroup(group) {
  io.to(group.code).emit("group_state", serializeGroup(group));
}

app.get("/", (_req, res) => {
  res.json({ ok: true, service: "c3-maps-server", groups: groups.size });
});

app.post("/groups", (_req, res) => {
  const code = generateCode();
  groups.set(code, {
    code,
    createdAt: Date.now(),
    destination: null,
    members: new Map(),
  });
  res.json({ code });
});

app.get("/groups/:code", (req, res) => {
  const group = groups.get(req.params.code.toUpperCase());
  if (!group) return res.status(404).json({ error: "Group not found" });
  res.json(serializeGroup(group));
});

io.on("connection", (socket) => {
  let joinedCode = null;

  socket.on("join_group", ({ code, name }, ack) => {
    code = String(code || "").toUpperCase().trim();
    const group = groups.get(code);
    if (!group) {
      ack?.({ error: "Group not found" });
      return;
    }
    joinedCode = code;
    const member = {
      id: socket.id,
      name: String(name || "Traveler").slice(0, 24),
      color: MEMBER_COLORS[group.members.size % MEMBER_COLORS.length],
      location: null,
      updatedAt: Date.now(),
    };
    group.members.set(socket.id, member);
    socket.join(code);
    ack?.({ ok: true, self: member, group: serializeGroup(group) });
    broadcastGroup(group);
  });

  socket.on("update_location", (location) => {
    const group = joinedCode && groups.get(joinedCode);
    if (!group) return;
    const member = group.members.get(socket.id);
    if (!member) return;
    member.location = {
      latitude: location.latitude,
      longitude: location.longitude,
      heading: location.heading ?? null,
      speed: location.speed ?? null,
    };
    member.updatedAt = Date.now();
    broadcastGroup(group);
  });

  socket.on("set_destination", (destination) => {
    const group = joinedCode && groups.get(joinedCode);
    if (!group) return;
    group.destination = destination
      ? {
          latitude: destination.latitude,
          longitude: destination.longitude,
          label: String(destination.label || "Destination").slice(0, 64),
        }
      : null;
    broadcastGroup(group);
  });

  socket.on("leave_group", () => leave());
  socket.on("disconnect", () => leave());

  function leave() {
    const group = joinedCode && groups.get(joinedCode);
    joinedCode = null;
    if (!group) return;
    group.members.delete(socket.id);
    socket.leave(group.code);
    if (group.members.size === 0) {
      // Keep empty groups for an hour so links stay valid, then drop them.
      setTimeout(() => {
        const g = groups.get(group.code);
        if (g && g.members.size === 0) groups.delete(group.code);
      }, 60 * 60 * 1000);
    } else {
      broadcastGroup(group);
    }
  }
});

httpServer.listen(PORT, () => {
  console.log(`C3 Maps server listening on http://0.0.0.0:${PORT}`);
});
