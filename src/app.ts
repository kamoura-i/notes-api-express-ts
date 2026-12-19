import express from "express"

export const app = express()

export interface Note{
    id: number,
    title: string,
    description: string
}


let proximoId = 4;

let notes: Note[] = [
    {id: 1, title: 'Apologia de Socrates', description: 'Defesa de socrates' },
    {id: 2, title: 'O Hobbit', description: 'Aventuras de um Hobbit' },
    {id: 3, title: 'Confissões', description: 'Um pecador arrependido de seus pecados' }
]

const noteOriginal = notes.map((notes) => ({...notes}))

export default function resetNotes(){
    notes = noteOriginal.map((notes) => ({...notes}))
    proximoId = 4
}

app.use(express.json())

app.get('/notes', (req,res) =>{
    res.json(notes)
})

app.get('/notes/:id', (req,res) =>{
    const id = Number(req.params.id)

    const note = notes.find((note) => note.id === id)
    if(!note){
        return res.status(404).json({
            message: "Anotação não encontrada"
        })
    }
    res.json(note)
})


app.post('/notes', (req,res) =>{
    const {title, description} = req.body

    let note = {id: proximoId, title: title, description: description }

    if(typeof title !== "string" || typeof description !== "string"){
        return res.status(400).json({
            message: "Title e Description tem que ser texto"
        })
    }

    if(!title.trim() || !description.trim()){
        return res.status(400).json({
            message: "Não é possível criar um anotação com title ou description vazias",
            note
        })
    }
    notes.push(note)
    res.status(201).json({
        message: "Anotação criada!",
        note
    })
    proximoId++
})

app.put('/notes/:id', (req, res) =>{
    const id = Number(req.params.id)

    const note = notes.find((note) => note.id === id)

    const {title, description} = req.body

    if(!note){
        return res.status(404).json({
            message: "Anotação não encontrada"
        })
    }

    if(typeof title !== "string" || typeof description !== "string"){
        return res.status(400).json({
            message: "Title e Description tem que ser texto"
        })
    }

    if(!title.trim() || !description.trim()){
        return res.status(400).json({
            message: "Não é possível atualizar uma anotação sem title e description"
        })
    }


    note.description = description
    note.title = title

    res.status(200).json(note)

})

app.delete('/notes/:id', (req, res) =>{
    const id = Number(req.params.id)
    
    const note = notes.find((note) => note.id === id)

    const indiceNote = notes.findIndex((note) => note.id === id)

    if(!note){
        return res.status(404).json({
            message: "Anotação não encontrada"
        })
    }

    notes.splice(indiceNote, 1)

    res.status(200).json({
        message: "Anotação excluída com sucesso!"
    })
})

