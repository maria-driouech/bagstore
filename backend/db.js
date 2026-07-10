const sql = require("mssql");

const config = {
    user: "sa",
    password: "Azhar@12345",
    server: "DESKTOP-DOQPEVH\\TEW_SQLEXPRESS",
    database: "BagStore",
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

sql.connect(config)
.then(() => {
    console.log("✅ Connected to SQL Server");
})
.catch(err => {
    console.log(err);
});

module.exports = sql;