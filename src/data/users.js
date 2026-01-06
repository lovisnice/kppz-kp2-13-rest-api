const users = [
  {
    id: 1,
    username: "admin",
    email: "admin@demo.com",
    password: "admin123",
    role: "admin",
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    username: "user1",
    email: "user1@demo.com",
    password: "user123",
    role: "user",
    createdAt: new Date().toISOString()
  },
  {
    id: 3,
    username: "user2",
    email: "user2@demo.com",
    password: "user123",
    role: "user",
    createdAt: new Date().toISOString()
  }
];

// token storage (імітація JWT)
const tokens = new Map(); // token -> userId

function sanitizeUser(user) {
  const { password, ...safe } = user;
  return safe;
}

function findByEmail(email) {
  return users.find((u) => u.email.toLowerCase() === String(email).toLowerCase());
}

function findById(id) {
  return users.find((u) => u.id === Number(id));
}

function checkPassword(user, password) {
  return user && user.password === password;
}

function create({ username, email, password }) {
  const newUser = {
    id: users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1,
    username,
    email,
    password,
    role: "user",
    createdAt: new Date().toISOString()
  };
  users.push(newUser);
  return newUser;
}

function generateToken(userId) {
  return `fake-jwt-token-${userId}-${Date.now()}`;
}

function saveToken(userId, token) {
  tokens.set(token, userId);
}

function verifyToken(token) {
  const userId = tokens.get(token);
  if (!userId) return null;
  return findById(userId) || null;
}

function getAll() {
  return users.map(sanitizeUser);
}

module.exports = {
  sanitizeUser,
  findByEmail,
  findById,
  checkPassword,
  create,
  generateToken,
  saveToken,
  verifyToken,
  getAll
};
