import { describe, it, expect, jest } from "@jest/globals";
import { prefix, userResponse } from "./setup";
import supertest from "supertest";
import { app } from "../server";
import { User } from "../src/database/models/user";

const request = supertest(app)
describe('create A user', ()=>{
    describe('Starting from 400',()=>{
        it('having an unexpected column', async ()=>{
            const res = await request.post(`${prefix}users`)
            .send({
                email:'yvanox0@gmail.com',
                name:'Yvan',
                password:'password',
                gender:'male',
                role: 'users'
            })
            expect(res.status).toBe(400)
        })
        it('create user successfully', async()=>{
            const res = await request.post(`${prefix}users`)
            .send({
                email:'bidam49051@balincs.com',
                name:'john Doe',
                password:'password',
                gender:'male',
            })
            expect(res.status).toBe(201)
        })
        it('user already exist', async()=>{
            const res = await request.post(`${prefix}users`)
            .send({
                email:'bidam49051@balincs.com',
                name:'john Doe',
                password:'password',
                gender:'male',
            })
            expect(res.status).toBe(400)
            // expect(res.body.message).toBe('User Already Exists')
        })
    })
})
 describe('Get All Users', ()=>{
    it('list of users', async()=>{
        const users=await request.get(`${prefix}users`)
        .set('Authorization',`Bearer ${userResponse.token}`)

            expect(users.status).toBe(200)
    })
    it('Getting all users failed', async()=>{
        jest.spyOn(User, 'findOne').mockRejectedValue(new Error())
        const users = await request.get(`${prefix}users`)
            .set('Authorization', `Bearer ${userResponse.token}`)
            expect(users.status).toBe(500)
    })

    it('getting 500 error', async()=>{
        jest.spyOn(User,'findOne').mockRejectedValue(new Error())
        const res=await request.post(`${prefix}login`).send({
            email:'admin@admin.com',
            password:'password'
        })
        expect(res.status).toBe(500)
    })

    it('getting 500 error', async()=>{
        jest.spyOn(User, 'create').mockRejectedValue(new Error())
        const res=await request.post(`${prefix}users`)
        .send({
            email:'bidam49051@balincs.com',
            name:'john Doe',
            password:'password',
            gender:'male',
        })
        expect(res.status).toBe(500)
    })
 })
