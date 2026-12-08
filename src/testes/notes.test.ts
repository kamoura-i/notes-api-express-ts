import { describe, it, expect } from "vitest"
import request from "supertest"
import { app } from "../app.ts"
import type {Note} from "../app.ts"
import { title } from "node:process"
import { exec } from "node:child_process"


describe('Notes API', () => { 
    it('Deve retornar todas as anotações cadastradas',  async () =>{
        const response = await request(app).get("/notes")
        expect(response.status).toBe(200)
        expect(response.body.length).toBe(3)
        
        const notes: Note[] = response.body
        notes.forEach(note => {
            expect(note).toEqual({
            id: expect.any(Number),
            title: expect.any(String),
            description: expect.any(String)
        })
    })
        });

        it('Deve retornar todas as info de um anotação específica', async () => {
            const response = await request(app).get("/notes/2")
            expect(response.status).toBe(200)

            const note = response.body
        
            expect(note).toEqual({
                id: 2,
                title: "O Hobbit",
                description: "Aventuras de um Hobbit"
            })
        })

        it('Deve retornar uma mensagem de erro ao buscar uma anotação inexistente', async () => {
            const response = await request(app).get("/notes/9999")
            expect(response.status).toBe(404)
            
            const errorResponse = response.body

            expect(errorResponse).toEqual({
                message: 'Anotação não encontrada'
            })
        })

 })