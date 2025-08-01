import express from 'express'
const app = express()
const port = 3000
app.use(express.json())  //Any data which comes in json format we are excepting that.

/*app.get("/", (req, res) => {
    res.send("Hello MF.")
})

app.get("/ice-tea", (req, res) => {
  res.send("You Still Here!!!");
})

app.get("/leetcode", (req, res) => {
  res.send("dhyanesh-supare");
}) */

let teaData = []
let nextId = 1

//We are adding, updating and delleting the dat afrom our array to get about CRUD operations.
app.post('/teas', (req, res) => {
    const {name, price} = req.body
    const newTea = {id: nextId++, name, price}
    teaData.push(newTea)
    res.status(200).send(newTea)
})

//To print the array of tea.
app.get('/teas', (req, res) => {
    res.status(201).send(teaData)
})

//To get the id of every tea.
app.get('/teas/:id', (req, res) => {
    const tea = teaData.find(t => t.id === parseInt(req.params.id))
    if(!tea){
        return res.status(404).send('Tea not Found')
    }
    res.status(200).send(tea)
})

//to update the tea arraay.
app.put('/teas/:id', (req, res) => {
    const tea = teaData.find((t) => t.id === parseInt(req.params.id))
    if (!tea) {
      return res.status(404).send("Tea not Found");
    }
    const {name, price} = req.body
    tea.name = name
    tea.price = price
    res.status(200).send(tea)
})

//Delete tea.
app.delete('/teas/:id', (req, res) => {
    const index = teaData.findIndex(t => t.id === parseInt(req.params.id))
    if(index === -1){
        return res.status(404).send('Tea not Found.')
    }
    teaData.splice(index, 1)
    return res.status(204).send("Tea Deleated.");
})

app.listen(port, () => {
    console.log(`Server is running at port: ${port}...`)
})