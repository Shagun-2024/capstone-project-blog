import express from "express";
import bodyParser from "body-parser";
import methodOverride from "method-override";

const app = express();
const port = process.env.PORT || 3000;

let data = [];
let nextId = 1;

app.set("view engine", "ejs");

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

// GET — show all blogs
app.get("/blogs", (req, res) => {
  res.render("index", { data: data, editBlog: null });
});

app.get("/about",(req,res)=>{
  
  res.render("about.ejs")
})

app.get("/contact",(req,res)=>{
  
  res.render("contact.ejs")
})
// POST — add new blog
app.post("/submit", (req, res) => {
  const now = new Date();
  data.push({
    id: nextId,
    name: req.body["username"],
    email: req.body["email"],
    content: req.body["content"],
    date: now.toLocaleDateString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    })
  });
  nextId++;
  res.redirect("/blogs");
});

// GET — load blog data into form for editing
app.get("/blogs/:id/edit", (req, res) => {
  const id = parseInt(req.params.id);
  const editBlog = data.find(obj => obj.id === id); // ✅ find blog to edit
  res.render("index", { data: data, editBlog: editBlog });
});

// PUT — save edited blog
app.put("/blogs/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = data.findIndex(obj => obj.id === id);

  if (index !== -1) {
    data[index] = {
      ...data[index],                      // ✅ keep old fields
      name: req.body["username"],
      email: req.body["email"],
      content: req.body["content"],
      updatedAt: new Date().toLocaleDateString("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      })
    };
  }

  res.redirect("/blogs");
});

// DELETE — remove blog by id
app.delete("/blogs/:id", (req, res) => {
  const id = parseInt(req.params.id);
  data = data.filter(obj => obj.id !== id);
  res.redirect("/blogs");
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});