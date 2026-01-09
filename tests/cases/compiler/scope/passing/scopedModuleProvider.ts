// Test scoped module that provides values

const config = { apiUrl: "https://api.com", timeout: 5000 };
const settings = { theme: "dark", language: "en" };

provide { config, settings };

export {};