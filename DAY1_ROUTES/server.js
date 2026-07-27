import express from "express";

import { apiRouter } from "./routes/routes.js";



const app = express()

app.use('/api', apiRouter)

app.use((req, res) => {
  res.status(404).json({ message: "Endpoint not found. Please check the API documentation." })
})
app.listen(8000, () => console.log('listening 8000'))

// const app = express();
// const apiRouter=express.Router();
// const PORT = 8000;

// const productControllers=(req,res)=>{
//     res.json({data:"product"});
// }

// const servicesControllers=(req,res)=>{
//     res.json({data:"services"});
// }
// apiRouter.get('/product',productControllers);
// apiRouter.get("/services", servicesControllers);
// app.use('/api',apiRouter);
// app.listen(8000,()=>{console.log("express server is running on port 8000")});
// app.get('/api',(req,res)=>{
//     res.json(startups);
// })

// app.get("/api", (req, res) => {
//     res.setHeader("Content-Type", "application/json");
//     res.send(JSON.stringify(startups, null, 2));
// });
/* user can get data on choice   
by using query parameters*/


// app.get("/api", (req,res)=>{
//       let filteredData = startups
//     const { industry, country, continent, is_seeking_funding, has_mvp } = req.query /* you can query on some properties */
  
//     if (industry) {
//     filteredData = filteredData.filter( startup => 
//     startup.industry.toLowerCase() === industry.toLowerCase()
//     )
//   }

//   if (country) {
//     filteredData = filteredData.filter( startup => 
//       startup.country.toLowerCase() === country.toLowerCase()
//     )
//   }
  
//   if (continent) {
//     filteredData = filteredData.filter( startup => 
//       startup.continent.toLowerCase() === continent.toLowerCase()
//     )
//   }
   
//   if (has_mvp) {
//     filteredData = filteredData.filter( startup => 
//       startup.has_mvp === JSON.parse(has_mvp.toLowerCase())
//     )
//   }
//   if (is_seeking_funding) {
//     filteredData = filteredData.filter( startup => startup.is_seeking_funding) === JSON.parse(is_seeking_funding.toLowerCase())
//   }
// }
// );


//     const filters=req.query;    
//     const results=startups.filter((startups)=>{
//         return Object.keys(filters).every((keys)=>{
            
//         return String(startups[keys]).toLowerCase() ===
//                String(filters[keys]).toLowerCase();
//         });

//     });

//     res.setHeader("Content-Type", "application/json");
//     res.send(JSON.stringify(results, null, 2));
   
// });


// app.get('/api/:field/:term', (req, res) => {

//   const { field, term } = req.params
//   const allowedFields = ['country', 'continent', 'industry']
//   if(!allowedFields.includes(field)){
//    return res.status(400).json({massage:"Search field not allowed. Please use only 'country', 'continent', 'industry'"})
//   }


// //   if (!allowedFields.includes(field)) {
// //     res.status(400).json({message: "Search field not allowed. Please use only 'country', 'continent', 'industry'" })
// //   }
//   const filteredData = startups.filter(
//     startup => startup[field].toLowerCase() === term.toLowerCase()
//   )
//    res.setHeader("Content-Type", "application/json");

//   res.send(JSON.stringify(filteredData,null ,2));

// })
// app.get("/", (req, res) => {
//     res.send("Home Page");
// });

// app.get("/about", (req, res) => {
//     res.send("About Page");
// });

// app.use((req, res) => {
//     res.status(404).send("Page Not Found");
// });
// app.delete("/about" ,(req ,res)=>{
//     res.send("Not page exist more");
// }
// );



// app.listen(PORT, () => {
//     console.log(`Server running on http://localhost:${PORT}`);
// });

// console.log("Start learning Express from Scrimba");