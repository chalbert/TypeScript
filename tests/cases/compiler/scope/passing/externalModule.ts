export const version = "1.0.0";

interface UserData {
    id: number;
    name: string;
    role: string;
}

interface Config {
    environment: string;
    debug: boolean;
}

export const userData: UserData = { id: 1, name: "John", role: "admin" };
export const config: Config = { environment: "production", debug: false };
