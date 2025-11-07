# 🛒 Mock E-Commerce Cart App

A full-stack MERN project with:

* **React (Vite)** frontend
* **Express + MongoDB (Mongoose)** backend
* **Cloudinary** image upload integration
* **Cart + Checkout** functionality
* **Admin Panel** to add products and view sales data

---

## 📂 Project Structure

```
mock-ecom-cart/
│
├── backend/
│   ├── models/
│   │   ├── Product.js
│   │   └── Cart.js
│   ├── routes/
│   │   ├── productRoutes.js
│   │   ├── cartRoutes.js
│   │   └── uploadRoutes.js
│   ├── utils/
│   │   └── cloudinary.js
│   ├── server.js
│   └── .env
│
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── CheckoutPage.jsx
    │   │   └── AdminPage.jsx
    │   └── main.jsx
    ├── package.json
    └── vite.config.js
```


## 🚀 Features

###  Home Page

* Displays all available products
* Allows users to increase/decrease quantity
* Adds selected products to the cart

###  Cart / Checkout Page

* Displays all items in the cart
* Quantity adjustment in real time
* Delete individual cart items
* Checkout mock route (saves buyer info in DB)

###  Admin Page

* Upload new products with **image + description + stock qty + price**
* Images uploaded automatically to **Cloudinary**
* Displays all existing products
* Click on a product to view total sales and buyers (name, email, quantity, date)

---

## ⚡ Tech Stack

| Layer        | Technology                |
| ------------ | ------------------------- |
| Frontend     | React (Vite), TailwindCSS |
| Backend      | Node.js, Express          |
| Database     | MongoDB (Mongoose ORM)    |
| Image Upload | Cloudinary                |
| HTTP Client  | Axios                     |

---

## 🛠️ Backend Setup

### 1. Navigate to backend folder

```bash
cd backend
```

### 2️. Install dependencies

```bash
npm install
```

### 3️. Create `.env` file in `backend/`

```
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
PORT=5000
```

### 4️. Start the backend server

```bash
node server.js
```

> You should see:
>
> ```
> ✅ MongoDB connected
> ✅ Server running on port 5000
> ```

---

## 🧩 Frontend Setup

### 1️⃣ Navigate to frontend folder

```bash
cd frontend
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Run the frontend

```bash
npm run dev
```

Then open the app in your browser at:
👉 **[http://localhost:5173](http://localhost:5173)**

---

## ⚙️ API Routes

### **Product Routes**

| Method | Endpoint                  | Description                            |
| ------ | ------------------------- | -------------------------------------- |
| `GET`  | `/api/products`           | Get all products                       |
| `POST` | `/api/products`           | Add new product                        |
| `GET`  | `/api/products/dashboard` | Get all products + buyers (admin view) |

### **Cart Routes**

| Method   | Endpoint                       | Description                   |
| -------- | ------------------------------ | ----------------------------- |
| `GET`    | `/api/cart`                    | Get all items in cart         |
| `POST`   | `/api/cart`                    | Add/update cart item          |
| `DELETE` | `/api/cart/product/:productId` | Delete cart item by productId |
| `POST`   | `/api/cart/checkout`           | Checkout & save buyers info   |

### **Upload Route**

| Method | Endpoint      | Description                |
| ------ | ------------- | -------------------------- |
| `POST` | `/api/upload` | Upload image to Cloudinary |

---

## 🖼️ Cloudinary Setup

1. Go to [https://cloudinary.com](https://cloudinary.com)
2. Sign up → Dashboard → Get your credentials:

   * **Cloud name**
   * **API key**
   * **API secret**
3. Add them to `.env` as shown above

---

## 🧠 Notes

* Make sure MongoDB is connected to a named DB (like `mock-ecom`)

  ```js
  mongoose.connect(process.env.MONGO_URI, { dbName: "mock-ecom" });
  ```
* If data isn’t visible in MongoDB Compass, ensure the DB name is consistent and **not “test”**.
* Admin page fetches product data from `/api/products/dashboard`

---

## 🧾 Example Usage Flow

1. Start backend → `node server.js`
2. Start frontend → `npm run dev`
3. Open browser → `http://localhost:5173`
4. Add products from Admin page → appear under “All Products”
5. Add to cart → checkout → products’ `buyers` list updates in DB
6. View sales data under each product card in Admin page

---

## 🧰 Development Tools

* **Postman** → API testing
* **MongoDB Compass** → Database inspection
* **Cloudinary Dashboard** → Image management


