CREATE TABLE IF NOT EXISTS todos (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT FALSE,
    category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
    priority VARCHAR(10) CHECK (priority IN ('low', 'medium', 'high')),
    due_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO todos (title, description, completed, category_id, priority, due_date)
VALUES
('Buy groceries', 'Milk, eggs, bread, fruit', FALSE, 1, 'medium', '2025-11-25 10:00:00'),

('Finish project report', 'Complete the final section and send to supervisor', FALSE, 2, 'high', '2025-11-23 17:00:00'),

('Workout session', '45-minute cardio and strength training', TRUE, 3, 'low', NULL),

('Pay electricity bill', 'Due this week', FALSE, 1, 'high', '2025-11-22 23:59:00'),

('Clean the house', 'Living room, kitchen, and bedroom', FALSE, NULL, 'medium', NULL),

('Prepare presentation', 'Slides for Monday morning meeting', FALSE, 2, 'high', '2025-11-24 09:00:00'),

('Read a book', 'Continue chapter 5 of Atomic Habits', TRUE, NULL, 'low', NULL),

('Car service', 'Annual maintenance and oil change', FALSE, 3, 'medium', '2025-11-30 14:00:00'),

('Grocery restock', 'Refill snacks & beverages', FALSE, 1, 'low', '2025-11-26 15:00:00'),

('Plan weekend trip', 'Look for destinations & budget', FALSE, NULL, 'medium', NULL),

('Study Golang', 'Review GORM documentation and build small project', FALSE, 2, 'high', '2025-11-28 20:00:00');


CREATE INDEX idx_todos_completed ON todos(completed);
CREATE INDEX idx_todos_category_id ON todos(category_id);
CREATE INDEX idx_todos_priority ON todos(priority);
CREATE INDEX idx_todos_created_at ON todos(created_at DESC);