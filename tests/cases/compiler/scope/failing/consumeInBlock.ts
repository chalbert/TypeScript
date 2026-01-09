// Test consume statements inside blocks

const value = 10;
provide { value };

{
    // This should error - consume inside block
    consume { value };
}

export {};