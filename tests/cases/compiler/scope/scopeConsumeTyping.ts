// @strict: true
// Test that consume method has proper type checking

interface UserData {
    id: number;
    name: string;
    role: string;
}

interface Config {
    environment: string;
    debug: boolean;
}

scope typedSource {
    const userData: UserData = { id: 1, name: "John", role: "admin" };
    const config: Config = { environment: "production", debug: false };
    const version = "1.0.0";
    
    provide { userData, config, version };
}

// Valid consume calls with correct types
const userData = typedSource.consume('userData');
const config = typedSource.consume('config');
const version = typedSource.consume('version');

// Verify types are inferred correctly
const userName: string = userData.name;       // OK
const userId: number = userData.id;           // OK
const env: string = config.environment;       // OK
const isDebug: boolean = config.debug;        // OK
const ver: string = version;                  // OK

// Test method calls work with proper typing
const upperName = userData.name.toUpperCase(); // OK - string method
const configKeys = Object.keys(config);        // OK - object method
