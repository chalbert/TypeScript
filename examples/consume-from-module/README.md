# Consume From Module - Test Project

This project tests the `consume from module` feature with real physical files.

## Files

- `externalModule.ts` - Contains a scope that provides values
- `main.ts` - Consumes those values using `consume { ... } from module './externalModule'`

## How to Test

1. **Build the TypeScript compiler:**
   ```bash
   npx hereby local
   ```

2. **Compile this project:**
   ```bash
   node ../../built/local/tsc.js -p .
   ```

3. **Test in VS Code:**
   - Use "TypeScript: Select TypeScript Version" command
   - Choose "Use Workspace Version" (uses `built/local`)
   - Open `main.ts` and test:
     - Syntax highlighting on `consume from module`
     - IntelliSense on consumed variables (`version`, `userData`)
     - Cmd+click on `version` or `userData` to navigate to provides
     - Hover over variables to see types
