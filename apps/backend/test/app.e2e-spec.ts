import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { Test } from '@nestjs/testing';
import { AppModule } from '../src/app.module';

describe('Users & Posts (e2e)', () => {
  let app: INestApplication;
  let jwtToken: string;
  let createdPostId: string;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('Register user', async () => {
    const res = await request(app.getHttpServer())
      .post('/users')
      .send({ email: 'test@e2e.com', password: '123456' })
      .expect(201);

    expect(res.body).toHaveProperty('id');
    expect(res.body.email).toBe('test@e2e.com');
  });

  it('Login user', async () => {
    const res = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'test@e2e.com', password: '123456' })
      .expect(201);

    expect(res.body).toHaveProperty('access_token');
    jwtToken = res.body.access_token;
  });

  it('Access protected route without token should fail', async () => {
    await request(app.getHttpServer())
      .post('/posts')
      .send({ title: 'Unauthorized', content: 'No token' })
      .expect(401);
  });

  it('Create post with valid token', async () => {
    const res = await request(app.getHttpServer())
      .post('/posts')
      .set('Authorization', `Bearer ${jwtToken}`)
      .send({ title: 'My First Post', content: 'Hello World' })
      .expect(201);

    expect(res.body).toHaveProperty('id');
    expect(res.body.title).toBe('My First Post');
    createdPostId = res.body.id;
  });

  it('List posts', async () => {
    const res = await request(app.getHttpServer())
      .get('/posts')
      .expect(200);

    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.some((p: any) => p.id === createdPostId)).toBe(true);
  });

  it('Delete post with valid token', async () => {
    await request(app.getHttpServer())
      .delete(`/posts/${createdPostId}`)
      .set('Authorization', `Bearer ${jwtToken}`)
      .expect(200);
  });

  it('Check deleted post not found', async () => {
    await request(app.getHttpServer())
      .get(`/posts/${createdPostId}`)
      .expect(404);
  });
});
