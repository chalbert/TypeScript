// Test that mixing exports and provides should error
export const regularValue = "exported";

const scopedValue = "scoped";
provide { scopedValue }; // Should error - cannot mix exports and provides

export {};