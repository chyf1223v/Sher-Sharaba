const express = require("express");
const router = express.Router();
const userSchema = require("../models/storySch");
const upload = require("../Utils/multerConfig");
const Author = require("../models/AuthorName");
const TopAuth = require("../models/topAuthor"); 
const Event = require("../models/EventsSch");
const Reader = require("../models/ReaderRS");
const Submission = require("../models/MagazineSch");
const  Partnership  = require("../models/PartnerSc");
const  AuthUser  = require("../models/Authentication.js");
const { SignUpvalidation, Loginvalidation } = require("../middelweres/Authentications.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const RoleUsers = require("../models/RoleSchema.js")
const Role = require('../models/Role'); 
const UserQuery = require('../models/UserQuary.js');
const ensureAuthenticated = require("../middelweres/AuthE.js");



const { createRole, getRoles, updatePermissions } = require('../controllers/roleController');




// const Reader = require("../models/ReaderAprove.js");

router.post(
  "/submit",
  upload.fields([
    { name: "coverImage", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      // 🧾 Destructure files safely
      const coverImageFile = req.files?.coverImage?.[0];
      const thumbnailFile = req.files?.thumbnail?.[0];

      // 🛑 Validate file presence
      if (!coverImageFile || !thumbnailFile) {
        return res.status(400).json({
          success: false,
          message: "Cover image and thumbnail are required",
        });
      }

      // ✅ Construct story object
      const newStory = await userSchema.create({
        coverImage: coverImageFile.filename,
        thumbnail: thumbnailFile.filename,
        ...req.body,
      });

      console.log("Story created:", newStory);
      return res.status(201).json({
        success: true,
        message: "Story has been created successfully",
        data: newStory,
      });
    } catch (err) {
      console.error("Failed to create story:", err.message);
      return res.status(500).json({
        success: false,
        message: "Failed to create story",
        error: err.message,
      });
    }
  }
);


router.get("/GetStoryData", async (req, res) => {
  try {
    const allStoryData = await userSchema.find().sort({ createdAt: -1 }); // Optional: sort newest first

    if (!allStoryData || allStoryData.length === 0) {
      return res.status(404).json({
        message: "No stories found",
        data: [],
      });
    }

    res.status(200).json({
      success: true,
      message: "All stories fetched successfully",
      count: allStoryData.length,
      data: allStoryData,
    });
  } catch (err) {
    console.error("Failed to get stories:", err.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch stories",
      error: err.message,
    });
  }
});


//////////////// all auther name api ////////

router.post("/ListAuther", async (req, res) => {
  try {
    const { authors } = req.body; // Extract the authors field

    if (!authors) {
      return res.status(400).json({ message: "Author name is required" });
    }

    // Create and save a new author
    const newAuthor = await Author.create({ authors: req.body.authors });

    res
      .status(201)
      .json({ message: "Author created successfully", data: newAuthor });
  } catch (err) {
    console.error("Failed to save author:", err.message);
    res
      .status(500)
      .json({ message: "Failed to save author", error: err.message });
  }
});

///////////////////////// top 10 Autyhors name api /////////////

router.post("/TopTenAuthor", async (req, res) => {
  try {
    const { authors } = req.body; // Extract authors array from request

    if (!authors || authors.length === 0) {
      return res
        .status(400)
        .json({ message: "At least one author is required" });
    }

    // Save authors to MongoDB
    const newTopAuthor = await TopAuth.create({ TopAuth: authors });

    res
      .status(201)
      .json({ message: "Authors saved successfully", data: newTopAuthor });
  } catch (err) {
    console.error("Failed to save authors:", err.message);
    res
      .status(500)
      .json({ message: "Failed to save authors", error: err.message });
  }
});

router.post("/deleteAuthor", async (req, res) => {
  try {
    const { authors } = req.body;
    if (!authors) {
      const deletestroy = await userSchema.deleteMany({});
      console.log("auther", deletestroy);
      return res.status(200).json({ msg: "delete" });
    }
  } catch (err) {
    console.log(err);
  }
});
router.get("/getData", async (req, res) => {
  try {
    const allStories = await userSchema.find();
    console.log(allStories);
    res
      .status(200)
      .json({ message: "Stories fetched successfully", stories: allStories });
  } catch (err) {
    console.error("Failed to get stories:", err.message);
    res
      .status(500)
      .json({ message: "Failed to get stories", error: err.message });
  }
});


router.post("/EventsPost", async (req, res) => {
  try {
const { event, type, date, time, location, theme } = req.body;

   const newEvent = await Event.create({ event, type, date, time, location, theme });

    if (!newEvent) {
      return res.status(404).json({ message: "No event found" });
    }

    return res
      .status(201)
      .json({ message: "Event added successfully", newEvent });
  } catch (err) {
    console.error("Internal server error: " + err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/EventsGet", async (req, res) => {
  try {
    const events = await Event.find().sort({ date: -1 }); // तारीख के हिसाब से नवीनतम पहले

    if (!events || events.length === 0) {
      return res.status(404).json({ message: "No events found" });
    }

    return res.status(200).json({ message: "Events fetched successfully", events });
  } catch (err) {
    console.error("Internal server error: " + err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

////////////////////////////////////  Reader routes   //////////////////////

router.post("/Reader-Data", async (req, res) => {
  try {
    const { name, email, mobile, interestedIn } = req.body;

    const existingReader = await Reader.findOne({ email });
    if (existingReader) {
      return res
        .status(400)
        .json({ message: "This email has already submitted a request." });
    }

    const mobileRegex = /^[0-9]{10}$/;
    if (!mobileRegex.test(mobile)) {
      return res
        .status(400)
        .json({ message: "Please enter a valid 10-digit mobile number." });
    }

    const newReader = new Reader({
      name,
      email,
      mobile,
      interestedIn,
    });

    await newReader.save();
    res
      .status(201)
      .json({
        message: "Reader request submitted successfully.",
        data: newReader,
      });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
});

router.get("/GetReader", async (req, res) => {
  try {
    const allReaderData = await Reader.find();

    console.log("Fetched Reader Data:", allReaderData); 

    res.status(200).json({
      message: "Reader data fetched successfully",
      data: allReaderData,
    });
  } catch (err) {
    console.error("Error fetching reader data:", err); 
    res.status(500).json({
      message: "Failed to get reader data",
      error: err.message,
    });
  }
});

router.post("/Magazine", async (req, res) => {
  try {
    const {
      name,
      email,
      mobile,
      writeUp,
      genre,
      theme,
      address,
      lastPublishDate,
      referenceFrom,
      payNow,
    } = req.body;

    const existingUser = await Submission.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "This user has already submitted a request." });
    }

    const mobileRegex = /^[0-9]{10}$/;
    if (!mobileRegex.test(mobile)) {
      return res.status(400).json({ message: "Please enter a valid 10-digit mobile number." });
    }

    const newSubmission = new Submission({
      name,
      email,
      mobile,
      writeUp,
      genre,
      theme,
      address,
      lastPublishDate,
      referenceFrom,
      payNow,
    });
    await newSubmission.save();

    res.status(201).json({ message: "Magazine submission successful.", data: newSubmission });
  } catch (error) {
    console.error("Error processing request:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

router.get("/GetMagazine", async (req, res) => {
  try {
    const allSubmissionData = await Submission.find();
    console.log("Fetched Magazine Submission Data:", allSubmissionData);
    
    return res.status(200).json(allSubmissionData);
  } catch (error) {
    console.error("Error fetching data:", error);
    return res.status(500).json({ message: "Failed to fetch data" });
  }
});

router.post('/Partners', async (req, res) => {
  try {
    const partnershipData = {
      name: req.body.name,
      contactPerson: req.body.contactPerson,
      email: req.body.email,
      phone: req.body.phone,
      website: req.body.website,
      location: req.body.location,
      
      partnershipTypes: {
        financePartner: req.body.financePartner,
        resourcePartner: req.body.resourcePartner,
        teamPartner: req.body.teamPartner,
        otherPartner: req.body.otherPartner,
        otherPartnerDetails: req.body.otherPartnerDetails
      },
      partnerRole: req.body.partnerRole,

      financeDetails: {
        contributionAmount: req.body.contributionAmount,
        paymentMode: req.body.paymentMode,
        fundingConditions: req.body.fundingConditions,
        totalDonationAmount: req.body.totalDonationAmount,
        donationFrequency: req.body.donationFrequency
      },

      resourceDetails: {
        resourceTypes: req.body.resourceType,
        resourceAvailability: req.body.resourceAvailability,
        resourceQuantity: req.body.resourceQuantity,
        resourceDescription: req.body.resourceDescription
      },

      teamDetails: {
        servicesProvided: req.body.servicesProvided,
        collaborationMode: req.body.collaborationMode,
        serviceDuration: req.body.serviceDuration,
        workHours: req.body.workHours,
        workTiming: req.body.workTiming
      },

      experience: req.body.experience,
      reason: req.body.reason,
      additionalComments: req.body.additionalComments,
      
      agreement: req.body.agreement,
      infoAccurate: req.body.infoAccurate
    };

    const newPartnership = new Partnership(partnershipData);
    
    // Save to database
    const savedPartnership = await newPartnership.save();
    
    // Respond with saved data
    res.status(201).json({
      message: 'Partnership submitted successfully',
      partnership: savedPartnership
    });
  } catch (error) {
    console.error('Partnership Submission Error:', error);
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        message: 'Validation Error',
        errors: errors
      });
    } 
    
    // Generic error response
    res.status(500).json({
      message: 'Error submitting partnership',
      error: error.message
    });
  }
});

router.get('/PartnersData', async (req, res) => {
  try {
    // Retrieve all partnership records from the database
    const partnerships = await Partnership.find();

    // Respond with the data
    res.status(200).json({
      message: 'Partnerships fetched successfully',
      partnerships: partnerships
    });
  } catch (error) {
    console.error('Error Fetching Partnerships:', error);
    
    // Handle potential errors
    res.status(500).json({
      message: 'Error fetching partnerships',
      error: error.message
    });
  }
});

router.get("/Ping",  async (req, res) => {
  res.json({ message: "Ping Successful" });
})

router.post('/role/create', createRole);  
router.get('/role', getRoles);          
router.post('/role/update-permissions', updatePermissions);



router.post("/Signup", SignUpvalidation, async(req, res) => {
  try {
    const { username, email, password } = req.body;

    const existingUser = await AuthUser.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists", success: false });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new AuthUser({
      username,
      email,
      password: hashedPassword
    });

    await newUser.save();

    res.status(201).json({ message: "User created successfully", success: true });

  } catch (err) {
    console.error("Error creating user:", err);
    res.status(500).json({ message: "Internal server error", success: false });
  }
});

router.post("/Login", Loginvalidation, async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Step 1: Find the user in the AuthUsers collection by email
    const existingUser = await AuthUser.findOne({ email });
    const errorMsg = "Invalid email or password";
    
    if (!existingUser) {
      return res.status(400).json({ message: errorMsg, success: false });
    }
    
    // Step 2: Compare the password
    const isPasswordValid = await bcrypt.compare(password, existingUser.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: errorMsg, success: false });
    }
    
    // Step 3: Fetch the role name from the user data
    const userRole = existingUser.role;  // This will be something like 'user' or 'admin'
    
    // Step 4: Fetch the corresponding role permissions from the Roles collection
    const roleData = await Role.findOne({ name: userRole });  // Assuming 'name' is the key for role name
    if (!roleData) {
      return res.status(400).json({ message: "Role not found", success: false });
    }
    
    // Step 5: Generate JWT Token
    const jwtToken = jwt.sign(
      {
        email: existingUser.email,
        id: existingUser._id,
        role: userRole,         // Pass the user's role in the token
        permissions: roleData.permissions,  // Attach the role's permissions
      },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );
    
    res.status(200).json({
      message: "Login successful",
      success: true,
      jwtToken,
      email: existingUser.email,
      username: existingUser.username,
      role: userRole,  
      permissions: roleData.permissions,  
    })
  } catch (err) {
    console.error("Error logging in user:", err);
    res.status(500).json({ message: "Internal server error", success: false });
  }
})

router.get('/User/:category/:id', async (req, res) => {
  const { category, id } = req.params;

  try {
    let user;
    switch (category) {
      case 'reader':
        user = await Reader.findById(id);
        break;
      case 'magazine':
        user = await Submission.findById(id);
        break;
      case 'partner':
        user = await Partnership.findById(id);
        break;
      default:
        return res.status(400).json({ message: "Invalid category" });
    }

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (err) {
    console.error("Error fetching user:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

 


      // demo apiss          /////////////////////////

      router.post('/roles', async (req, res) => {
        try {
          const { roleId, roleName } = req.body;
      
          // Validation (optional)
          if (!roleId || !roleName) {
            return res.status(400).json({ error: 'roleId and roleName are required' });
          }
      
          const newRole = new RoleUsers({ roleId, roleName });
          await newRole.save();
      
          res.status(201).json(newRole);
        } catch (error) {
          res.status(400).json({ error: error.message });
        }
      });

      router.post('/quary', async (req, res) => {
        try {
          const { email, role, permissions } = req.body;
          const newQuery = new UserQuery({ email, role, permissions });
          await newQuery.save();
          res.status(201).json({ message: 'User query saved successfully!' });
        } catch (error) {
          console.error('Error saving user query:', error);
          res.status(500).json({ error: 'Server Error' });
        }
      });
      
      router.get('/GetQuary', async (req, res) => {
        try {
          const queries = await UserQuery.find(); 
      
          res.status(200).json(queries);
        } catch (error) {
          console.error('Error fetching user queries:', error);
          res.status(500).json({ error: 'Server Error' });
        }
      });
      

      router.put('/UpdateQueryStatus/:id', async (req, res) => {
        try {
          const { id } = req.params;
          const { status, rejectionReason } = req.body;
      
          const query = await QueryModel.findById(id);
          if (!query) {
            return res.status(404).json({ message: "Query not found" });
          }
      
          query.status = status;
          if (status === 'rejected') {
            query.rejectionReason = rejectionReason;
          }
      
          await query.save();
          res.json({ message: "Query status updated successfully" });
      
        } catch (error) {
          console.error(error);
          res.status(500).json({ message: "Server error" });
        }
      }); 

      router.post('/update', async (req, res) => {
        const { lat, lng } = req.body;
        try {
          // Store in DB or update existing user location
          await Location.create({ lat, lng, timestamp: new Date() }); // Example model
          res.status(200).json({ message: 'Location updated' });
        } catch (error) {
          res.status(500).json({ error: 'Failed to save location' });
        }
      });
    
      router.get("/LogingUser", async (req, res) => {
        try {
          const getLoginUser = await AuthUser.find();
      
          if (!getLoginUser || getLoginUser.length === 0) {
            return res.status(404).json({ message: "No user found" });
          }
      
          // Return the array directly
          return res.status(200).json(getLoginUser);
        } catch (err) {
          console.error(err);
          res.status(500).json({ message: "Server error" });
        }
      });
      
     
          // role update   ///// 

          router.put('/UpdateRole/:id', async (req, res) => {
            const { id } = req.params;
            const { role } = req.body;
          
            try {
              const result = await YourModel.findByIdAndUpdate(id, { role }, { new: true });
              res.status(200).json({ message: "Role updated successfully", data: result });
            } catch (err) {
              console.error("Error updating role:", err);
              res.status(500).json({ message: "Internal server error" });
            }
          });
          router.put('/LogingUser/:id/updateRole', async (req, res) => {
            const { id } = req.params;
            const { username, email, password, role } = req.body; // Expecting full user data
          
            try {
              // Find user by ID
              const user = await AuthUser.findById(id );
              if (!user) {
                return res.status(404).json({ message: 'User not found' });
              }
          
              // Update the fields
              user.username = username || user.username;
              user.email = email || user.email;
              user.password = password || user.password;
              user.role = role || user.role;
          
              await user.save(); // Save the updated user
          
              res.json({ message: 'User updated successfully', user });
            } catch (err) {
              console.error('Error updating user:', err);
              res.status(500).json({ message: 'Error updating user', error: err.message });
            }
          });
          



          // GET all stories
router.get('/stories', async (req, res) => {
  try {
    const allStories = await userSchema.find().sort({ createdAt: -1 });
    res.status(200).json(allStories);
  } catch (err) {
    console.error("Error fetching stories:", err);
    res.status(500).json({ error: "Server error" });
  }
});



    //   at the end this our Hinde site filters  API's //////



router.get("/HindiFilters", async (req, res) => {
  try {
    const {
      type, categoryType, category,
      kal, kalOther, vishay, varg,
      authorGender, language, country,
      script, genre, period, status
    } = req.query;

    const filter = {};

    if (type) filter.type = type;
    if (categoryType) filter.categoryType = categoryType;
    if (category) filter.category = category;
    if (kal) filter.kal = kal;
    if (kalOther) filter.kalOther = kalOther;
    if (vishay) filter.vishay = vishay;
    if (varg) filter.varg = varg;
    if (authorGender) filter.authorGender = authorGender;
    if (language) filter.language = language;
    if (country) filter.country = country;
    if (script) filter.script = script;
    if (genre) filter.genre = genre;
    if (period) filter.period = period;
    if (status) filter.status = status;

    const stories = await userSchema.find(filter).sort({ createdAt: -1 });

    res.status(200).json(stories);
  } catch (error) {
    console.error("❌ Error filtering stories:", error.message);
    res.status(500).json({ message: "Server Error" });
  }
});
 
 router.put("/updateStory/:id", async (req, res) => {
  try {
    const updatedStory = await userSchema.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );

    if (!updatedStory) {
      return res.status(404).json({ message: "Story not found" });
    }

    res.status(200).json({ message: "Story updated successfully", updatedStory });
  } catch (error) {
    console.error("❌ Error updating story:", error.message);
    res.status(500).json({ message: "Server error" });
  }
});


router.delete("/deleteStory/:id", async (req, res) => {
  try {
    const deletedStory = await userSchema.findByIdAndDelete(req.params.id);

    if (!deletedStory) {
      return res.status(404).json({ message: "Story not found" });
    }

    res.status(200).json({ message: "Story deleted successfully" });
  } catch (error) {
    console.error("❌ Error deleting story:", error.message);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/story/:id", async (req, res) => {
  try {
    const story = await userSchema.findById(req.params.id);
    if (!story) {
      return res.status(404).json({ message: "गीत नहीं मिला" });
    }
    res.status(200).json(story);
  } catch (err) {
    res.status(500).json({ message: "सर्वर त्रुटि", error: err.message });
  }
});



router.put(
  "/story/:id",
  upload.fields([
    { name: "coverImage", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
    { name: "banner", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const story = await userSchema.findById(req.params.id);
      if (!story) {
        return res.status(404).json({ message: "गीत नहीं मिला" });
      }

      // ✅ Update all text fields
      Object.keys(req.body).forEach((key) => {
        story[key] = req.body[key];
      });

      // ✅ Update files if uploaded
      if (req.files.coverImage) {
        story.coverImage = req.files.coverImage[0].filename;
      }
      if (req.files.thumbnail) {
        story.thumbnail = req.files.thumbnail[0].filename;
      }
      if (req.files.banner) {
        story.banner = req.files.banner[0].filename;
      }

      // ✅ Save updated document
      await story.save();
      res.status(200).json({ message: "गीत सफलतापूर्वक अपडेट हो गया", story });
    } catch (error) {
      console.error("Update error:", error);
      res.status(500).json({ message: "गीत अपडेट नहीं हो पाया", error });
    }
  }
);


//////////////////kahani apis //////////////////////


   


/////end///////

router.get('/rachnakarIntro', async (req, res) => {
  try {
    const { type, category } = req.query;

    const query = {
      type: { $in: ["कवि", "कहानीकार", "उपन्यासकार", "गीतकार"] }
    };

    if (type) query.type = type;
    if (category && category !== "सभी") query.category = category;

    const data = await userSchema.find(query);
    res.json(data);
  } catch (error) {
    console.error("❌ Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
});


router.get('/pirshidh', async (req, res) => {
  const { category } = req.query;
  
  let query = {};

  if (category && category !== 'सभी') {
    query.category = category; // ये mongoose query बनाएगा
  }

  const result = await userSchema.find(query);
  res.json(result);
});

router.get("/genderType", async (req, res) => {
  try {
    const gender = req.query.gender;

    const data = await userSchema.find({
      authorGender: gender,
      language: "hindi",
      status: "published"
    }).sort({ createdAt: -1 });

    res.json(data);
  } catch (err) {
    console.error("Error fetching gender-based poems:", err);
    res.status(500).json({ message: "Server error" });
  }
});

router.get('/', async (req, res) => {
  try {
    const writers = await Writer.find({});
    res.json(writers);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch writers' });
  }
});router.get('/PirshidhSubManu', async (req, res) => {
  try {
    const writers = await userSchema.find({});
    res.json(writers);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch writers' });
  }
});
     






// ✅ GET /profile - Return logged-in user's data
router.get("/profile", ensureAuthenticated, async (req, res) => {
  try {
    const user = await AuthUser.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ success: true, user });
  } catch (err) {
    console.error("Profile Fetch Error:", err);
    res.status(500).json({ message: "Server Error" });
  }
});


router.put("/profile", ensureAuthenticated, async (req, res) => {
  try {
    const { username, email } = req.body;
    
    // Check if email already exists (excluding current user)
    const existingUser = await AuthUser.findOne({ 
      email, 
      _id: { $ne: req.user.id } 
    });
    
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const updatedUser = await AuthUser.findByIdAndUpdate(
      req.user.id,
      { username, email },
      { new: true }
    ).select("-password");

    res.status(200).json({ success: true, user: updatedUser });
  } catch (err) {
    console.error("Profile Update Error:", err);
    res.status(500).json({ message: "Server Error" });
  }
});



module.exports = router;






////////// main admin api's ///////////// 


