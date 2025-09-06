const inputBox = document.getElementById('input-box');
const add = document.getElementById('add');
const container = document.getElementById('list-container');

function addTask(){
  if (inputBox.value === ''){
    alert('Please enter a task');
  }else {
    const LI = document.createElement('li');
    LI.innerHTML = inputBox.value;
    container.appendChild(LI);
    const SPAN = document.createElement('span');
    SPAN.innerHTML = "/u00d7";
    LI.appendChild(SPAN);
  }
  inputBox.value = '';
  saveData();
}
container.addEventListener('click', (e)=>{
  if (e.target.tagName === "LI"){
    e.target.classList.toggle('clicked');
    saveData();
  }else  if(e.target.tagName === "SPAN"){
    e.target.parentElement.remove();
    saveData();``
  }

},false);

function saveData(){
  localStorage.setItem('data',container.innerHTML)
}
function showList(){
  container.innerHTML = localStorage.getItem('data');
}
showList();