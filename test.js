require('./db'); // MongoDB se connect
const User = require('./userModel');

// ✅ CREATE (register)
async function createUser() {
  const user = new User({
    username: "kashish123",
    password: "123456", // plain text for now
    role: "manufacturer"
  });

  await user.save();
  console.log("✅ User Created:", user);
}

// ✅ READ (get all users)
async function getUsers() {
  const users = await User.find();
  console.log("📄 All Users:", users);
}

// ✅ UPDATE (change password)
async function updateUser() {
  const updated = await User.updateOne(
    { username: "kashish123" },
    { password: "updated123" }
  );
  console.log("✏️ User Updated:", updated);
}

// ✅ DELETE (remove user)
async function deleteUser() {
  const deleted = await User.deleteOne({ username: "kashish123" });
  console.log("🗑️ User Deleted:", deleted);
}

// 👇👇 Yaha call karo jo function test karna ho
createUser();
// getUsers();
// updateUser();
// deleteUser();
