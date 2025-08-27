import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

// cada estilo vai importando
import { Container, ToDoList, Input, Button, ListItem, Trash, Check } from './styles.js'

// SINTAXE JSX (misturando js com html)
function App() {
// aqui vai o codigo javascript
const [list, setList] = useState([]); // estrutura do estado do react
const [inputTask, setinputTask] = useState("");

function inputMudou(event) {
  setinputTask(event.target.value)
}

// spread operator = ... 
// vai pegar todos os itens e colocar no array
function cliqueiNoBotao() {
  if(inputTask){
    setList([...list, { id: uuidv4(), task: inputTask, finished: false}])
  }
   // quando a chave e o valor tem o mesmo nome, nao precisa colocar duplicado, Ex: task: task
}

function finalizarTarefa(id) {
  
  const newList = list.map( item => (
    item.id === id ? { ...item, finished: !item.finished } : item
  ))

  setList(newList)

}

function deletarItem(id) {
  const newList = list.filter( item => item.id !== id)

  setList(newList)
}

// retorna o código HTML. Pra js Tem que colocar {}
  return (
      <Container>
        <ToDoList>
        <Input onChange={inputMudou} placeholder="O que tenho que fazer..." />
        <Button onClick={cliqueiNoBotao}>Adicionar</Button>

        <ul> 
          {
            list.length > 0 ? (
             list.map( item => ( // quando usa o () ao inves do {} nao precisa colocar o return
            // key é obrigatoria e tem que ser diferente para cada item
              <ListItem $isFinished={item.finished} key={item.id}>
              <Check onClick={() => finalizarTarefa(item.id)} />
              <li>{item.task}</li> 
              <Trash onClick={() => deletarItem(item.id)}/>
              </ListItem>
            ))
          ) : (
            <h3>Não há itens na lista</h3>
          )
        }
        </ul>
        </ToDoList>
      </Container>
  )
}

export default App