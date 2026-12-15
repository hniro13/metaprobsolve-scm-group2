-- MPS-DB-001 META ProbSolve! database schema  v1.0.1 (CR-003: added indexes for problem summary query)
CREATE DATABASE IF NOT EXISTS meta_probsolve;
USE meta_probsolve;

CREATE TABLE roles (
  role_id INT PRIMARY KEY,
  role_name VARCHAR(20) NOT NULL
);
INSERT INTO roles VALUES (1, 'User'), (2, 'Admin');

CREATE TABLE users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  role_id INT NOT NULL,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  failed_attempts INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  FOREIGN KEY (role_id) REFERENCES roles(role_id)
);

CREATE TABLE problems (
  problem_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(150) NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(50) NOT NULL,
  status VARCHAR(20) DEFAULT 'Open',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id)
);

CREATE TABLE problem_votes (
  vote_id INT AUTO_INCREMENT PRIMARY KEY,
  problem_id INT NOT NULL,
  user_id INT NOT NULL,
  vote TINYINT NOT NULL,
  rating TINYINT NOT NULL,
  voted_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (problem_id, user_id),
  FOREIGN KEY (problem_id) REFERENCES problems(problem_id),
  FOREIGN KEY (user_id) REFERENCES users(user_id)
);

CREATE TABLE workspaces (
  workspace_id INT AUTO_INCREMENT PRIMARY KEY,
  created_by INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(user_id)
);

CREATE TABLE workspace_items (
  item_id INT AUTO_INCREMENT PRIMARY KEY,
  workspace_id INT NOT NULL,
  user_id INT NOT NULL,
  title VARCHAR(150) NOT NULL,
  file_path VARCHAR(255),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (workspace_id) REFERENCES workspaces(workspace_id),
  FOREIGN KEY (user_id) REFERENCES users(user_id)
);

CREATE TABLE repositories (
  repository_id INT AUTO_INCREMENT PRIMARY KEY,
  created_by INT NOT NULL,
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  FOREIGN KEY (created_by) REFERENCES users(user_id)
);

CREATE TABLE resources (
  resource_id INT AUTO_INCREMENT PRIMARY KEY,
  repository_id INT NOT NULL,
  uploaded_by INT NOT NULL,
  file_name VARCHAR(150) NOT NULL,
  file_size INT NOT NULL,
  version_no INT DEFAULT 1,
  FOREIGN KEY (repository_id) REFERENCES repositories(repository_id),
  FOREIGN KEY (uploaded_by) REFERENCES users(user_id)
);

CREATE TABLE issues (
  issue_id INT AUTO_INCREMENT PRIMARY KEY,
  problem_id INT,
  reported_by INT NOT NULL,
  title VARCHAR(150) NOT NULL,
  status VARCHAR(20) DEFAULT 'Open',
  priority VARCHAR(10) DEFAULT 'Medium',
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (problem_id) REFERENCES problems(problem_id),
  FOREIGN KEY (reported_by) REFERENCES users(user_id)
);

CREATE TABLE events_news (
  event_id INT AUTO_INCREMENT PRIMARY KEY,
  created_by INT NOT NULL,
  title VARCHAR(150) NOT NULL,
  description TEXT,
  event_date DATE,
  category VARCHAR(30),
  FOREIGN KEY (created_by) REFERENCES users(user_id)
);

-- CR-003: indexes to speed up the problem summary dashboard
CREATE INDEX idx_problem_votes_problem ON problem_votes(problem_id);
CREATE INDEX idx_problems_status ON problems(status);
