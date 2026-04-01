const sql = require('mssql/msnodesqlv8');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const server = process.env.DB_SERVER || 'localhost';
const databaseName = process.env.DB_DATABASE || 'ShopMoHinhDB';

const masterConfig = {
    connectionString: `Driver={SQL Server};Server=${server};Database=master;Trusted_Connection=yes;`,
};

const dbConfig = {
    connectionString: `Driver={SQL Server};Server=${server};Database=${databaseName};Trusted_Connection=yes;`,
};

const initialProducts = [
    {
        name: 'Váy Cưới Chữ A Truyền Thống',
        description: 'Mẫu áo cưới đuôi cá tối giản, thanh lịch với chất liệu lụa cao cấp.',
        price: 1500000,
        image: '/images/product1.png',
        category: 'Váy cô dâu'
    },
    {
        name: 'Váy Đuôi Cá Ren Tinh Xảo',
        description: 'Mẫu váy cưới ren tinh xảo, đính đá lấp lánh cho cô dâu mini.',
        price: 2200000,
        image: '/images/product2.png',
        category: 'Váy cô dâu'
    },
    {
        name: 'Váy Bồng Xòe Lụa Cao Cấp',
        description: 'Váy bồng công chúa sang trọng với nhiều lớp voan mềm mại.',
        price: 1800000,
        image: '/images/product3.png',
        category: 'Váy cô dâu'
    },
    {
        name: 'Váy Công Chúa Cổ Điển',
        description: 'Thiết kế cổ điển với tay bồng và họa tiết thêu tay thủ công.',
        price: 2500000,
        image: '/images/product4.png',
        category: 'Váy cô dâu'
    },
    {
        name: 'Vest Chú Rể Lịch Lãm',
        description: 'Bộ vest chú rể mini lịch lãm, tinh tế đến từng chi tiết.',
        price: 1200000,
        image: '/images/product5.png',
        category: 'Vest chú rể'
    },
    {
        name: 'Bộ Đôi Cưới Hoàn Hảo',
        description: 'Cặp đôi cô dâu chú rể mini hoàn hảo cho trưng bày tiệc cưới.',
        price: 3500000,
        image: '/images/product6.png',
        category: 'Cặp đôi'
    }
];

const seedDatabase = async () => {
    try {
        console.log(`Connecting to master on ${server}...`);
        let pool = await new sql.ConnectionPool(masterConfig).connect();
        
        console.log(`Checking if database ${databaseName} exists...`);
        const result = await pool.request().query(`IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = '${databaseName}') CREATE DATABASE ${databaseName}`);
        console.log(`Database ${databaseName} confirmed.`);
        await pool.close();
        
        console.log(`Connecting to ${databaseName}...`);
        pool = await new sql.ConnectionPool(dbConfig).connect();
        
        console.log('Creating tables if they do not exist...');
        await pool.request().query(`
            IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Products' AND xtype='U')
            CREATE TABLE Products (
                id INT PRIMARY KEY IDENTITY(1,1),
                name NVARCHAR(255) NOT NULL,
                description NVARCHAR(MAX),
                price DECIMAL(18, 2),
                image NVARCHAR(MAX),
                images NVARCHAR(MAX),
                specifications NVARCHAR(MAX),
                category NVARCHAR(100)
            )
            ELSE
            BEGIN
                IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('Products') AND name = 'images')
                ALTER TABLE Products ADD images NVARCHAR(MAX);
                
                IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('Products') AND name = 'specifications')
                ALTER TABLE Products ADD specifications NVARCHAR(MAX);
            END;

            IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Users' AND xtype='U')
            CREATE TABLE Users (
                id INT PRIMARY KEY IDENTITY(1,1),
                fullName NVARCHAR(255) NOT NULL,
                email NVARCHAR(255) UNIQUE NOT NULL,
                password NVARCHAR(MAX) NOT NULL,
                isAdmin BIT DEFAULT 0,
                createdAt DATETIME DEFAULT GETDATE()
            );
        `);

        console.log('Clearing existing products...');
        await pool.request().query('DELETE FROM Products');

        console.log('Inserting initial products...');
        for (const product of initialProducts) {
            await pool.request()
                .input('name', sql.NVarChar, product.name)
                .input('description', sql.NVarChar, product.description)
                .input('price', sql.Decimal, product.price)
                .input('image', sql.NVarChar, product.image)
                .input('category', sql.NVarChar, product.category)
                .query('INSERT INTO Products (name, description, price, image, category) VALUES (@name, @description, @price, @image, @category)');
        }

        console.log('Seeding admin user...');
        const adminEmail = 'admin@lolen.vn';
        const userExists = await pool.request()
            .input('email', sql.NVarChar, adminEmail)
            .query('SELECT * FROM Users WHERE email = @email');
        
        if (userExists.recordset.length === 0) {
            const hashedPassword = await bcrypt.hash('admin123', 10);
            await pool.request()
                .input('fullName', sql.NVarChar, 'Admin Lọ Len')
                .input('email', sql.NVarChar, adminEmail)
                .input('password', sql.NVarChar, hashedPassword)
                .input('isAdmin', sql.Bit, 1)
                .query('INSERT INTO Users (fullName, email, password, isAdmin) VALUES (@fullName, @email, @password, @isAdmin)');
            console.log('Admin user created successfully.');
        }

        console.log('Database seeded successfully!');
        await pool.close();
        process.exit(0);
    } catch (err) {
        console.error('Error seeding database:', err);
        process.exit(1);
    }
};

seedDatabase();
