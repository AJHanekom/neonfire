import db from "../db/index.js";

// =======================================================
// POST /users - Create a new user
// =======================================================
export async function createUser(req, res, next) {
  const { username, email, firstName, lastName } = req.body;

  // Basic Input Validation
  if (!username || !email) {
    return res
      .status(400)
      .json({ status: "fail", message: "Username and email are required." });
  }

  try {
    const userData = {
      username,
      email,
      // Use optional fields if provided, otherwise they will be null/undefined and rely on DB defaults/constraints
      first_name: firstName,
      last_name: lastName,
    };

    const [id] = await db("users").insert(userData);

    // Respond with the newly created user ID and data
    res.status(201).json({
      status: "success",
      message: "User created successfully",
      data: { id, username, email, first_name: firstName, last_name: lastName },
    });
  } catch (err) {
    console.error("Error creating user:", err);
    // Pass the error to the global error handler
    next(err);
  }
}

// =======================================================
// PUT /users/:id - Update user by email
// =======================================================
export async function updateUserByEmail(req, res, next) {
  const { email } = req.params;
  const updateData = req.body;

  try {
    const updatedCount = await db("users")
      .where("email", email)
      .update(updateData);

    if (updatedCount === 0) {
      return res
        .status(404)
        .json({ status: "fail", message: "User not found." });
    }

    res.status(200).json({
      status: "success",
      message: "User updated successfully",
      data: { email, ...updateData },
    });
  } catch (err) {
    console.error("Error updating user by email:", err);
    next(err);
  }
}

// =======================================================
// PUT /users/:id - Update user by id
// =======================================================
export async function updateUserById(req, res, next) {
  const { id } = req.params;
  const updateData = req.body;

  try {
    const updatedCount = await db("users").where("id", id).update(updateData);

    if (updatedCount === 0) {
      return res
        .status(404)
        .json({ status: "fail", message: "User not found." });
    }

    res.status(200).json({
      status: "success",
      message: "User updated successfully",
      data: { id, ...updateData },
    });
  } catch (err) {
    console.error("Error updating user:", err);
    next(err);
  }
}

// =======================================================
// GET /users - Retrieve all users
// =======================================================
export async function getAllUsers(req, res, next) {
  try {
    const users = await db("users").select(
      "id",
      "username",
      "email",
      "first_name",
      "last_name",
      "created_at"
    );

    res.status(200).json({
      status: "success",
      results: users.length,
      data: { users },
    });
  } catch (err) {
    console.error("Error fetching users:", err);
    next(err);
  }
}

// =======================================================
// DELETE /users/:id - Delete user by id
// =======================================================
export async function deleteUserById(req, res, next) {
  const { id } = req.params;

  try {
    const deletedCount = await db("users").where("id", id).del();

    if (deletedCount === 0) {
      return res
        .status(404)
        .json({ status: "fail", message: `User with ID ${id} not found.` });
    }

    // 204 No Content is ideal for successful deletion
    res.status(204).send();
  } catch (err) {
    console.error("Error deleting user by ID:", err);
    next(err);
  }
}

// =======================================================
// DELETE /users/email/:email - Delete user by email
// =======================================================
export async function deleteUserByEmail(req, res, next) {
  const { email } = req.params;

  try {
    const deletedCount = await db("users").where("email", email).del();

    if (deletedCount === 0) {
      return res.status(404).json({
        status: "fail",
        message: `User with email ${email} not found.`,
      });
    }

    res.status(204).send();
  } catch (err) {
    console.error("Error deleting user by email:", err);
    next(err);
  }
}

// =======================================================
// DELETE /users - Delete all users
// =======================================================
export async function deleteAllUsers(req, res, next) {
  try {
    await db("users").del();
    res.status(204).send();
  } catch (err) {
    console.error("Error deleting all users:", err);
    next(err);
  }
}
