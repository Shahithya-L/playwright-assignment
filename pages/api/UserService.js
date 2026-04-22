import { expect } from "@playwright/test";

export class UserService {
    constructor(request) {
        this.request = request;
        this.baseUrl = 'https://reqres.in/api/users';
        this.headers = {
            'x-api-key': 'reqres_fec1305a1bad4d87859c208afeeeaca2',
            'Content-Type': 'application/json'
        };
        this.userId = 0;
    }

    async createUser() {
        const response = await this.request.post(this.baseUrl, {
            headers: this.headers,
            data: {
                name: 'Automation User',
                job: 'QA',
            }
        });
        expect(response.status()).toBe(201);

        const responseBody = await response.json();
        expect(responseBody).toHaveProperty('id');
        expect(responseBody.name).toBe('Automation User');
        expect(responseBody.job).toBe('QA');

        this.userId = responseBody.id;
        console.log('Created User ID:', this.userId);
    }

    async getUser() {
        const response = await this.request.get(`${this.baseUrl}/2`, {
            headers: this.headers
        });
        expect(response.status()).toBe(200);

        const responseBody = await response.json();
        expect(responseBody.data).toBeDefined();
        expect(responseBody.data.id).toBe(2);
        console.log('Fetched User:', responseBody.data);
    }

    async updateUser() {
        const updatedName = 'Test User';
        const response = await this.request.put(`${this.baseUrl}/${this.userId}`, {
            headers: this.headers,
            data: {
                name: updatedName,
                job: 'QA',
            }
        });
        expect(response.status()).toBe(200);

        const responseBody = await response.json();
        expect(responseBody.name).toBe(updatedName);
        expect(responseBody).toHaveProperty('updatedAt');
        console.log('Updated User:', responseBody);
    }

    async performUserFlow() {
        await this.createUser();
        await this.getUser();
        await this.updateUser();
    }
}