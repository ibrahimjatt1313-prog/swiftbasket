-- File: database/sample-data.sql
-- Purpose: Realistic sample records for SwiftBasket DB testing and demonstrations

USE swiftbasket_db;

SET @current_admin_id = NULL;

-- Admins (2 accounts)
INSERT INTO admins (full_name, email, password_hash, role) VALUES
('Dr. Tariq Mehmood', 'admin@swiftbasket.local', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'super_admin'),
('Sana Siddiqui', 'manager@swiftbasket.local', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'manager');

SET @current_admin_id = 1;

-- Customers (5 accounts)
INSERT INTO customers (full_name, email, password_hash, phone) VALUES
('Bilal Ahmad', 'bilal.ahmad@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '+92-300-5550101'),
('Hina Raza', 'hina.raza@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '+92-301-5550102'),
('Usman Tariq', 'usman.tariq@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '+92-302-5550103'),
('Ayesha Noor', 'ayesha.noor@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '+92-303-5550104'),
('Hamza Farooq', 'hamza.farooq@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '+92-304-5550105');

-- Addresses (6 addresses across customers)
INSERT INTO addresses (customer_id, label, recipient_name, phone, street_line1, city, postal_code, is_default) VALUES
(1, 'Home', 'Bilal Ahmad', '+92-300-5550101', '14 Canal Road, Peoples Colony', 'Faisalabad', '38000', 1),
(1, 'Office', 'Bilal Ahmad', '+92-300-5550101', 'Suite 8, Kohinoor IT Tower', 'Faisalabad', '38000', 0),
(2, 'Home', 'Hina Raza', '+92-301-5550102', '42 Gulberg III, Main Boulevard', 'Lahore', '54660', 1),
(3, 'Home', 'Usman Tariq', '+92-302-5550103', '9 F-8/2 Street 19', 'Islamabad', '44000', 1),
(4, 'Home', 'Ayesha Noor', '+92-303-5550104', '27 Clifton Block 4', 'Karachi', '75600', 1),
(5, 'Home', 'Hamza Farooq', '+92-304-5550105', '19 Model Town B', 'Bahawalpur', '63100', 1);

-- Categories (5 categories)
INSERT INTO categories (name, slug, description) VALUES
('Electronics & Gadgets', 'electronics-gadgets', 'Keyboards, mice, webcams, audio gear, and everyday tech.'),
('Home & Kitchen', 'home-kitchen', 'Cookware, storage, lighting, and practical home essentials.'),
('Books & Stationery', 'books-stationery', 'Computer science textbooks, notebooks, pens, and desk tools.'),
('Fashion & Apparel', 'fashion-apparel', 'Everyday wear, hoodies, caps, and breathable basics.'),
('Sports & Fitness', 'sports-fitness', 'Resistance bands, hydration bottles, yoga mats, and training gear.');

-- Products (20 products, including low-stock items)
INSERT INTO products (category_id, sku, name, description, price, stock_qty, low_stock_threshold, is_featured) VALUES
(1, 'SB-ELEC-001', 'Mechanical TKL Keyboard', 'Hot-swappable tactile switches with PBT keycaps.', 85.00, 24, 5, 1),
(1, 'SB-ELEC-002', 'Wireless Ergonomic Mouse', 'Dual-mode 2.4GHz and Bluetooth mouse with silent clicks.', 42.00, 4, 6, 1),
(1, 'SB-ELEC-003', '1080p HD Webcam', 'Auto-focus webcam with dual noise-canceling mics.', 55.00, 18, 5, 0),
(1, 'SB-ELEC-004', 'USB-C 7-Port Hub', 'Aluminum multi-port hub with 100W power delivery.', 49.00, 3, 5, 1),
(1, 'SB-ELEC-005', 'Over-Ear Studio Headphones', 'Closed-back monitoring headphones with detachable cable.', 95.00, 15, 5, 0),
(2, 'SB-HOME-001', 'Stainless Steel Kettle 1.7L', 'Rapid-boil electric kettle with auto shut-off.', 38.00, 20, 5, 1),
(2, 'SB-HOME-002', 'Glass Meal Prep Set (5-Pack)', 'Oven-safe borosilicate containers with locking lids.', 32.00, 28, 6, 0),
(2, 'SB-HOME-003', 'LED Desk Study Lamp', 'Dimmable warm-to-cool light with eye-care diffuser.', 29.00, 2, 5, 1),
(2, 'SB-HOME-004', 'Cast Iron Skillet 10-Inch', 'Pre-seasoned heavy skillet for stovetop and oven.', 46.00, 12, 4, 0),
(3, 'SB-BOOK-001', 'Database Systems Study Guide', 'Clear guide to relational modeling, SQL, and transactions.', 45.00, 35, 8, 1),
(3, 'SB-BOOK-002', 'Dot-Grid Hardcover Notebook', 'A5 192-page 120gsm archival paper notebook.', 16.00, 50, 10, 0),
(3, 'SB-BOOK-003', 'Fine-Line Gel Pen Set (8)', 'Smudge-resistant 0.5mm black and blue pens.', 12.00, 40, 10, 0),
(3, 'SB-BOOK-004', 'Algorithms & Data Structures', 'Problem-solving reference with complexity analysis.', 52.00, 4, 5, 0),
(4, 'SB-FASH-001', 'Heavyweight Cotton Hoodie', 'Brushed fleece pullover in dark navy.', 44.00, 22, 6, 1),
(4, 'SB-FASH-002', 'Everyday Crewneck Tee (2-Pack)', 'Breathable combed cotton tees.', 26.00, 30, 8, 0),
(4, 'SB-FASH-003', 'Structured Twill Cap', 'Adjustable strap cap with embroidered crest.', 18.00, 3, 5, 0),
(4, 'SB-FASH-004', 'Water-Resistant Daypack 24L', 'Padded 15.6-inch laptop sleeve and side pockets.', 58.00, 14, 5, 1),
(5, 'SB-SPRT-001', 'Insulated Steel Bottle 1L', 'Double-wall vacuum flask keeps drinks cold 24h.', 24.00, 27, 6, 1),
(5, 'SB-SPRT-002', 'High-Density Yoga Mat 6mm', 'Non-slip textured mat with carrying strap.', 34.00, 16, 5, 0),
(5, 'SB-SPRT-003', 'Fabric Resistance Loop Bands', 'Three-level non-rolling hip and glute bands.', 19.00, 25, 6, 0);

-- Sample historical price update (triggers trg_products_after_price_update)
UPDATE products SET price = 42.00 WHERE product_id = 2;

-- Coupons (5 coupons: active, percentage, fixed, expiring/future, and inactive)
INSERT INTO coupons (code, description, discount_type, discount_value, min_order_amount, max_discount_amount, global_usage_limit, per_customer_limit, valid_from, valid_until, is_active) VALUES
('SAVE10', '10% off orders above $50 (up to $25)', 'PERCENT', 10.00, 50.00, 25.00, 100, 2, '2026-01-01 00:00:00', '2027-12-31 23:59:59', 1),
('FLAT15', '$15 flat discount on orders of $80+', 'FIXED', 15.00, 80.00, NULL, 50, 1, '2026-01-01 00:00:00', '2027-12-31 23:59:59', 1),
('CAMPUS20', '20% student deal up to $30', 'PERCENT', 20.00, 40.00, 30.00, 200, 3, '2026-01-01 00:00:00', '2027-12-31 23:59:59', 1),
('EXPIRED5', 'Expired seasonal promo', 'FIXED', 5.00, 20.00, NULL, 50, 1, '2025-01-01 00:00:00', '2025-12-31 23:59:59', 1),
('PAUSED25', 'Temporarily disabled flash code', 'PERCENT', 25.00, 60.00, 40.00, 25, 1, '2026-01-01 00:00:00', '2027-12-31 23:59:59', 0);

-- Flash Sales (2 sales: 1 active now, 1 expired)
INSERT INTO flash_sales (title, description, starts_at, ends_at, is_active) VALUES
('November Tech & Study Flash Sale', 'Limited-time discounts on selected gadgets and books.', '2026-11-01 00:00:00', '2026-12-31 23:59:59', 1),
('Spring Clearance Event', 'Past clearance sale (expired).', '2026-03-01 00:00:00', '2026-03-15 23:59:59', 0);

INSERT INTO sale_products (sale_id, product_id, sale_price) VALUES
(1, 1, 69.00),
(1, 3, 44.00),
(1, 10, 36.00),
(2, 6, 29.00);

-- Sample Orders (4 orders across statuses)
INSERT INTO orders (customer_id, address_id, coupon_id, shipping_snapshot, subtotal, discount_amount, final_total, order_status, stock_restored, order_date) VALUES
(1, 1, 1, 'Bilal Ahmad | 14 Canal Road, Peoples Colony, Faisalabad | +92-300-5550101', 127.00, 12.70, 114.30, 'Delivered', 0, '2026-10-14 14:20:00'),
(2, 3, NULL, 'Hina Raza | 42 Gulberg III, Main Boulevard, Lahore | +92-301-5550102', 74.00, 0.00, 74.00, 'Shipped', 0, '2026-11-05 11:10:00'),
(3, 4, 2, 'Usman Tariq | 9 F-8/2 Street 19, Islamabad | +92-302-5550103', 95.00, 15.00, 80.00, 'Processing', 0, '2026-11-18 16:45:00'),
(4, 5, NULL, 'Ayesha Noor | 27 Clifton Block 4, Karachi | +92-303-5550104', 58.00, 0.00, 58.00, 'Pending', 0, '2026-11-26 09:30:00');

INSERT INTO order_items (order_id, product_id, quantity, unit_price, line_total) VALUES
(1, 1, 1, 85.00, 85.00),
(1, 2, 1, 42.00, 42.00),
(2, 6, 1, 38.00, 38.00),
(2, 10, 1, 36.00, 36.00),
(3, 5, 1, 95.00, 95.00),
(4, 17, 1, 58.00, 58.00);

INSERT INTO coupon_usage (coupon_id, customer_id, order_id, discount_applied, used_at) VALUES
(1, 1, 1, 12.70, '2026-10-14 14:20:00'),
(2, 3, 3, 15.00, '2026-11-18 16:45:00');

INSERT INTO payments (order_id, payment_method, payment_status, amount, transaction_ref, paid_at) VALUES
(1, 'SIMULATED_ONLINE', 'SUCCESSFUL', 114.30, 'TXN-SB-20261014-0001', '2026-10-14 14:20:05'),
(2, 'COD', 'PENDING', 74.00, 'TXN-SB-20261105-0002', NULL),
(3, 'SIMULATED_ONLINE', 'SUCCESSFUL', 80.00, 'TXN-SB-20261118-0003', '2026-11-18 16:45:04'),
(4, 'COD', 'PENDING', 58.00, 'TXN-SB-20261126-0004', NULL);

INSERT INTO inventory_transactions (product_id, order_id, admin_id, tx_type, qty_change, resulting_stock, note, created_at) VALUES
(1, 1, NULL, 'SALE', -1, 24, 'Order #1 item deduction', '2026-10-14 14:20:00'),
(2, 1, NULL, 'SALE', -1, 4, 'Order #1 item deduction', '2026-10-14 14:20:00'),
(6, 2, NULL, 'SALE', -1, 20, 'Order #2 item deduction', '2026-11-05 11:10:00'),
(10, 2, NULL, 'SALE', -1, 35, 'Order #2 item deduction', '2026-11-05 11:10:00'),
(5, 3, NULL, 'SALE', -1, 15, 'Order #3 item deduction', '2026-11-18 16:45:00'),
(17, 4, NULL, 'SALE', -1, 14, 'Order #4 item deduction', '2026-11-26 09:30:00');