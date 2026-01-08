-- User table
CREATE TABLE user (
	id TEXT NOT NULL PRIMARY KEY,
	name TEXT NOT NULL,
	email TEXT NOT NULL UNIQUE,
	emailVerified BOOLEAN NOT NULL,
	image TEXT,
	createdAt INTEGER NOT NULL,
	updatedAt INTEGER NOT NULL
);

-- Session table (NOTE: token column is required by better-auth!)
CREATE TABLE session (
	id TEXT NOT NULL PRIMARY KEY,
	token TEXT NOT NULL UNIQUE,
	expiresAt INTEGER NOT NULL,
	ipAddress TEXT,
	userAgent TEXT,
	userId TEXT NOT NULL,
	createdAt INTEGER NOT NULL,
	updatedAt INTEGER NOT NULL,
	FOREIGN KEY (userId) REFERENCES user(id)
);

-- Account table (for OAuth)
CREATE TABLE account (
	id TEXT NOT NULL PRIMARY KEY,
	accountId TEXT NOT NULL,
	providerId TEXT NOT NULL,
	userId TEXT NOT NULL,
	accessToken TEXT,
	refreshToken TEXT,
	idToken TEXT,
	expiresAt INTEGER,
	password TEXT,
	createdAt INTEGER NOT NULL,
	updatedAt INTEGER NOT NULL,
	FOREIGN KEY (userId) REFERENCES user(id)
);

-- Verification table (for email verification, if needed later)
CREATE TABLE verification (
	id TEXT NOT NULL PRIMARY KEY,
	identifier TEXT NOT NULL,
	value TEXT NOT NULL,
	expiresAt INTEGER NOT NULL,
	createdAt INTEGER NOT NULL,
    updatedAt INTEGER NOT NULL
);
