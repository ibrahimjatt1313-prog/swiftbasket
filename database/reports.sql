-- File: database/reports.sql
-- Purpose: 10 required SQL queries for SwiftBasket DB reports and viva demonstration

USE swiftbasket_db;

-- 1. Best-selling products by units sold
SELECT
    p.product_id,
    p.sku,
    p.name,
    COALESCE(SUM(oi.quantity), 0) AS units_sold,
    COALESCE(SUM(oi.line_total), 0.00) AS gross_item_revenue
FROM products p
LEFT JOIN order_items oi ON p.product_id = oi.product_id
LEFT JOIN orders o ON oi.order_id = o.order_id AND o.order_status <> 'Cancelled'
GROUP BY p.product_id, p.sku, p.name
ORDER BY units_sold DESC, gross_item_revenue DESC;

-- 2. Revenue by category (excluding cancelled orders)
SELECT
    c.category_id,
    c.name AS category_name,
    COUNT(DISTINCT oi.order_id) AS orders_count,
    COALESCE(SUM(oi.quantity), 0) AS total_units,
    COALESCE(SUM(oi.line_total), 0.00) AS category_revenue
FROM categories c
LEFT JOIN products p ON c.category_id = p.category_id
LEFT JOIN order_items oi ON p.product_id = oi.product_id
LEFT JOIN orders o ON oi.order_id = o.order_id AND o.order_status <> 'Cancelled'
GROUP BY c.category_id, c.name
ORDER BY category_revenue DESC;

-- 3. Monthly sales report
SELECT
    DATE_FORMAT(o.order_date, '%Y-%m') AS sales_month,
    COUNT(o.order_id) AS total_orders,
    SUM(o.subtotal) AS gross_subtotal,
    SUM(o.discount_amount) AS total_discounts,
    SUM(o.final_total) AS net_revenue
FROM orders o
WHERE o.order_status <> 'Cancelled'
GROUP BY DATE_FORMAT(o.order_date, '%Y-%m')
ORDER BY sales_month DESC;

-- 4. Total revenue & summary KPIs
SELECT
    (SELECT COUNT(*) FROM customers) AS total_customers,
    (SELECT COUNT(*) FROM products WHERE is_active = 1) AS active_products,
    (SELECT COUNT(*) FROM orders WHERE order_status <> 'Cancelled') AS valid_orders,
    (SELECT COALESCE(SUM(final_total), 0.00) FROM orders WHERE order_status <> 'Cancelled') AS total_revenue;

-- 5. Low-stock products (at or below low_stock_threshold)
SELECT
    p.product_id,
    p.sku,
    p.name,
    c.name AS category_name,
    p.stock_qty,
    p.low_stock_threshold
FROM products p
INNER JOIN categories c ON p.category_id = c.category_id
WHERE p.is_active = 1
  AND p.stock_qty <= p.low_stock_threshold
ORDER BY p.stock_qty ASC, p.name ASC;

-- 6. Coupon usage statistics
SELECT
    cp.coupon_id,
    cp.code,
    cp.discount_type,
    cp.discount_value,
    COUNT(cu.usage_id) AS times_used,
    COUNT(DISTINCT cu.customer_id) AS unique_customers,
    COALESCE(SUM(cu.discount_applied), 0.00) AS total_discount_given
FROM coupons cp
LEFT JOIN coupon_usage cu ON cp.coupon_id = cu.coupon_id
GROUP BY cp.coupon_id, cp.code, cp.discount_type, cp.discount_value
ORDER BY times_used DESC, total_discount_given DESC;

-- 7. Active flash sale products (using the view)
SELECT
    product_id,
    sale_id,
    sale_title,
    regular_price,
    effective_sale_price,
    (regular_price - effective_sale_price) AS savings,
    ends_at
FROM vw_active_flash_prices
ORDER BY savings DESC;

-- 8. Customer order history (parameterized by customer_id = 1)
SELECT
    o.order_id,
    o.order_date,
    o.order_status,
    o.subtotal,
    o.discount_amount,
    o.final_total,
    p.payment_method,
    p.payment_status,
    COUNT(oi.order_item_id) AS item_count
FROM orders o
LEFT JOIN payments p ON o.order_id = p.order_id
LEFT JOIN order_items oi ON o.order_id = oi.order_id
WHERE o.customer_id = 1
GROUP BY o.order_id, o.order_date, o.order_status, o.subtotal, o.discount_amount, o.final_total, p.payment_method, p.payment_status
ORDER BY o.order_date DESC;

-- 9. Products with the highest revenue (HAVING filter on revenue greater than 0)
SELECT
    p.product_id,
    p.name,
    SUM(oi.line_total) AS product_revenue
FROM products p
INNER JOIN order_items oi ON p.product_id = oi.product_id
INNER JOIN orders o ON oi.order_id = o.order_id
WHERE o.order_status <> 'Cancelled'
GROUP BY p.product_id, p.name
HAVING SUM(oi.line_total) > 0.00
ORDER BY product_revenue DESC;

-- 10. Price history of a selected product (product_id = 2)
SELECT
    ph.history_id,
    p.name AS product_name,
    ph.old_price,
    ph.new_price,
    (ph.new_price - ph.old_price) AS price_delta,
    COALESCE(a.full_name, 'System / Script') AS changed_by,
    ph.changed_at
FROM price_history ph
INNER JOIN products p ON ph.product_id = p.product_id
LEFT JOIN admins a ON ph.changed_by_admin_id = a.admin_id
WHERE ph.product_id = 2
ORDER BY ph.changed_at DESC;