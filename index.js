import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use(express.static("public"));

let posts = [];


app.get("/", (req, res) => {
  res.render("index", { posts: posts });
});


app.get("/new", (req, res) => {
  res.render("new");  
});


app.post("/post", (req, res) => {
  const { title, content } = req.body;

  const date = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  posts.push({ title, content, date });
  res.redirect("/");
});

app.post("/delete/:index", (req, res) => {
  const index = req.params.index;   
  if (index >= 0 && index < posts.length) {
    posts.splice(index, 1);         
  }
  res.redirect("/"); 
});

app.get("/edit/:index", (req, res) => {
  const index = parseInt(req.params.index, 10); 
  const post = posts[index];

  if (!post) {
    return res.status(404).send("❌ Post not found");
  }

  res.render("edit", { post, index });  // ✅ sirf "edit" likho
});


app.post("/edit/:index", (req, res) => {
  const index = parseInt(req.params.index, 10);

  if (index < 0 || index >= posts.length) {
    return res.status(404).send("❌ Post not found for update");
  }

  const { title, content } = req.body;

  posts[index].title = title;
  posts[index].content = content;
  posts[index].date = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  res.redirect("/");
});


app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});
