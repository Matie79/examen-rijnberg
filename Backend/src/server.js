const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();
const helmet = require("helmet");

const authRoutes = require("./routes/auth.routes");
// const customerRoutes = require("./routes/customers.routes");
// const categoryRoutes = require("./routes/categories.routes");
// const productRoutes = require("./routes/products.routes");
// const issueRoutes = require("./routes/issues.routes");

const app = express();
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.get('/health', (req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);
// app.use('/api/customers', customerRoutes);
// app.use('/api/categories', categoryRoutes);
// app.use('/api/products', productRoutes);
// app.use('/api/issues', issueRoutes);

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});