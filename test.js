let title = document.getElementById('title')
let price = document.getElementById('price')
let Taxes = document.getElementById('Taxes')
let ads = document.getElementById('ads')
let discount = document.getElementById('discount')
let totall = document.getElementById('total')
let count = document.getElementById('count')
let category = document.getElementById('category')
let submit = document.getElementById('submit')
let searsh = document.getElementById('searsh')
let mood = 'create'
let tmp;

function total() {
    if (price.value != '') {
        let result = (+price.value + +Taxes.value + +ads.value) - +discount.value;
        totall.innerHTML = result
    }
    else {
        totall.innerHTML = ''
    }
    if (price.value > 0) {
        totall.style.background = 'green'
    }
    else {
        totall.style.background = 'red'
    }
}
//create

let data;
if (localStorage.product != null) {
    data = JSON.parse(localStorage.product)
}
else {
    data = []
}
submit.onclick = function create() {
    let newpro = {
        title: title.value || "empty",
        price: price.value || 0,
        Taxes: Taxes.value || 0,
        ads: ads.value || 0,
        discount: discount.value || 0,
        total: totall.value || 0,
        count: count.value || 0,
        category: category.value || 0,
    }


    if(mood === 'create'){
          if(newpro.count > 1){
        for(let i =0;i<newpro.count;i++){
            data.push(newpro)
        }
    }
        else{
            data.push(newpro)
        }  
    }
    else{
        data[tmp] = newpro
        submit.innerHTML = 'create'
        count.style.display = 'block'
    }




    mood = 'create'

    // save data

    localStorage.setItem('product', JSON.stringify(data))
    console.log(data)
    clear()
    totall.innerHTML = ''
    totall.style.background = 'red'
    reed()
    deleteAllBtn()
    updateCount()
}

//clear inputs
function clear() {
    title.value = ''
    price.value = ''
    Taxes.value = ''
    ads.value = ''
    discount.value = ''
    count.value = ''
    category.value = ''
}

//read

function reed() {
    let tbody = document.getElementById('body');

    if (data.length === 0) {
        tbody.innerHTML = '';
        return;
    }

    let read = '';
    for (let i = 0; i < data.length; i++) {
        read += `
        <tr>
            <td>${i + 1}</td>
            <td>${data[i].title}</td>
            <td>${data[i].price}</td>
            <td>${data[i].Taxes}</td>
            <td>${data[i].ads}</td>
            <td>${data[i].discount}</td>
            <td>${data[i].total}</td>
            <td>${data[i].count}</td>
            <td>${data[i].category}</td>
            <td><button onclick="updateData(${i})" id="update">update</button></td>
            <td><button onclick="deletee(${i})" id="delete">delete</button></td>
        </tr>`;
    }

    tbody.innerHTML = read;
}


reed()

// delete data

function deletee(i) {

    data.splice(i, 1);
    localStorage.product = JSON.stringify(data);

    reed()
    deleteAllBtn()
    updateCount()
}

// delete all

function deleteAllBtn() {
    if (data.length >= 2) {
        document.getElementById('deleteAll').style.opacity = '1'
        document.getElementById('deleteAll').style.cursor = 'pointer'
    }
    else {
        document.getElementById('deleteAll').style.opacity = '0'
    }
}
deleteAllBtn()

function clearall() {
    updateCount();    reed();    deleteAllBtn();    data.splice(0);    localStorage.removeItem('product')




}
function updateCount(){
    let all = document.getElementById('all')
    all.innerHTML = `Delete All (${data.length})`
}
//--------scroll -------//
let night = document.getElementById('night'); let scrol = document.getElementById('scroll');

scrol.onclick = function () {
    window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth'
    })
}

//--------night mod -------//
function nightMod(){
    document.body.style.background = '#e1e1e1';document.getElementById('h1').style.color = 'black';document.getElementById('p').style.color = 'black';title.style.background = '#94949463';title.style.color = 'black';Taxes.style.background = '#94949463';Taxes.style.color = 'black';ads.style.background = '#94949463';ads.style.color = 'black';discount.style.background = '#94949463';discount.style.color = 'black';count.style.background = '#94949463';count.style.color = 'black';category.style.background = '#94949463';price.style.color = 'black';searsh.style.background = '#94949463';document.getElementsByTagName('table')[0].style.color = 'black';searsh.style.color = 'black';document.getElementById('morning').style.display = 'block';night.style.display = 'none';price.style.background = '#94949463';category.style.color = 'black';   
}
function off(){
    title.style.color = 'white';price.style.color = 'white';ads.style.color = 'white';discount.style.color = 'white';Taxes.style.color = 'white';searsh.style.color = 'white';category.style.color = 'white';count.style.color = 'white';document.getElementById('h1').style.color = 'white';document.body.style.background = '#232323';    document.getElementsByTagName('table')[0].style.color = 'white';document.getElementById('p').style.color = 'white';    discount.style.background = '#131313';searsh.style.background = '#131313'; ads.style.background = '#131313';category.style.background = '#131313';count.style.background = '#131313';    title.style.background = '#131313';Taxes.style.background = '#131313';    searsh.style.background = '#13131	';price.style.background = '#131313';document.getElementById('morning').style.display = 'none';night.style.display = 'block';    
}
//--------reload -------//
window.onload = () => {
    reed();updateCount();deleteAllBtn();
};
//--------update -------//

function updateData(i){
    total();
    submit.innerHTML = 'update';mood = 'update';count.style.display = 'none';tmp = i;category.value = data[i].category;discount.value = data[i].discount;    Taxes.value = data[i].Taxes;ads.value = data[i].ads;price.value = data[i].price;title.value = data[i].title;
    scroll({
        top:0,behavior :"smooth"
    })
}

//--------searshe -------// 
let searshMod = 'title';
function searshData(id){
    searsh.focus()
    searsh.value = ''
    if(id === 'Title'){
        searshMod = 'title'
        searsh.placeholder = 'Search By Title';
        
    }
    else{
        searshMod = 'category'
        searsh.placeholder = 'Search By Category';
    }
    console.log(searshMod)
}

function searshdata(value){
    if(searshMod == 'title'){
        let tablee= '';
        let tbody = document.getElementById('body');
        for(let i=0;i<data.length;i++){
            if(data[i].title.includes(value)){
                tablee +=`
                <tr>
                <td>${i + 1}</td>
                <td>${data[i].title}</td>
                <td>${data[i].price}</td>
                <td>${data[i].Taxes}</td>
                <td>${data[i].ads}</td>
                <td>${data[i].discount}</td>
                <td>${data[i].total}</td>
                <td>${data[i].count}</td>
                <td>${data[i].category}</td>
                <td><button onclick="updateData(${i})" id="update">update</button></td>
                <td><button onclick="deletee(${i})" id="delete">delete</button></td>
                </tr>`
            }
    else{
        for(let i=0;i<data.length;i++){
            if(data[i].category.includes(value)){
                tablee +=`
                <tr>
                <td>${i + 1}</td>
                <td>${data[i].title}</td>
                <td>${data[i].price}</td>
                <td>${data[i].Taxes}</td>
                <td>${data[i].ads}</td>
                <td>${data[i].discount}</td>
                <td>${data[i].total}</td>
                <td>${data[i].count}</td>
                <td>${data[i].category}</td>
                <td><button onclick="updateData(${i})" id="update">update</button></td>
                <td><button onclick="deletee(${i})" id="delete">delete</button></td>
                </tr>` 
                    }
                }
            }
            tbody.innerHTML = tablee
        }

    }
}
