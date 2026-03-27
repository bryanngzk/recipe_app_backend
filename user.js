import * as chai from 'chai'
import request from 'supertest'
import app from './app.js';

describe('POST /login without any details', () => {
    it('should return 401 error', async () => {
        //use supertest to request a response from the api link
        const res = await request(app).post('/api/login');
        chai.expect(res.status).to.equal(401);
    });
 });

describe('POST /login without a password', () => {
    it('should return 401 unauthorized', async() => {
        const login = {'email':'testemail@example.com'};
        const res = await (await request(app).post('/api/login').send(login))
        chai.expect(res.status).to.equal(401);
    });
});

