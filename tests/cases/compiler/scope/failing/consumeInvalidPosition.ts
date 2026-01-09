// Test consume statements in invalid positions

const value = 42;
provide { value };

// This should error - consume after other statements
consume { value };

export {};