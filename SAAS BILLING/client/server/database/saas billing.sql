CREATE DATABASE saas_billing;

USE saas_billing;

CREATE TABLE bills(
    id INT PRIMARY KEY AUTO_INCREMENT,
    customer_name VARCHAR(100),
    amount DECIMAL(10,2)
);