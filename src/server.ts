import express from "express"

const app = express()

interface Note{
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

app.use(express.json())

app.get('/notes', (req,res) =>{
    res.json(notes)
})

app.listen(3000, ()=>{
    console.log('Servidor Rodando')
})


app.get('/notes/:id', (req,res) =>{
    const id = Number(req.params.id)

    const note = notes.find((note) => note.id === id)
    if(!note){
        return res.status(404).json({
            message: "Produto não encontrado"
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
            message: "Não é possível criar um anotação sem title ou description"
        })
    }
    
    notes.push(note)
    res.status(202).json({
        message: "Anotação criada!"
    })
    proximoId++
})