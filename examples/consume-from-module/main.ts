interface UserData {
    id: number;
    name: string;
    role: string;
}

scope mainScope {
    // Consume from external module - gets the provides from externalScope
    consume { version } from module './externalModule';
}

export {};
