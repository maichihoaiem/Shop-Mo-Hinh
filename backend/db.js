const sql = require('mssql/msnodesqlv8');
require('dotenv').config();

const config = {
    connectionString: `Driver={SQL Server};Server=${process.env.DB_SERVER || 'localhost'};Database=${process.env.DB_DATABASE || 'ShopMoHinhDB'};Trusted_Connection=yes;`,
    options: {
        trustedConnection: true
    }
};

const poolPromise = new sql.ConnectionPool(config)
    .connect()
    .then(pool => {
        console.log('Connected to SQL Server (Windows Authentication)');
        return pool;
    })
    .catch(err => {
        console.error('Database Connection Failed! ', err);
        process.exit(1);
    });

module.exports = {
    sql, poolPromise
};
