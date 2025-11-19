

document.getElementById("submitBtn").addEventListener("click", adduser)
document.getElementById("reset").addEventListener("click", resetform)
document.getElementsByClassName("tr").addEventListener("click", modify_user)
document.querySelectorAll(".btn-danger").addEventListener("click", delete_user)
let currrentId = 0;
function adduser(e) {
    e.preventDefault()
    let list = JSON.parse(localStorage.getItem("users"))
    list.push({
        name: document.getElementById("userName").value,
        email: document.getElementById("userEmail").value,
        age: document.getElementById("userAge").value,
        id: currentId
    })

    localStorage.setitem(JSON.stringify(list))
    showuser()
    currentId++
}

function showuser() {
    let cards = ""
    let list = JSON.parse(localStorage.getItem("users"))
    list.forEach((element, index) => {
        cards += `
        <tr class="tr" id="${index}">
        <td>{element.name}</td>
        <td>{element.email}</td>
        <td>{element.age}</td>
        <td>
        <button id="${index}" class="btn btn-sm btn-danger w-100">Supprimer</button>
        </td>
        </tr>
        `
    });
    document.getElementById("userTableBody").innerHTML = cards
    localStorage.setItem("users", JSON.stringify(list))
}
function modify_user() {
    let list= localStorage.getItem(JSON.parse("users"))
    let target=e.target.id
    document.getElementById("userName").value=list.find(userdata => userdata.id ===target ).name;
    document.getElementById("userEmail").value=list.find(userdata => userdata.id ===target ).email;
    document.getElementById("userAge").value=list.find(userdata => userdata.id ===target ).age;
    
}

function delete_user(e){
    let target=e.target.id
    localStorage.getItem(JSON.stringify(users))
    list.splice(1,target)
    localStorage.setItem(JSON.parse(users))

}