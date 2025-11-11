CREATE database ODEFIND;

use template_db;

CREATE TABLE IF NOT EXISTS schools (
    id VARCHAR(50) PRIMARY KEY,
  province VARCHAR(10),
  auth_name VARCHAR(255),
  name VARCHAR(255),
  address VARCHAR(255),
  locality VARCHAR(255),
  category VARCHAR(100),
  french BOOLEAN,
  x_coord DOUBLE,
  y_coord DOUBLE

);