// Test re-export patterns: provide * from 'module' and provide { name } from 'module'
scope platform {
    provide * from 'auth';
    provide { DatabaseService } from 'db';  
    provide { Logger as AppLogger } from 'logging';
}

export {};