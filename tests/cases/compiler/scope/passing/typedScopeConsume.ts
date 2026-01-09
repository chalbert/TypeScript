interface UserData {
    id: number;
    name: string;
    role: string;
}

interface Config {
    environment: string;
    debug: boolean;
}


// scope typedSource {
//     const userData: UserData = { id: 1, name: "John", role: "admin" };
//     const config: Config = { environment: "production", debug: false };
//     const version = "1.0.0";
    
//     provide { userData, config, version };
// }


const foo = 'test';

// export { foo };

provide { foo };

// const userData: UserData = { id: 1, name: "John", role: "admin" };
// const config: Config = { environment: "production", debug: false };
// const version = "1.0.0";

// provide { userData, config, version };

// scope typedConsumer {
//     // This should have correct type inference
//     consume { userData, config } from typedSource;
    
//     // Test that the consumed variables have correct types
//     const userName = userData.name;       // should be string
//     const userId = userData.id;           // should be number
//     const env = config.environment;       // should be string
//     const isDebug = config.debug;         // should be boolean
    
//     // Test method calls work with proper typing
//     const upperName = userData.name.toUpperCase();  // should work - string method
//     const configKeys = Object.keys(config);         // should work - object method
    
//     provide { userName, userId, env, isDebug, upperName, configKeys };
// }
