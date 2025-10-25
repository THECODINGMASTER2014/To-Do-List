var myForm = document.getElementById("myForm")
var myInput = document.getElementById("myInput")
var myItem = document.getElementById("myItem")

myForm.addEventListener("submit",
    function(event){
        event.preventDefault()
        createItem(myInput.value)
    }
)
function createItem(Inputitems){
    var items = `<li>${Inputitems}
    <button onclick="deleteElement(this)">Delete</button></li>`
    myItem.insertAdjacentHTML("beforeend",items)
    myInput.value=""
    myInput.focus()
}
function deleteElement(ElementtoDelete){
   ElementtoDelete.parentElement.remove()
}


