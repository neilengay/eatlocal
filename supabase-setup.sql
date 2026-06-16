-- ═══════════════════════════════════════════════════════════
-- EAT LIKE A LOCAL — Supabase Database Setup
-- Run this entire script in Supabase → SQL Editor → New Query
-- ═══════════════════════════════════════════════════════════

-- Create vendors table
CREATE TABLE IF NOT EXISTS vendors (
  id            BIGSERIAL PRIMARY KEY,
  name          TEXT NOT NULL,
  dish          TEXT NOT NULL,
  address       TEXT NOT NULL,
  neighbourhood TEXT NOT NULL,
  city          TEXT NOT NULL DEFAULT 'Da Nang',
  lat           DECIMAL(10, 7) NOT NULL,
  lng           DECIMAL(10, 7) NOT NULL,
  hours         TEXT,
  price_range   TEXT,
  cash_only     BOOLEAN DEFAULT true,
  insider_tip   TEXT,
  since         TEXT,
  must_order    TEXT[],
  tags          TEXT[],
  is_top_pick   BOOLEAN DEFAULT false,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Allow public read access (anyone can view vendors)
ALTER TABLE vendors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view vendors"
  ON vendors FOR SELECT
  USING (true);

-- ═══════════════════════════════════════════════
-- SEED DATA — First 5 Da Nang Vendors
-- ═══════════════════════════════════════════════

INSERT INTO vendors (name, dish, address, neighbourhood, city, lat, lng, hours, price_range, cash_only, insider_tip, since, must_order, tags, is_top_pick)
VALUES
(
  'Bánh Mì Bà Lan',
  'Bánh Mì',
  '43 Lê Đình Dương, Hải Châu',
  'Hải Châu',
  'Da Nang',
  16.0678,
  108.2208,
  '6:00 – 11:00am',
  '15,000 – 25,000₫',
  true,
  'Get here before 8am — the bánh mì pâté sells out first. Order two. You will regret not ordering two.',
  '1978',
  ARRAY['Bánh mì pâté', 'Bánh mì thịt', 'Bánh mì chả'],
  ARRAY['Street food', 'Breakfast', 'Cash only'],
  true
),
(
  'Mì Quảng 1A',
  'Mì Quảng',
  '1A Hải Phòng, Thanh Khê',
  'Thanh Khê',
  'Da Nang',
  16.0748,
  108.2069,
  '6:00am – 12:00pm',
  '35,000 – 45,000₫',
  true,
  'Ask for extra peanuts and crackers. The broth here is lighter than Hoi An style — that is intentional. Do not ask them to make it heavier.',
  '1995',
  ARRAY['Mì quảng tôm thịt', 'Mì quảng gà'],
  ARRAY['Noodles', 'Lunch', 'Da Nang institution'],
  true
),
(
  'Bún Bò Cô Xuân',
  'Bún Bò Huế',
  '12 Hoàng Diệu, Hải Châu',
  'Hải Châu',
  'Da Nang',
  16.0698,
  108.2238,
  '5:30 – 10:00am',
  '40,000₫',
  true,
  'She sells out every single day. If you arrive after 9am, there is a real chance you will miss it. The pork knuckle version is the one to get.',
  '2001',
  ARRAY['Bún bò giò heo', 'Bún bò đặc biệt'],
  ARRAY['Noodles', 'Breakfast', 'Sells out daily'],
  false
),
(
  'Bún Chả Cá Bà Được',
  'Bún Chả Cá',
  '109 Nguyễn Chí Thanh, Hải Châu',
  'Hải Châu',
  'Da Nang',
  16.0712,
  108.2198,
  '6:00am – 1:00pm',
  '30,000 – 40,000₫',
  true,
  'Bún chả cá is Da Nang''s own dish — you will not find it this good anywhere else. The fish cake is made fresh every morning. Add a squeeze of lime and do not skip the chilli.',
  '1989',
  ARRAY['Bún chả cá đặc biệt'],
  ARRAY['Noodles', 'Breakfast', 'Da Nang specialty'],
  false
),
(
  'Cơm Gà Bà Luận',
  'Cơm Gà',
  '22 Lý Tự Trọng, Hải Châu',
  'Hải Châu',
  'Da Nang',
  16.0688,
  108.2218,
  '10:00am – 2:00pm',
  '45,000 – 55,000₫',
  false,
  'The chicken rice here uses free-range chicken from outside the city. The rice is cooked in chicken fat — do not ask for plain rice, it defeats the purpose. Lunch only.',
  '2008',
  ARRAY['Cơm gà xé', 'Cơm gà nguyên con'],
  ARRAY['Rice', 'Lunch', 'Local favourite'],
  false
);

-- ═══════════════════════════════════════════════
-- Verify it worked — you should see 5 rows
-- ═══════════════════════════════════════════════
SELECT id, name, dish, neighbourhood FROM vendors ORDER BY id;
