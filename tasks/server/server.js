require("dotenv").config({override:true});
const express=require("express");
const cors=require("cors");
const app=express();
const connectionDb=require("./utils/db.js");
const port=3000;
const router=require("./router/routes.js");
const contactRouter=require("./router/contactRouter.js");
const serviceRouter=require("./router/servicePage.js");
const adminRouter=require("./router/admin-router.js");
const errorMiddleware = require("./middlewares/error-middleware");

const corsOptns={
  origin:"http://localhost:5173",
  methods:"GET,POST,PUT,PATCH,DELETE,HEAD",
  credentials:true
};
app.use(cors(corsOptns));
app.use(express.json());
app.use(express.urlencoded({extended: true}));

//route (accessing router)
app.use("/auth",router);
app.use("/form",contactRouter);
app.use("/data",serviceRouter);
app.use("/admin",adminRouter);
app.use(errorMiddleware);


//Listening to local host 
// Start server only after DB connection
const startServer = async () => {
  try {
    await connectionDb();
    app.listen(port, () => {
      console.log(`✅ Server running on port ${port}`);
    });
  } catch (error) {
    console.error("❌ Server not started due to DB error");
  }
};

startServer();