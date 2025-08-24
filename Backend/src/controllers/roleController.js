// src/controllers/roleController.js
const Role = require("../models/Role");

// Create a new role
exports.createRole = async (req, res) => {
  try {
    const { name, permissions } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Role name is required" });
    }

    const existingRole = await Role.findOne({ name });
    if (existingRole) {
      return res.status(400).json({ message: "Role already exists" });
    }

    const newRole = new Role({ name, permissions });
    await newRole.save();

    return res
      .status(201)
      .json({ message: "Role created successfully", newRole });
  } catch (err) {
    console.error("❌ Error creating role:", err);
    return res
      .status(500)
      .json({ message: "Server error", error: err.message });
  }
};

// Get all roles
exports.getRoles = async (req, res) => {
  try {
    const roles = await Role.find();
    res.status(200).json(roles);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Update permissions of a role
exports.updatePermissions = async (req, res) => {
      try {
        const { name, permissions } = req.body; 
        console.log("Received role name:", name); 
    
        // Ensure permissions is an array and is not empty
        if (!Array.isArray(permissions) || permissions.length === 0) {
          return res.status(400).json({ message: "Permissions must be a non-empty array" });
        }
    
        // Case-insensitive search for the role name
        const updatedRole = await Role.findOneAndUpdate(
          { name: { $regex: new RegExp('^' + name + '$', 'i') } }, // Case insensitive search
          { permissions: permissions }, // Update the permissions
          { new: true } // Return the updated role
        );
    
        if (!updatedRole) {
          console.log("Role not found:", name); // Log if the role is not found
          return res.status(404).json({ message: "Role not found" });
        }
    
        console.log("Updated Role:", updatedRole); // Log the updated role data
    
        res.status(200).json(updatedRole); // Return the updated role in the response
      } catch (err) {
        console.error("Error updating permissions:", err); // Log any error that occurs
        return res.status(500).json({ message: "Server error", error: err.message });
      }
    };
    
    
    
    
