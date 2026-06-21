const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/profile", (req, res) => {
    res.json({
        name: "Jetsadakorn",
        school: "Princess Chulabhorn Science High School Phetchaburi (PCSHS PHET)",
        skills: ["Python", "C", "C++", "C#", "AI/ML (YOLO, TensorFlow Lite)", "HTML", "CSS", "JavaScript", "PHP"],
        interests: ["Listening to music", "Playing games", "Building projects"],
        imageUrl: "image/33055.jpg" 
    });
});

app.listen(3000, () => {
    console.log("Profile API Server is running on port 3000");
});