// @strict: true
// Test that consume method rejects invalid keys

interface UserData {
    id: number;
    name: string;
}

scope myScope {
    const userData: UserData = { id: 1, name: "John" };
    const version = "1.0.0";
    
    provide { userData, version };
}

// These should error - invalid keys
const invalid1 = myScope.consume('notProvided');
const invalid2 = myScope.consume('config');
const invalid3 = myScope.consume('data');

// This should error - wrong type assignment
const wrongType: number = myScope.consume('version');
