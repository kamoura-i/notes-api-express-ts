import { title } from "node:process";
import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import resetNotes, { app } from "../app.ts";
import type { Note } from "../app.ts";
import { response } from "express";

describe("Notes API", () => {
  beforeEach(resetNotes);
  it("Deve retornar todas as anotações cadastradas", async () => {
    const response = await request(app).get("/notes");
    expect(response.status).toBe(200);
    expect(response.body.length).toBe(3);

    const notes: Note[] = response.body;
    notes.forEach((note) => {
      expect(note).toEqual({
        id: expect.any(Number),
        title: expect.any(String),
        description: expect.any(String),
      });
    });
  });

  it("Deve retornar todas as info de um anotação específica", async () => {
    const response = await request(app).get("/notes/2");
    expect(response.status).toBe(200);

    const note = response.body;

    expect(note).toEqual({
      id: 2,
      title: "O Hobbit",
      description: "Aventuras de um Hobbit",
    });
  });

  it("Deve retornar uma mensagem de erro ao buscar uma anotação inexistente", async () => {
    const response = await request(app).get("/notes/9999");
    expect(response.status).toBe(404);

    const errorResponse = response.body;

    expect(errorResponse).toEqual({
      message: "Anotação não encontrada",
    });
  });

  it("deve criar uma anotação com sucesso", async () => {
    const noteTest = { title: "Teste", description: "Teste" };

    const req = await request(app).post("/notes").send(noteTest);
    expect(req.status).toBe(201);

    const { message, note } = req.body;

    expect(note.title).toBe("Teste");
    expect(note.description).toBe("Teste");
    expect(note.id).toBe(4);
    expect(message).toBe("Anotação criada!");

    const response = await request(app).get("/notes/4");

    let createNote = response.body;

    expect(createNote.title).toBe("Teste");
    expect(createNote.description).toBe("Teste");
    expect(createNote.id).toBe(4);
  });


  it.each([
    { title: "", description: "Defesa de socrates" },
    { title: "O Hobbit", description: "" },
    { title: 23, description: "Um pecador arrependido de seus pecados" },
    { title: "O Hobbit", description: 43 },
    { description: "Um pecador arrependido de seus pecados" },
    { title: "O Hobbit" },
    { title: "   ", description: "Defesa de socrates" },
    { title: "O Hobbit", description: "   " },
  ])("Deve rejeitar a criação de uma anotação com dados inválidos", async (note) => {

    const req = await request(app).post('/notes').send(note)
    expect(req.status).toBe(400)

    const response = await request(app).get('/notes/4')
    const {message} = response.body
    expect(response.status).toBe(404)
    expect(message).toBe("Anotação não encontrada")

    const arrayResponse = await request(app).get('/notes')
    expect(arrayResponse.body.length).toBe(3)

  });

  it('Deve atualizar uma anotação existente com sucesso', async () => {
    const notePut = {title: 'Teste', description: 'Teste'}

    const req = await request(app).put('/notes/1').send(notePut)
    expect(req.status).toBe(200)

    const response = await request(app).get('/notes/1')
    
    const {title, description, id} = response.body

    expect(title).toBe("Teste");
    expect(description).toBe("Teste");
    expect(id).toBe(1);

    })
});
