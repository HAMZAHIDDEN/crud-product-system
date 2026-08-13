// declare varaibel
let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let createBtn = document.getElementById('submit');
// let searchBtn = document.getElementById('search-by-title');



let mood = 'create';
let tmp;


// get total
function getTotal() {
    if(price.value != ''){
        let result =( +price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.background = '#040';
    }else{
        total.innerHTML = 0;
        total.style.background = '#a00d02';
    }
}


// create product

let dataPro;

if(localStorage.product != null){
    dataPro = JSON.parse(localStorage.product);
}else{
    dataPro = [];
}

createBtn.onclick = function(){
    let newPro ={
        title: title.value.toLowerCase(),
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: count.value,
        category: category.value.toLowerCase(),
    }

    if(mood === 'create'){
       // count
        if(newPro.count > 1){
            for(let i =0 ; i < newPro.count;i++){
                dataPro.push(newPro);
            }
        }else{
            dataPro.push(newPro);
        } 
    }else{
        dataPro[tmp] = newPro;
        mood = 'create';
        createBtn.innerHTML = 'Create';
        count.style.display = 'block';
    }

    // save local storage
    localStorage.setItem('product', JSON.stringify(dataPro));
    // clear inputs
    clearInputs();
    // read data
    readData();
}

// clear inputs

function clearInputs() {
    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    total.innerHTML = 0;
    count.value = '';
    category.value = '';
}

// read

function readData() {
    let table = '';
    for(let i =0; i < dataPro.length; i++){
        table += `
            <tr>
                <td>${i}</td>
                <td>${dataPro[i].title}</td>
                <td>${dataPro[i].price}</td>
                <td>${dataPro[i].taxes}</td>
                <td>${dataPro[i].ads}</td>
                <td>${dataPro[i].discount}</td>
                <td>${dataPro[i].total}</td>
                <td>${dataPro[i].category}</td>
                <td><button class="btn-update" onclick="updateData(${i})">Update</button></td>
                <td><button class="btn-delete" onclick="deleteData(${i})">Delete</button></td>
            </tr>`;
    }
    document.getElementById('body').innerHTML = table;
    let deleteAllBtn = document.getElementById('deleteAll');
    if(dataPro.length > 0){
        deleteAllBtn.innerHTML = `
            <button onclick="deleteAll()">Delete All</button>
        `;
    } else {
        deleteAllBtn.innerHTML = '';
    }
}

readData();

// delete
function deleteData(i){
    dataPro.splice(i, 1);
    localStorage.product = JSON.stringify(dataPro);
    readData();
    clearInputs()
}

function deleteAll() {
    localStorage.clear();
    dataPro.splice(0);
    readData();
    clearInputs()
}

// update
function updateData(i){
    title.value = dataPro[i].title;
    price.value = dataPro[i].price;
    taxes.value = dataPro[i].taxes;
    ads.value = dataPro[i].ads;
    discount.value = dataPro[i].discount;
    // count.value = dataPro[i].count;
    count.style.display = 'none';
    category.value = dataPro[i].category;
    createBtn.innerHTML = 'Update';
    mood = 'update';
    tmp = i;
}

// search
let searchMood = 'title';
function getSearchMood(id){

    let search = document.getElementById('search');
    if(id === 'searchtitle'){
        searchMood = 'title';
    } else if(id === 'searchcategory'){
        searchMood = 'category';
        
    }
    search.placeholder = 'Search by ' + searchMood;
    search.focus();
    search.value = '';
    readData();
    

}


function searchData(value){
    let table = '';
    for(let i = 0; i < dataPro.length; i++){
        if(searchMood === 'title'){
                if(dataPro[i].title.includes(value.toLowerCase())){
                    table += `
                        <tr>
                            <td>${i}</td>
                            <td>${dataPro[i].title}</td>
                            <td>${dataPro[i].price}</td>
                            <td>${dataPro[i].taxes}</td>
                            <td>${dataPro[i].ads}</td>
                            <td>${dataPro[i].discount}</td>
                            <td>${dataPro[i].total}</td>
                            <td>${dataPro[i].category}</td>
                            <td><button class="btn-update" onclick="updateData(${i})">Update</button></td>
                            <td><button class="btn-delete" onclick="deleteData(${i})">Delete</button></td>
                        </tr>
                    `;
                }
            
        }
        else{
            
                if(dataPro[i].category.includes(value.toLowerCase())){
                    table += `
                        <tr>
                            <td>${i}</td>
                            <td>${dataPro[i].title}</td>
                            <td>${dataPro[i].price}</td>
                            <td>${dataPro[i].taxes}</td>
                            <td>${dataPro[i].ads}</td>
                            <td>${dataPro[i].discount}</td>
                            <td>${dataPro[i].total}</td>
                            <td>${dataPro[i].category}</td>
                            <td><button class="btn-update" onclick="updateData(${i})">Update</button></td>
                            <td><button class="btn-delete" onclick="deleteData(${i})">Delete</button></td>
                        </tr>
                    `;
                }
            }
            
        document.getElementById('body').innerHTML = table;
    }
}
