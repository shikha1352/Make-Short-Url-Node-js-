const express=require("express");
const {connectMongoDB}=require("./connect");
const urlRoute=require("./routes/url");
const URL =require('./models/url');
const app=express();
const PORT=8001;

// COnnection
connectMongoDB("mongodb://127.0.0.1:27017/short-url").then(()=>{
  console.log("mongoDb connected");
});
app.use(express.json())
app.use("/url",urlRoute);
app.get("/:shortId", async (req, res) => {
  const shortId = req.params.shortId;
  const entry = await URL.findOneAndUpdate(
    {
      shortId,
    },
    {
      $push: {
        visitHistory: { timestamp: Date.now() },
      },
    }
  );
  res.redirect(entry.redirectURL);
});
app.listen(PORT,()=>console.log(`server started at port: ${PORT}`))