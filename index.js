const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/product.model.js');
const productRoute = require('./routes/products.route.js');

const app = express();

//middlewares
app.use(express.json())
app.use(express.urlencoded({extended:false}));

// DB Connection
mongoose.connect('mongodb+srv://vinphython:5KHMCOrkyAlOr06O@backenddb.iowspf6.mongodb.net/Node-API?retryWrites=true&w=majority&appName=BackendDB')
  .then(() => {
    console.log('Connected!');
    app.listen(3000,()=>{
        console.log("Server is running at PORT 3000")
    })
  })
  .catch(()=>{
    console.log("Connection failed")
  });

app.get('/',(req,res)=>{
    res.send("Hello from NOde API and BY")
});

//routes
app.use("/api/products",productRoute);





// // Get All Products
// app.get('/api/products',async (req,res)=>{
//     try {
//         const products = await Product.find({});
//         res.status(200).json(products);
//     } catch (error){
//         res.status(500).json({message:error.message});
        
//     }
// })

// // Get Specific PRoduct
// app.get('/api/products/:id',async (req,res)=>{
//     try {
//         const {id} = req.params;
//         const products = await Product.findById(id);
//         res.status(200).json(products);
//     } catch (error){
//         res.status(500).json({message:error.message}); 
//     }
// })

// // Send Product details to save in DB
// app.post('/api/products', async (req,res)=>{
//     try {
//         const product = await Product.create(req.body);
//         res.status(200).json(product); 
//     } catch (error) {
//         res.status(500).json({message: error.message})
//     }
// })

// // Update API
// app.put("/api/products/:id", async (req,res)=>{ 
//     try {
//         const{id} = req.params
//         const product = await Product.findByIdAndUpdate(id,req.body);

//         if(!product){
//             return res.status(404).json({message: " Product not found"});
//         }

//         const updatedProduct = await Product.findById(id);
//         res.status(200).json(updatedProduct);
//     } catch (error) {
//         res.status(500).json({message: error.message})
//     }
// })


// // Delete API
// app.delete("/api/products/:id", async (req,res)=>{ 
//     try {
//         const{id} = req.params
//         const product = await Product.findByIdAndDelete(id);

//         if(!product){
//             return res.status(404).json({message: " Product not found"});
//         }

//         res.status(200).json({message: "PRoduct deleted successfully"});

//     } catch (error) {
//         res.status(500).json({message: error.message})
//     }
// })


