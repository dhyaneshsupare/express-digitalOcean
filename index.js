import 'dotenv/config'
import express, { response } from 'express'
import logger from './logger.js'
import morgan from 'morgan'
const app = express()
//Sometimes at deployment manual port declaration may become an issue. So also use environment variable.
const port = process.env.PORT || 3000
app.use(express.json())  //Any data which comes in json format we are excepting that.

const morganFormat = ':method :url :status :response-time ms'

//Always use the .use() method after we create an express app.
app.use(morgan(morganFormat, {
    stream: {
        write: (message) => {
            const logObject = {
                method: message.split(' ')[0],
                url: message.split(' ')[1],
                status: message.split(' ')[2],
                responseTime: message.split(' ')[3],
            }
            logger.info(JSON.stringify(logObject))
        }
    }
}))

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
  //To make our debugging more easier we can use custom info or warn or error messeages with our logger.
  //Like for ex :- logger.info("A post request is made to add new tea.") or logger.warn("A post request is made to add new tea.")
  //this will help in debugging as it will get highlitted with different colors which will make easy to spot differences.
  const { name, price } = req.body;
  const newTea = { id: nextId++, name, price };
  teaData.push(newTea);
  res.status(200).send(newTea);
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


//There is nothing wrong with this code but if we want to deploy it, it will throw an error because of the port variable we declared.
//while deploying all work is done from port 80 and then it is distributed to other subports. So here we use environment variables. It helps in protecting our secret and confidential information like id, passwords or API KEYS.
//For this we are using Dotenv package of Node.
app.listen(port, () => {
    console.log(`Server is running at port: ${port}...`)
})