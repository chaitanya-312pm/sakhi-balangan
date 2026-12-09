PRAGMA foreign_keys = ON;

CREATE TABLE roles (id INTEGER PRIMARY KEY, name TEXT UNIQUE NOT NULL);

CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  username TEXT UNIQUE NOT NULL COLLATE NOCASE,
  email TEXT, phone TEXT,
  password_hash TEXT NOT NULL,
  full_name TEXT NOT NULL,
  role_id INTEGER NOT NULL REFERENCES roles(id),
  status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','pending','inactive')),
  must_change INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE anganwadi_centres (
  id INTEGER PRIMARY KEY,
  code TEXT UNIQUE NOT NULL, name TEXT NOT NULL, address TEXT NOT NULL,
  location TEXT, contact TEXT, operating_hours TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','inactive'))
);

CREATE TABLE workers (
  id INTEGER PRIMARY KEY,
  user_id INTEGER UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  centre_id INTEGER REFERENCES anganwadi_centres(id)
);

CREATE TABLE parents (
  id INTEGER PRIMARY KEY,
  user_id INTEGER UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  address TEXT
);

CREATE TABLE children (
  id INTEGER PRIMARY KEY,
  child_code TEXT UNIQUE NOT NULL, name TEXT NOT NULL, dob TEXT NOT NULL,
  gender TEXT NOT NULL CHECK(gender IN ('Male','Female','Other')),
  address TEXT, centre_id INTEGER NOT NULL REFERENCES anganwadi_centres(id),
  guardian_name TEXT, guardian_contact TEXT, emergency_contact TEXT,
  enrollment_date TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','inactive','graduated','transferred'))
);
CREATE INDEX idx_children_centre ON children(centre_id);

CREATE TABLE parent_child_relationships (
  id INTEGER PRIMARY KEY,
  parent_id INTEGER NOT NULL REFERENCES parents(id) ON DELETE CASCADE,
  child_id INTEGER NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  relation TEXT NOT NULL DEFAULT 'Parent',
  verified INTEGER NOT NULL DEFAULT 0,
  verified_by INTEGER REFERENCES users(id),
  UNIQUE(parent_id, child_id)
);
CREATE INDEX idx_pcr_parent ON parent_child_relationships(parent_id);

CREATE TABLE enrollments (
  id INTEGER PRIMARY KEY,
  child_id INTEGER NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  centre_id INTEGER NOT NULL REFERENCES anganwadi_centres(id),
  start_date TEXT NOT NULL, end_date TEXT,
  status TEXT NOT NULL DEFAULT 'active'
);

CREATE TABLE attendance (
  id INTEGER PRIMARY KEY,
  child_id INTEGER NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  centre_id INTEGER NOT NULL REFERENCES anganwadi_centres(id),
  date TEXT NOT NULL,
  status TEXT NOT NULL CHECK(status IN ('present','absent')),
  marked_by INTEGER REFERENCES users(id),
  UNIQUE(child_id, date)
);
CREATE INDEX idx_att_centre_date ON attendance(centre_id, date);

CREATE TABLE growth_records (
  id INTEGER PRIMARY KEY,
  child_id INTEGER NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  date TEXT NOT NULL,
  height_cm REAL NOT NULL CHECK(height_cm > 0),
  weight_kg REAL NOT NULL CHECK(weight_kg > 0),
  remarks TEXT, recorded_by INTEGER REFERENCES users(id)
);
CREATE INDEX idx_growth_child ON growth_records(child_id, date);

CREATE TABLE nutrition_menus (
  id INTEGER PRIMARY KEY,
  centre_id INTEGER NOT NULL REFERENCES anganwadi_centres(id),
  menu_date TEXT NOT NULL,
  menu_type TEXT NOT NULL DEFAULT 'daily' CHECK(menu_type IN ('daily','weekly')),
  meal TEXT NOT NULL, items TEXT NOT NULL,
  created_by INTEGER REFERENCES users(id)
);

CREATE TABLE food_distribution (
  id INTEGER PRIMARY KEY,
  centre_id INTEGER NOT NULL REFERENCES anganwadi_centres(id),
  date TEXT NOT NULL, food_item TEXT NOT NULL,
  qty_available REAL NOT NULL, qty_distributed REAL NOT NULL CHECK(qty_distributed >= 0),
  children_served INTEGER NOT NULL CHECK(children_served >= 0),
  remarks TEXT, recorded_by INTEGER REFERENCES users(id)
);

CREATE TABLE learning_activities (
  id INTEGER PRIMARY KEY,
  centre_id INTEGER NOT NULL REFERENCES anganwadi_centres(id),
  activity_date TEXT NOT NULL, category TEXT NOT NULL,
  title TEXT NOT NULL, description TEXT, file_name TEXT,
  created_by INTEGER REFERENCES users(id)
);

CREATE TABLE activity_completions (
  id INTEGER PRIMARY KEY,
  activity_id INTEGER NOT NULL REFERENCES learning_activities(id) ON DELETE CASCADE,
  child_id INTEGER NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  completed_on TEXT NOT NULL,
  UNIQUE(activity_id, child_id)
);

CREATE TABLE inventory_items (
  id INTEGER PRIMARY KEY,
  centre_id INTEGER NOT NULL REFERENCES anganwadi_centres(id),
  category TEXT NOT NULL, name TEXT NOT NULL, unit TEXT NOT NULL,
  quantity REAL NOT NULL DEFAULT 0 CHECK(quantity >= 0),
  min_level REAL NOT NULL DEFAULT 0,
  UNIQUE(centre_id, name)
);

CREATE TABLE stock_transactions (
  id INTEGER PRIMARY KEY,
  item_id INTEGER NOT NULL REFERENCES inventory_items(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK(type IN ('received','consumed')),
  quantity REAL NOT NULL CHECK(quantity > 0),
  note TEXT, date TEXT NOT NULL, user_id INTEGER REFERENCES users(id)
);

CREATE TABLE stock_requests (
  id INTEGER PRIMARY KEY,
  centre_id INTEGER NOT NULL REFERENCES anganwadi_centres(id),
  item_name TEXT NOT NULL, quantity REAL NOT NULL, reason TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected')),
  requested_by INTEGER REFERENCES users(id), decided_by INTEGER REFERENCES users(id),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE announcements (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL, body TEXT NOT NULL,
  centre_id INTEGER REFERENCES anganwadi_centres(id),
  audience TEXT NOT NULL DEFAULT 'everyone' CHECK(audience IN ('everyone','workers','parents')),
  created_by INTEGER REFERENCES users(id),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE notifications (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL, body TEXT, is_read INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX idx_notif_user ON notifications(user_id, is_read);

CREATE TABLE parent_queries (
  id INTEGER PRIMARY KEY,
  parent_id INTEGER NOT NULL REFERENCES parents(id) ON DELETE CASCADE,
  child_id INTEGER REFERENCES children(id), centre_id INTEGER REFERENCES anganwadi_centres(id),
  type TEXT NOT NULL, subject TEXT NOT NULL, message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','answered')),
  response TEXT, responded_by INTEGER REFERENCES users(id),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE volunteers (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  skills TEXT NOT NULL, availability TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE donations (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  category TEXT NOT NULL, description TEXT NOT NULL, quantity TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected','received')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE events (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL, description TEXT, event_date TEXT NOT NULL,
  centre_id INTEGER REFERENCES anganwadi_centres(id),
  type TEXT NOT NULL DEFAULT 'meeting' CHECK(type IN ('meeting','event','community')),
  created_by INTEGER REFERENCES users(id)
);

CREATE TABLE event_registrations (
  id INTEGER PRIMARY KEY,
  event_id INTEGER NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(event_id, user_id)
);

CREATE TABLE proposals (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  organisation TEXT, title TEXT NOT NULL, details TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE contact_messages (
  id INTEGER PRIMARY KEY, name TEXT, email TEXT, message TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE settings (key TEXT PRIMARY KEY, value TEXT);

CREATE TABLE audit_logs (
  id INTEGER PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  action TEXT NOT NULL, detail TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
