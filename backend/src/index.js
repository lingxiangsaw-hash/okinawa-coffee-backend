require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const authRoutes = require('./routes/auth.routes');
const menuRoutes = require('./routes/menu.routes');
const storesRoutes = require('./routes/stores.routes');
const ordersRoutes = require('./routes/orders.routes');
const loyaltyRoutes = require('./routes/loyalty.routes');
const usersRoutes = require('./routes/users.routes');
const { errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(helmet());
app.use(cors()); // fine for a mobile app; tighten origins if you add a web client
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (req, res) => res.json({ ok: true, service: 'okinawa-coffee-api' }));

app.use('/auth', authRoutes);
app.use('/menu', menuRoutes);
app.use('/stores', storesRoutes);
app.use('/orders', ordersRoutes);
app.use('/loyalty', loyaltyRoutes);
app.use('/users', usersRoutes);

app.use((req, res) => res.status(404).json({ error: 'Not found' }));
app.use(errorHandler);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Okinawa Coffee API listening on http://localhost:${PORT}`);
});
