const express = require("express");
const routes = express.Router();
const Student = require("../models/Students");
const checkAge = require("../middleware/checkAge");

//upload picture
const multer = require("multer");
const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"./upload");
    },
    filename:(req,file,cb)=>{
        cb(null,file.originalname);
    }
})
const upload=multer({storage:storage});
routes.post('/upload',upload.single('picture'),async(req,res)=>{
    const user = new Student({
        picture:req.file.path

    })
    res.json("file received");
})

//post

routes.post("/register", async (req, res) => {
  try {
    const { name, email, password, status } = req.body;
    if (!name || !email || !password || !status) {
      return res.status(400).json("missing fields");
    }
    const isExist = await Student.findOne({ email: email });
    if (isExist) {
      return res.json("you are already registered");
    }
    const usr = await new Student({
      name: name,
      email: email,
      password: password,
      status: status,
    });
   await usr.save();
    return res.status(201).json("student registered");
  } catch (er) {
    console.log(er);
    res.status(500).json("server eror");
  }
});

// get API

routes.get("/allstudent", checkAge,async (req, res) => {
  try {
    const user = await Student.find();
    res.status(200).json({ msg: "Data Fetched", data: user });
  } catch (er) {
    console.log(er);
    res.status(500).json({ msg: "server Crashed" });
  }
});

//update data

routes.patch("/update/:id", async (req, res) => {
  try {
    const { name, email } = req.body;
    const user = await Student.findByIdAndUpdate(req.params.id, {
      name: name,
      email: email,
    });
    res.status(200).json({ msg: "data updated" });
  } catch (er) {
    console.log(er);
    res.status(500).json({ msg: "crashed crashed" });
  }
});

routes.patch("/staus/:id", async (req, res) => {
  try {
    const { status } = req.body;
    const user = await Student.findByIdAndUpdate(req.params.id, {
      status: status,
    });
    res.status(200).json({ msg: "data updated" });
  } catch (er) {
    console.log(er);
    res.status(500).json({ msg: "crashed crashed" });
  }
});

routes.delete("/delete/:id", async (req, res) => {
  try {
    const user = await Student.findByIdAndUpdate(re.params.id, {
      status: "delete",
    });
    res.status(200).json({ msg: "data updated" });
  } catch (er) {
    console.log(er);
    res.status(500).json({ msg: "server crashed" });
  }
});

//upload picture




module.exports = routes;
