let todoList= [
  {item: 'buymilk',
    dueDate: '12/11/2025'
  },
 
];



  display();

function AddToDO(){
  let inputElement = document.querySelector('#todo-input');
  let dateElement = document.querySelector('#todo-date');
  let todoItem = inputElement.value;
  let todoDate = dateElement.value;
  // console.log(todoItem);
  todoList.push({item: todoItem, dueDate:todoDate});
  inputElement.value = '';
  dateElement.value = '';
  display();
  
}

function display(){

  let displayElement = document.querySelector('.todo-display');
  let newHtml = '';
  for(let i = 0; i<todoList.length; i++){
  let{item, dueDate}= todoList[i];
  newHtml+= 
 ` <span>${item}</span>
  <span>${dueDate}</span>
   <button class='btn-delete' onclick="todoList.splice(${i}, 1);
      display();">Delete</button>`
   }
    displayElement.innerHTML = newHtml;
}

