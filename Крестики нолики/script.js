const startBtn = document.getElementById('start_btn')
const range = document.getElementById('range')

let active = null // Для индикатора
let turn = Math.random() < 0.5 ? 'X' : 'O';
let start_message = false

startBtn.addEventListener('click', startGame);

range.addEventListener('input', function() {
  document.getElementById('range_show').textContent = range.value;
  if (!start_message){
    message("'Начать' - для старта")
    start_message = true
  }
});


message("Перетяните ползунок для настройки размера поля")
message("Кликните по элементам чтобы узнать информацию")

function startGame(){
  let turn = Math.random() < 0.5 ? 'X' : 'O';
  start_message = true
  messages = document.querySelectorAll('.message')
  if (messages){
    for (let i = 0; i < messages.length; i++){
      messages[i].style.marginLeft = '-600px'
    }
  }

  // turn = 'X'
  const existingBox = document.getElementById('box');
  if (existingBox){
    existingBox.remove();
  }

  let size = document.getElementById('range_show').textContent;
  let table = document.createElement('table');
  table.id = 'box';
  document.body.append(table);
  
  for (let r = 0; r < size; r++){
    let tr = document.createElement('tr')
    tr.id = `r-${r}`
    for (let c = 0; c < size; c++){
      let td = document.createElement('td')
      td.id = `c-${c}`
      td.classList.add('cells')
      td.addEventListener('click', cellClick)
      td.addEventListener('click', changeLight)
      tr.append(td)
    }
    table.append(tr)
  }
  changeLight()
}

function cellClick(){
  if (this.textContent === ''){
    if (turn === 'X'){
      this.textContent = turn
      turn = 'O';
    }
    else{
      this.textContent = turn
      turn = 'X';
    }

    checkWin(this.parentElement, this.id)
    checkDraw()
  }
}

function checkWin(row, cell){
  const children = row.children
  // Определение счетчиков
  let k_o_h = 0
  let k_x_h = 0
  let k_x_v = 0
  let k_o_v = 0
  let k_x_d1 = 0
  let k_o_d1 = 0
  let k_x_d2 = 0
  let k_o_d2 = 0

  // ГОРИЗОНТАЛЬНАЯ ПРОВЕРКА
  for (let i = 0; i < children.length; i++){
    if (children[i].textContent === 'X'){
      k_x_h++
    }
    if (children[i].textContent === 'O'){
      k_o_h++
    }
  }

  
  if (k_x_h === children.length){
    message("Крестики выиграли!")
    clearCells()
  }
  if (k_o_h === children.length){
    message("Нолики выиграли!")
    clearCells()
  }


  // ВЕРТИКАЛЬНАЯ ПРОВЕРКА
  const rowsCount = document.getElementById("box").children // Коллекция tr
  for (let i = 0; i < rowsCount.length; i++){
    const currentRow = document.getElementById(`r-${i}`)
    const text = currentRow.querySelector(`#${cell}`).textContent
    if (text === 'X'){
      k_x_v++
    }
    if (text === 'O'){
      k_o_v++
    }
  }

  if (k_x_v === rowsCount.length){
    message("Крестики выиграли!")
    clearCells()
  }
  if (k_o_v === rowsCount.length){
    message("Нолики выиграли!")
    clearCells()
  }

  // ДИАГОНАЛЬНАЯ ПРОВЕРКА /
  for (let i = 0; i < rowsCount.length; i++){
    const currentRow = document.getElementById(`r-${i}`)
    const currentCell = currentRow.querySelector(`#c-${i}`)
    if (currentCell.textContent === 'X'){
      k_x_d1++
    }
    if (currentCell.textContent === 'O'){
      k_o_d1++
    }
  }

  if (k_x_d1 === rowsCount.length){
    message("Крестики выиграли!")
    clearCells()
  }
  if (k_o_d1 === rowsCount.length){
    message("Нолики выиграли!")
    clearCells()
  }
  
  // ОБРАТНАЯ ДИАГОНАЛЬ \
  for (let i = 0; i < rowsCount.length; i++){
    const currentRow = document.getElementById(`r-${i}`)
    const currentCell = currentRow.querySelector(`#c-${rowsCount.length - (i+1)}`)
    if (currentCell.textContent === 'X'){
      k_x_d2++
    }
    if (currentCell.textContent === 'O'){
      k_o_d2++
    }
  }

  if (k_x_d2 === rowsCount.length){
    message("Крестики выиграли!")
    clearCells()
  }
  if (k_o_d2 === rowsCount.length){
    message("Нолики выиграли!")
    clearCells()
  }
}

function checkDraw(){
  const cells = document.querySelectorAll('.cells')
  let k = 0
  for (let i = 0; i < cells.length; i++){
    if (cells[i].textContent !== ''){
      k++
    }
  }
  if (cells.length === k){
    message("Ничья!")
    clearCells()
  }
}

function changeLight(){
  if (turn === 'X'){
    document.getElementById('x-indicator').style.backgroundColor = '#FFFFFF'
    document.getElementById('o-indicator').style.backgroundColor = 'rgb(194, 194, 194)'
  }

  if (turn === 'O'){
    document.getElementById('o-indicator').style.backgroundColor = '#FFFFFF'
    document.getElementById('x-indicator').style.backgroundColor = 'rgb(194, 194, 194)'
  }
}

function clearCells(){
  const cells = document.querySelectorAll('.cells')
  cells.forEach(cell => cell.textContent = '')

  changeLight()
}

function message(text){
  const header = document.querySelector('header');
  let div = document.createElement('div');
  messageCollection = document.querySelectorAll('.message')
  div.classList.add('message')
  div.textContent = text

  if (messageCollection.length !== 0){
    messageCollection[messageCollection.length - 1].after(div)
  }
  else{
    header.after(div)
  }

  setTimeout(() => {
    div.style.marginTop = '0px'
    div.style.marginLeft = '0px'
  }, 100)

  setTimeout(() => {
    div.style.marginLeft = '-600px'
    div.style.marginTop = `-${div.offsetHeight}px`;
  }, 3000)

  setTimeout(() => {
    div.remove()
  }, 4000)
} 