// Test global variable behavior with scope syntax (should be module-local)

scope test {
    let value = 42;
}

var globalVar = "I am a variable";
declare var window: any;
console.log(window.globalVar); // Should be undefined in module mode

export {};