const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { poolPromise, sql } = require('./db');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// --- STORAGE CONFIGURATION ---

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = path.join(__dirname, 'uploads');
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        // Unique filename using timestamp
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ 
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
    fileFilter: (req, file, cb) => {
        const filetypes = /jpeg|jpg|png|webp/;
        const mimetypes = /image\/jpeg|image\/jpg|image\/png|image\/webp/;
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = mimetypes.test(file.mimetype);

        if (extname && mimetype) {
            return cb(null, true);
        }
        cb(new Error('Chỉ cho phép tải lên hình ảnh (.jpeg, .jpg, .png, .webp)'));
    }
});

const PORT = process.env.PORT || 5000;

// --- MIDDLEWARE ---

// Verify JWT Token
const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) return res.status(401).json({ error: 'Truy cập bị từ chối' });

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) return res.status(403).json({ error: 'Token không hợp lệ' });
        req.user = decoded;
        next();
    });
};

// Verify Admin Role
const isAdmin = (req, res, next) => {
    if (req.user && req.user.isAdmin) {
        next();
    } else {
        res.status(403).json({ error: 'Yêu cầu quyền quản trị viên' });
    }
};

// --- AUTHENTICATION ROUTES ---

// Register User
app.post('/api/auth/register', async (req, res) => {
    try {
        const { fullName, email, password } = req.body;
        const pool = await poolPromise;

        // Check if user exists
        const userExists = await pool.request()
            .input('email', sql.NVarChar, email)
            .query('SELECT id FROM Users WHERE email = @email');

        if (userExists.recordset.length > 0) {
            return res.status(400).json({ error: 'Email đã được sử dụng' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert user
        await pool.request()
            .input('fullName', sql.NVarChar, fullName)
            .input('email', sql.NVarChar, email)
            .input('password', sql.NVarChar, hashedPassword)
            .query('INSERT INTO Users (fullName, email, password) VALUES (@fullName, @email, @password)');

        res.status(201).json({ message: 'Đăng ký thành công' });
    } catch (err) {
        console.error('Registration Error:', err);
        res.status(500).json({ error: 'Lỗi đăng ký người dùng' });
    }
});

// Login User
app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const pool = await poolPromise;

        const result = await pool.request()
            .input('email', sql.NVarChar, email)
            .query('SELECT * FROM Users WHERE email = @email');

        if (result.recordset.length === 0) {
            return res.status(400).json({ error: 'Email hoặc mật khẩu không đúng' });
        }

        const user = result.recordset[0];

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ error: 'Email hoặc mật khẩu không đúng' });
        }

        // Create JWT
        const token = jwt.sign(
            { id: user.id, isAdmin: user.isAdmin },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.json({
            token,
            user: {
                id: user.id,
                fullName: user.fullName,
                email: user.email,
                isAdmin: user.isAdmin
            }
        });
    } catch (err) {
        console.error('Login Error:', err);
        res.status(500).json({ error: 'Lỗi đăng nhập' });
    }
});

// --- PRODUCT ROUTES ---

// Add New Product (Admin Only)
app.post('/api/products', verifyToken, isAdmin, upload.array('images', 10), async (req, res) => {
    try {
        const { name, description, price, category, specifications } = req.body;
        
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ error: 'Vui lòng tải lên ít nhất một hình ảnh sản phẩm' });
        }

        // Primary image is the first one
        const primaryImage = `/uploads/${req.files[0].filename}`;
        
        // All images as JSON array
        const allImages = req.files.map(file => `/uploads/${file.filename}`);
        
        const pool = await poolPromise;

        await pool.request()
            .input('name', sql.NVarChar, name)
            .input('description', sql.NVarChar, description)
            .input('price', sql.Decimal, price)
            .input('image', sql.NVarChar, primaryImage)
            .input('images', sql.NVarChar, JSON.stringify(allImages))
            .input('specifications', sql.NVarChar, specifications || '{}')
            .input('category', sql.NVarChar, category)
            .query('INSERT INTO Products (name, description, price, image, images, specifications, category) VALUES (@name, @description, @price, @image, @images, @specifications, @category)');

        res.status(201).json({ message: 'Sản phẩm, hình ảnh và thông số đã được đăng tải thành công' });
    } catch (err) {
        console.error('Add Product Error:', err);
        res.status(500).json({ error: `Lỗi hệ thống: ${err.message}` });
    }
});

// API route to get all products
app.get('/api/products', async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request().query('SELECT * FROM Products ORDER BY id ASC');
        res.json(result.recordset);
    } catch (err) {
        console.error('Error fetching products:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// API route to get a single product by ID
app.get('/api/products/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { sql, poolPromise } = require('./db'); // Import sql for type definition
        const pool = await poolPromise;
        const result = await pool.request()
            .input('productId', sql.Int, id)
            .query('SELECT * FROM Products WHERE id = @productId');
        
        if (result.recordset.length === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.json(result.recordset[0]);
    } catch (err) {
        console.error('Error fetching product detail:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Basic endpoint to check connection
app.get('/api/status', (req, res) => {
    res.json({ status: 'API is running' });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
