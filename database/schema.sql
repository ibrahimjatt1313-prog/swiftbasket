-- File: database/schema.sql
-- Purpose: Complete relational database schema for SwiftBasket DB (MySQL 8+, InnoDB)

DROP DATABASE IF EXISTS swiftbasket_db;
CREATE DATABASE swiftbasket_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE swiftbasket_db;

-- 1. Customers
CREATE TABLE customers (
    customer_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    phone VARCHAR(30) NULL,
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Admins
CREATE TABLE admins (
    admin_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('super_admin', 'manager') NOT NULL DEFAULT 'manager',
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 3. Categories
CREATE TABLE categories (
    category_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    slug VARCHAR(120) NOT NULL UNIQUE,
    description TEXT NULL,
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 4. Products
CREATE TABLE products (
    product_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    category_id INT UNSIGNED NOT NULL,
    sku VARCHAR(60) NOT NULL UNIQUE,
    name VARCHAR(180) NOT NULL,
    description TEXT NULL,
    image_path VARCHAR(255) NOT NULL DEFAULT 'assets/images/placeholder.svg',
    price DECIMAL(10, 2) NOT NULL,
    stock_qty INT NOT NULL DEFAULT 0,
    low_stock_threshold INT NOT NULL DEFAULT 5,
    is_featured TINYINT(1) NOT NULL DEFAULT 0,
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_products_category FOREIGN KEY (category_id)
        REFERENCES categories(category_id) ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT chk_products_price CHECK (price >= 0.00),
    CONSTRAINT chk_products_stock CHECK (stock_qty >= 0),
    CONSTRAINT chk_products_threshold CHECK (low_stock_threshold >= 0)
) ENGINE=InnoDB;

CREATE INDEX idx_products_name ON products(name);
CREATE INDEX idx_products_category_active ON products(category_id, is_active);

-- 5. Addresses
CREATE TABLE addresses (
    address_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    customer_id INT UNSIGNED NOT NULL,
    label VARCHAR(50) NOT NULL DEFAULT 'Home',
    recipient_name VARCHAR(120) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    street_line1 VARCHAR(200) NOT NULL,
    street_line2 VARCHAR(200) NULL,
    city VARCHAR(100) NOT NULL,
    postal_code VARCHAR(25) NULL,
    is_default TINYINT(1) NOT NULL DEFAULT 0,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_addresses_customer FOREIGN KEY (customer_id)
        REFERENCES customers(customer_id) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

-- 6. Cart (one active cart per customer)
CREATE TABLE cart (
    cart_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    customer_id INT UNSIGNED NOT NULL UNIQUE,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_cart_customer FOREIGN KEY (customer_id)
        REFERENCES customers(customer_id) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

-- 7. Cart_Items
CREATE TABLE cart_items (
    cart_item_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    cart_id INT UNSIGNED NOT NULL,
    product_id INT UNSIGNED NOT NULL,
    quantity INT UNSIGNED NOT NULL DEFAULT 1,
    added_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_cart_items_cart FOREIGN KEY (cart_id)
        REFERENCES cart(cart_id) ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_cart_items_product FOREIGN KEY (product_id)
        REFERENCES products(product_id) ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT uq_cart_product UNIQUE (cart_id, product_id),
    CONSTRAINT chk_cart_qty CHECK (quantity > 0)
) ENGINE=InnoDB;

-- 8. Coupons
CREATE TABLE coupons (
    coupon_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(40) NOT NULL UNIQUE,
    description VARCHAR(200) NULL,
    discount_type ENUM('PERCENT', 'FIXED') NOT NULL,
    discount_value DECIMAL(10, 2) NOT NULL,
    min_order_amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    max_discount_amount DECIMAL(10, 2) NULL,
    global_usage_limit INT UNSIGNED NULL,
    per_customer_limit INT UNSIGNED NOT NULL DEFAULT 1,
    valid_from DATETIME NOT NULL,
    valid_until DATETIME NOT NULL,
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_coupon_value CHECK (discount_value > 0.00),
    CONSTRAINT chk_coupon_min_order CHECK (min_order_amount >= 0.00),
    CONSTRAINT chk_coupon_dates CHECK (valid_until > valid_from),
    CONSTRAINT chk_coupon_customer_limit CHECK (per_customer_limit > 0)
) ENGINE=InnoDB;

-- 10. Flash_Sales
CREATE TABLE flash_sales (
    sale_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(140) NOT NULL,
    description VARCHAR(255) NULL,
    starts_at DATETIME NOT NULL,
    ends_at DATETIME NOT NULL,
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_flash_sale_dates CHECK (ends_at > starts_at)
) ENGINE=InnoDB;

-- 11. Sale_Products
CREATE TABLE sale_products (
    sale_product_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    sale_id INT UNSIGNED NOT NULL,
    product_id INT UNSIGNED NOT NULL,
    sale_price DECIMAL(10, 2) NOT NULL,
    CONSTRAINT fk_sale_products_sale FOREIGN KEY (sale_id)
        REFERENCES flash_sales(sale_id) ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_sale_products_product FOREIGN KEY (product_id)
        REFERENCES products(product_id) ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT uq_sale_product UNIQUE (sale_id, product_id),
    CONSTRAINT chk_sale_price CHECK (sale_price > 0.00)
) ENGINE=InnoDB;

-- 13. Orders
CREATE TABLE orders (
    order_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    customer_id INT UNSIGNED NOT NULL,
    address_id INT UNSIGNED NOT NULL,
    coupon_id INT UNSIGNED NULL,
    shipping_snapshot VARCHAR(500) NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL,
    discount_amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    final_total DECIMAL(10, 2) NOT NULL,
    order_status ENUM('Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled') NOT NULL DEFAULT 'Pending',
    stock_restored TINYINT(1) NOT NULL DEFAULT 0,
    order_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_orders_customer FOREIGN KEY (customer_id)
        REFERENCES customers(customer_id) ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT fk_orders_address FOREIGN KEY (address_id)
        REFERENCES addresses(address_id) ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT fk_orders_coupon FOREIGN KEY (coupon_id)
        REFERENCES coupons(coupon_id) ON UPDATE CASCADE ON DELETE SET NULL,
    CONSTRAINT chk_orders_amounts CHECK (subtotal >= 0.00 AND discount_amount >= 0.00 AND final_total >= 0.00)
) ENGINE=InnoDB;

CREATE INDEX idx_orders_date_status ON orders(order_date, order_status);

-- 14. Order_Items
CREATE TABLE order_items (
    order_item_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    order_id INT UNSIGNED NOT NULL,
    product_id INT UNSIGNED NOT NULL,
    quantity INT UNSIGNED NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    line_total DECIMAL(10, 2) NOT NULL,
    CONSTRAINT fk_order_items_order FOREIGN KEY (order_id)
        REFERENCES orders(order_id) ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_order_items_product FOREIGN KEY (product_id)
        REFERENCES products(product_id) ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT chk_order_item_qty CHECK (quantity > 0),
    CONSTRAINT chk_order_item_prices CHECK (unit_price >= 0.00 AND line_total >= 0.00)
) ENGINE=InnoDB;

-- 9. Coupon_Usage
CREATE TABLE coupon_usage (
    usage_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    coupon_id INT UNSIGNED NOT NULL,
    customer_id INT UNSIGNED NOT NULL,
    order_id INT UNSIGNED NOT NULL,
    discount_applied DECIMAL(10, 2) NOT NULL,
    used_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_coupon_usage_coupon FOREIGN KEY (coupon_id)
        REFERENCES coupons(coupon_id) ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT fk_coupon_usage_customer FOREIGN KEY (customer_id)
        REFERENCES customers(customer_id) ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT fk_coupon_usage_order FOREIGN KEY (order_id)
        REFERENCES orders(order_id) ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT chk_coupon_usage_discount CHECK (discount_applied >= 0.00)
) ENGINE=InnoDB;

-- 15. Payments
CREATE TABLE payments (
    payment_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    order_id INT UNSIGNED NOT NULL,
    payment_method ENUM('COD', 'SIMULATED_ONLINE') NOT NULL,
    payment_status ENUM('PENDING', 'SUCCESSFUL', 'FAILED', 'REFUNDED') NOT NULL DEFAULT 'PENDING',
    amount DECIMAL(10, 2) NOT NULL,
    transaction_ref VARCHAR(80) NOT NULL UNIQUE,
    paid_at DATETIME NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_payments_order FOREIGN KEY (order_id)
        REFERENCES orders(order_id) ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT chk_payments_amount CHECK (amount >= 0.00)
) ENGINE=InnoDB;

-- 12. Price_History
CREATE TABLE price_history (
    history_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    product_id INT UNSIGNED NOT NULL,
    old_price DECIMAL(10, 2) NOT NULL,
    new_price DECIMAL(10, 2) NOT NULL,
    changed_by_admin_id INT UNSIGNED NULL,
    changed_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_price_history_product FOREIGN KEY (product_id)
        REFERENCES products(product_id) ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_price_history_admin FOREIGN KEY (changed_by_admin_id)
        REFERENCES admins(admin_id) ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB;

-- 16. Inventory_Transactions
CREATE TABLE inventory_transactions (
    tx_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    product_id INT UNSIGNED NOT NULL,
    order_id INT UNSIGNED NULL,
    admin_id INT UNSIGNED NULL,
    tx_type ENUM('SALE', 'RESTOCK', 'CANCEL_RESTORE', 'ADJUSTMENT') NOT NULL,
    qty_change INT NOT NULL,
    resulting_stock INT NOT NULL,
    note VARCHAR(255) NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_inv_tx_product FOREIGN KEY (product_id)
        REFERENCES products(product_id) ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT fk_inv_tx_order FOREIGN KEY (order_id)
        REFERENCES orders(order_id) ON UPDATE CASCADE ON DELETE SET NULL,
    CONSTRAINT fk_inv_tx_admin FOREIGN KEY (admin_id)
        REFERENCES admins(admin_id) ON UPDATE CASCADE ON DELETE SET NULL,
    CONSTRAINT chk_inv_resulting_stock CHECK (resulting_stock >= 0)
) ENGINE=InnoDB;

-- Trigger: Log regular product price updates automatically
DELIMITER //
CREATE TRIGGER trg_products_after_price_update
AFTER UPDATE ON products
FOR EACH ROW
BEGIN
    IF OLD.price <> NEW.price THEN
        INSERT INTO price_history (product_id, old_price, new_price, changed_by_admin_id)
        VALUES (NEW.product_id, OLD.price, NEW.price, @current_admin_id);
    END IF;
END //
DELIMITER ;

-- View: Active flash sale prices per product right now
CREATE OR REPLACE VIEW vw_active_flash_prices AS
SELECT
    p.product_id,
    sp.sale_id,
    fs.title AS sale_title,
    fs.ends_at,
    p.price AS regular_price,
    LEAST(p.price, sp.sale_price) AS effective_sale_price
FROM sale_products sp
INNER JOIN flash_sales fs ON sp.sale_id = fs.sale_id
INNER JOIN products p ON sp.product_id = p.product_id
WHERE fs.is_active = 1
  AND p.is_active = 1
  AND NOW() BETWEEN fs.starts_at AND fs.ends_at;

-- Stored Procedure: Restock cancelled order once (prevents duplicate stock restoration)
DELIMITER //
CREATE PROCEDURE sp_restore_cancelled_order_stock(
    IN p_order_id INT UNSIGNED,
    IN p_admin_id INT UNSIGNED
)
BEGIN
    DECLARE v_status VARCHAR(20);
    DECLARE v_restored TINYINT(1);

    START TRANSACTION;

    SELECT order_status, stock_restored
      INTO v_status, v_restored
      FROM orders
     WHERE order_id = p_order_id
     FOR UPDATE;

    IF v_status = 'Cancelled' AND v_restored = 0 THEN
        UPDATE products p
        INNER JOIN order_items oi ON p.product_id = oi.product_id
           SET p.stock_qty = p.stock_qty + oi.quantity
         WHERE oi.order_id = p_order_id;

        INSERT INTO inventory_transactions (product_id, order_id, admin_id, tx_type, qty_change, resulting_stock, note)
        SELECT
            oi.product_id,
            p_order_id,
            p_admin_id,
            'CANCEL_RESTORE',
            oi.quantity,
            p.stock_qty,
            CONCAT('Restored from cancelled order #', p_order_id)
        FROM order_items oi
        INNER JOIN products p ON oi.product_id = p.product_id
        WHERE oi.order_id = p_order_id;

        UPDATE orders
           SET stock_restored = 1
         WHERE order_id = p_order_id;
    END IF;

    COMMIT;
END //
DELIMITER ;