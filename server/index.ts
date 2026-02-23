import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Supabase configuration
const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const supabase = createClient(supabaseUrl, supabaseServiceKey);

app.use(cors());
app.use(express.json());

// Utility to handle Supabase errors
const handleSupabaseError = (res: any, error: any) => {
  console.error('Supabase Error:', error);
  return res.status(500).json({ error: error.message });
};

// --- API Endpoints ---

// 1. Subscribe to newsletter
app.post('/api/subscribe', async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'Email is required' });

  const { data, error } = await supabase
    .from('subscriptions')
    .insert([{ email, created_at: new Date().toISOString() }]);

  if (error) return handleSupabaseError(res, error);
  res.status(201).json({ message: 'Subscribed successfully', data });
});

// 2. Save a booking/quotation
app.post('/api/bookings', async (req, res) => {
  const { category, package: pkg, add_ons, total_price, user_email } = req.body;
  
  const { data, error } = await supabase
    .from('bookings')
    .insert([{
      category,
      package: pkg,
      add_ons,
      total_price,
      user_email,
      status: 'locked',
      created_at: new Date().toISOString()
    }]);

  if (error) return handleSupabaseError(res, error);
  res.status(201).json({ message: 'Booking locked successfully', data });
});

// 3. Get all bookings (for admin view later)
app.get('/api/bookings', async (req, res) => {
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return handleSupabaseError(res, error);
  res.json(data);
});

// Start server
app.listen(port, () => {
  console.log(`Backend server running at http://localhost:${port}`);
});
