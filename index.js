// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const app = express();
// app.use(cors());
// app.use(express.json());
// mongoose.connect('mongodb://Neshiga_05:Neshiga2007@ac-gf8lfl9-shard-00-00.biwex0s.mongodb.net:27017,ac-gf8lfl9-shard-00-01.biwex0s.mongodb.net:27017,ac-gf8lfl9-shard-00-02.biwex0s.mongodb.net:27017/?ssl=true&replicaSet=atlas-8jlmoj-shard-0&authSource=admin&appName=Cluster0')
//   .then(() => console.log('MongoDB Connected'))
//   .catch((err) => console.log('DB Error:', err));
// const expenseSchema = new mongoose.Schema({
//   id: {
//    type: String, 
//    required: true, 
//    unique: true 
//   },
//   category: { 
//     type: String, 
//     required: true
//    },
//   price: { 
//     type: Number, 
//     required: true 
//   },
//   expenseName: { 
//     type: String, 
//     required: true 
//   }
// });
// const Expense = mongoose.model('Expense', expenseSchema);
// app.post('/expenses', async (req, res) => {
//   try {
//     const newExpense = new Expense(req.body);
//     await newExpense.save();
//     res.status(201).json({ message: 'Expense Added!', data: newExpense });
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// });
// app.get('/expenses', async (req, res) => {
//   try {
//     const expenses = await Expense.find();
//     res.json(expenses);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });
// app.put('/expenses/:id', async (req, res) => {
//   try {
//     const updated = await Expense.findOneAndUpdate(
//       { id: req.params.id },
//       req.body,
//       { new: true }
//     );
//     if (!updated) return res.status(404).json({ message: 'ID not found' });
//     res.json({ message: 'Expense Updated!', data: updated });
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// });
// app.delete('/expenses/:id', async (req, res) => {
//   try {
//     const deleted = await Expense.findOneAndDelete({ id: req.params.id });
//     if (!deleted) return res.status(404).json({ message: 'ID not found' });
//     res.json({ message: 'Expense Deleted!' });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });
// app.listen(5000, () => console.log('Server running on port 5000'));

// ------------------------------------------------------------------------------


const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
app.use(express.json({ limit: '10mb' })); 
app.use(cors({
   origin:['https://mern-ecom-frontend-ashen.vercel.app/']
}));

mongoose.connect('mongodb://Neshiga_05:Neshiga2007@ac-gf8lfl9-shard-00-00.biwex0s.mongodb.net:27017,ac-gf8lfl9-shard-00-01.biwex0s.mongodb.net:27017,ac-gf8lfl9-shard-00-02.biwex0s.mongodb.net:27017/?ssl=true&replicaSet=atlas-8jlmoj-shard-0&authSource=admin&appName=Cluster0')
  .then(() => console.log('MongoDB is Connected'))
  .catch((err) => console.log('MongoDB Connection Error:', err));

const orderSchema = new mongoose.Schema({
  productName: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
  imageUrl: { type: String, default: '' },
  status: { type: String, default: 'Order Placed' },
  orderDate: { type: Date, default: Date.now }
});
const Order = mongoose.model('Order', orderSchema);
app.post('/orders', async (req, res) => {
  try {
    const { productName, price, quantity, imageUrl } = req.body;
    const newOrder = new Order({ productName, price, quantity, imageUrl });
    await newOrder.save();
    res.status(201).json({ message:'Order placed successfully!', order: newOrder });
  } catch (error) {
    res.status(500).json({ message: 'Error saving order', error });
  }
});
app.get('/orders', async (req, res) => {
  try {
    const orders = await Order.find().sort({ orderDate: -1 });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching orders', error });
  }
});

app.put('/orders/:id', async (req, res) => {
  try {
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.delete('/orders/:id', async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: 'Order deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
// // ------------------------------------------------



// const express=require ('express');
// const cors=require('cors')
// const mongoose=require('mongoose')
// require('dotenv').config();
// console.log(process.env.NAME);
// const PORT=process.env.PORT;
// const app=express();
// app.listen(PORT)
// app.use(cors());
// app.listen(PORT,()=>{
//     console.log("App is working on http://localhost:" + PORT);
    
// })
//  const database=[{
//       "OrderName":"Hari",
//        "OrderID":"357",
//        "OrderLocation":"Rasipuram",
//        "OrderPayment":"COD",
//        "OrderContact":"9876543321",
//        "OrderPrice":"$200",
//        "OrderStatus":"Confirmed",
//         "OrderTime":"2.00PM",
//         "OrderDate":"02/12/2026",
//         "OrderProduct":"Phonecase",
//         "TransitDate":"03/12/2026",
//         "TransitTime":"5.00PM",
//         "TransitLocation":"Coimbatore",
//         "ShippedDate":"04/12/2026",
//         "ShippedTime":"3.00AM",
//        "ShippedLocation":"Bangalore",
//        "DeliveredDate":"07/12/2026",
//        "DeliveredTime":"6.00PM",
//        "ProductImage":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCEkF4c0yMqSkK4aGfkwsAS63vyaa9SVTUyvJBCiE5GQ&s=10"
//  },{
//     "OrderName":"Nesi",
//        "OrderID":"358",
//        "OrderLocation":"Rasipuram",
//        "OrderPayment":"COD",
//        "OrderContact":"9876543321",
//        "OrderPrice":"$200",
//        "OrderStatus":"Out of delivery",
//         "OrderTime":"2.00PM",
//         "OrderDate":"02/12/2026",
//         "OrderProduct":"Phonecase",
//         "TransitDate":"03/12/2026",
//         "TransitTime":"5.00PM",
//         "TransitLocation":"Bangalore",
//         "ShippedDate":"04/12/2026",
//         "ShippedTime":"3.00AM",
//        "ShippedLocation":"Bangalore",
//        "DeliveredDate":"07/12/2026",
//        "DeliveredTime":"6.00PM",
//        "ProductImage":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCEkF4c0yMqSkK4aGfkwsAS63vyaa9SVTUyvJBCiE5GQ&s=10"
//  },{
//     "OrderName":"Pooja",
//        "OrderID":"359",
//        "OrderLocation":"Rasipuram",
//        "OrderPayment":"COD",
//        "OrderContact":"9876543321",
//        "OrderPrice":"$200",
//        "OrderStatus":"Pending",
//         "OrderTime":"2.00PM",
//         "OrderDate":"02/12/2026",
//         "OrderProduct":"Phonecase",
//         "TransitDate":"03/12/2026",
//         "TransitTime":"5.00PM",
//         "TransitLocation":"Bangalore",
//         "ShippedDate":"04/12/2026",
//         "ShippedTime":"3.00AM",
//        "ShippedLocation":"Bangalore",
//        "DeliveredDate":"07/12/2026",
//        "DeliveredTime":"6.00PM",
//        "ProductImage":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCEkF4c0yMqSkK4aGfkwsAS63vyaa9SVTUyvJBCiE5GQ&s=10"
//  }]
// app.get('/',(req,res)=>{
//     res.json(database)
// })

// app.use(express.json());
// app.post('/contact',(req,res)=>{
//     console.log(req.body);
// })
// //Multiple data access and stores in mongodb compass
// const userSchema=({
//   stud_id:{
//        type:Number,
//        required:false,
//        unique:true
//   },
//     name:{type:String,default:'name'},
//     email:{type:String,lowercase:false},
//     password:Number,
//     status:Boolean,
//     name:String,
//     email:String,
//     password:Number
// })
// const Item=mongoose.model("Item",userSchema)
// app.post('/add',async(req,res)=>{
//       console.log(req.body);
//     const user=await Item.create(req.body)
    
// })

// app.get('/add/:id',async(req,res)=>{
//     const users=await Item.findOne({stud_id:req.params.id});
//     res.send(users);
// })
// // const Itemx=mongoose.model("Item1",{email:String})
// // app.post('/addemail',(req,res)=>{
// //     const newItemx=Itemx.create(req.body)
// //     res.json(newItemx)
// //     console.log(req.body);
    
// // })
// // const Itemy=mongoose.model("Item2",{password:String})
// // app.post('/addpass',(req,res)=>{
// //     const newItemy=Itemy.create(req.body)
// //     res.json(newItemy)
// //     console.log(req.body);
    
// // })
// // end
// app.get('/add',async(req,res)=>{
//   const usery=await Item.find();
//   res.send(usery)
// })

// mongoose.connect(process.env.MONGO_URI)
// .then((res)=>console.log("MongoDB is connected"))
// .catch((error)=>{console.log(error)
// })
// app.listen(PORT,()=>{
//     console.log(`Server is running on port ${PORT}`);
    
// })
// mongoose.connect(process.env.MONGO_URI)
// .then((res)=>console.log("MongoDb is connected"))
// .catch((error)=>{console.log(error)
// })











// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const app = express();
// const PORT = 5000;
// app.use(cors());
// app.use(express.json());
// mongoose.connect('mongodb://Neshiga_05:Neshiga2007@ac-gf8lfl9-shard-00-00.biwex0s.mongodb.net:27017,ac-gf8lfl9-shard-00-01.biwex0s.mongodb.net:27017,ac-gf8lfl9-shard-00-02.biwex0s.mongodb.net:27017/?ssl=true&replicaSet=atlas-8jlmoj-shard-0&authSource=admin&appName=Cluster0')
//   .then(() => console.log('Connected to MongoDB'))
//   .catch((err) => console.error('MongoDB connection error:', err));
// const admissionSchema = new mongoose.Schema({
//   fullName: { type: String, required: true },
//   dob: { type: String, required: true },
//   gender: { type: String, required: true },
//   phone: { type: String, required: true },
//   email: { type: String, required: true, unique: true },
//   password: { type: String, required: true },
//   aadhaar: { type: String, required: true, unique: true },
//   fatherName: { type: String, required: true },
//   motherName: { type: String, required: true },
//   community: { type: String, required: true },
//   annualIncome: { type: Number, required: true },
//   address: { type: String, required: true },
//   firstGraduate: { type: Boolean, default: false },
//   board: { type: String, required: true },
//   course: { type: String, required: true },
//   tenthMarks: { type: String, required: true },
//   twelfthMarks: { type: String, required: true },
//   appliedAt: { type: Date, default: Date.now }
// });

// const Admission = mongoose.model('Admission', admissionSchema);
// app.post('/api/register', async (req, res) => {
//   try {
//     const {fullName, dob, gender, phone, email, password, aadhaar,
//       fatherName, motherName, community, annualIncome, address, firstGraduate,
//       board, course, tenthMarks, twelfthMarks} = req.body;
//     const existingEmail = await Admission.findOne({ email });
//     if (existingEmail) {
//       return res.status(400).json({ message: 'Email is already registered' });
//     }
//     const existingAadhaar = await Admission.findOne({ aadhaar });
//     if (existingAadhaar) {
//       return res.status(400).json({ message: 'Aadhaar number is already registered' });
//     }
//     const newApplication = new Admission({fullName, dob, gender, phone, email, password, aadhaar,
//       fatherName, motherName, community, annualIncome, address, firstGraduate,
//       board, course, tenthMarks, twelfthMarks});
//     await newApplication.save();
//     res.status(201).json({
//       message: 'College Admission Application submitted successfully!',
//       application: newApplication
//     });
//   } catch (error) {
//     res.status(500).json({
//       message: 'Server error during registration',
//       error: error.message
//     });
//   }
// });
// app.get('/api/applications', async (req, res) => {
//   try {
//     const applications = await Admission.find().sort({ appliedAt: -1 });
//     res.status(200).json(applications);
//   } catch (error) {
//     res.status(500).json({ message: 'Error fetching applications', error: error.message });
//   }
// });
// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });









// const express=require('express');
// const mongoose=require('mongoose');
// const cors=require('cors');
// const app=express();
// const PORT=5000;
// app.use(cors());
// app.use(express.json());
// mongoose.connect('mongodb://Neshiga_05:Neshiga2007@ac-gf8lfl9-shard-00-00.biwex0s.mongodb.net:27017,ac-gf8lfl9-shard-00-01.biwex0s.mongodb.net:27017,ac-gf8lfl9-shard-00-02.biwex0s.mongodb.net:27017/?ssl=true&replicaSet=atlas-8jlmoj-shard-0&authSource=admin&appName=Cluster0')
//   .then(()=>console.log('Connected to MongoDB'))
//   .catch((err)=>console.error('MongoDB connection error:', err));
// const userSchema=new mongoose.Schema({
//   fullName: { type: String, required: true },
//   email: { type: String, required: true, unique: true },
//   password: { type: String, required: true },
//   role: { type: String, default: 'Student' }
// });
// const User = mongoose.model('User', userSchema);
// app.post('/api/register', async (req, res) => {
//   try {
//     const { fullName, email, password, role } = req.body;
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ message: 'Email is already registered' });
//     }
//     const newUser = new User({ fullName, email, password, role });
//     await newUser.save();

//     res.status(201).json({ message: 'Registration successful!', user: newUser });
//   } catch (error) {
//     res.status(500).json({ message: 'Server error during registration', error: error.message });
//   }
// });
// app.listen(PORT,() => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });



















// const express=require ('express');
// const cors=require('cors')
// const mongoose=require('mongoose')
// require('dotenv').config();
// console.log(process.env.NAME);
// const PORT=process.env.PORT;

// const app=express();
// app.listen(PORT)
// app.use(cors());

// app.get('/users',(req,res)=>{
//     res.send("APP IS WORKING")
// })

// mongoose.connect(process.env.MONGO_URI)
// .then((res)=>console.log("MongoDb is connected"))
// .catch((error)=>{console.log(error)
// })

// app.get('/weather',(req,res)=>{
//      res.json([{
//         city:"Bangalore",
//         temp:42,
//         rain:False
//      }])
// })


