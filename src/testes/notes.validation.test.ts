import { describe, it, expect, beforeEach } from "vitest"
import request from "supertest"
import resetNotes, { app } from "../app.ts"

describe("Notes API — atualização e exclusão", () => {
  beforeEach(resetNotes)

  it("atualiza uma anotação existente", async () => {
    const dados = { title: "Novo título", description: "Nova descrição" }
    const resposta = await request(app).put("/notes/2").send(dados)
    expect(resposta.status).toBe(200)
    expect(resposta.body).toEqual({ id: 2, ...dados })
    const consulta = await request(app).get("/notes/2")
    expect(consulta.body).toEqual({ id: 2, ...dados })
  })

  it("retorna 404 ao atualizar uma anotação inexistente", async () => {
    const resposta = await request(app).put("/notes/999").send({
      title: "Título", description: "Descrição"
    })
    expect(resposta.status).toBe(404)
  })

  it.each([
    { title: 42, description: "Texto" },
    { title: "Título", description: "   " },
    { title: "", description: "Texto" }
  ])("rejeita atualização inválida %#", async (dados) => {
    const resposta = await request(app).put("/notes/2").send(dados)
    expect(resposta.status).toBe(400)
    const consulta = await request(app).get("/notes/2")
    expect(consulta.body.title).toBe("O Hobbit")
  })

  it("exclui uma anotação existente", async () => {
    const resposta = await request(app).delete("/notes/2")
    expect(resposta.status).toBe(200)
    const consulta = await request(app).get("/notes/2")
    expect(consulta.status).toBe(404)
  })

  it("retorna 404 ao excluir uma anotação inexistente", async () => {
    const resposta = await request(app).delete("/notes/999")
    expect(resposta.status).toBe(404)
  })

  it.each([
    { title: 42, description: "Texto" },
    { title: "Título", description: "  " },
    { title: "", description: "Texto" }
  ])("rejeita criação inválida %#", async (dados) => {
    const resposta = await request(app).post("/notes").send(dados)
    expect(resposta.status).toBe(400)
    const consulta = await request(app).get("/notes")
    expect(consulta.body).toHaveLength(3)
  })
})
