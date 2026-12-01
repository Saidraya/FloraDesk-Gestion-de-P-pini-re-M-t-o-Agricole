import { all_carts, btn_cancel, modal_edit , btn_cancel_ajout, modal_ajout , ajout, btn_cancel_delet, modal_delet} from "./dom.js";
let plantes = [];
async function get_data(){
    try{
    const responce = await fetch("./plantes.json")
    if(!responce.ok){
        throw  new Error(`HTTP ERROR ${responce.status}`)     
    }
    const data = await responce.json();
    return data;
    }
    catch(error){
        console.log(error);

    }
}
async function afich(){
     plantes = await get_data();
    console.log(plantes.plants[0])
}
function ajout_palants(){
    const regex_nom = /^[A-Za-zÀ-ÿ ]{3,30}$/

}

afich();
function add_carts(data){

    let card = document.createElement("div")
    card.className = "border border-gray-200 rounded-xl overflow-hidden bg-white min-h-80";
    card.innerHTML = ` <div class="relative"><img class="w-full h-70 object-cover object-center" src="${data.image}" alt="">
    <span class=" stock absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs hidden">
        Stock critique
    </span>
</div>
        <div class="p-3 ">

            <h3 class="font-bold text-gray-800">${data.name}</h3>
            <p class="text-sm italic text-gray-500 mt-1">${data.scientificName}</p>
            <div class="flex justify-between">
            <span class="inline-block bg-green-100 text-green-800 text-xs rounded-full px-2 py-1 mt-1">
                ${data.category}
            </span>
            <span class="bg-yellow-100 text-yellow-800 text-sm px-3 py-1 rounded-full">${data.exposition}</span>
            </div>
            <div class="flex justify-between text-sm mt-2">
                <p>Quantité : ${data.quantity}</p>
                
                <p class="font-bold">${data.price} DH</p>
            </div>
            
            <div class="flex gap-2 mt-2">
                <button class=" modif flex-1 border border-green-600 text-green-700 rounded-md py-2 text-sm hover:bg-green-50">
                    Modifier
                </button>
                <button class=" delet flex-1 border border-red-400 text-red-600 rounded-md py-2 text-sm hover:bg-red-50">
                    Supprimer
                </button>
            </div>`
            const delet = card.querySelector(".delet");
            modal_seprime(delet, modal_delet)
            
            const modif = card.querySelector(".modif")
            open_modal(modif, modal_edit)
            const stock = card.querySelector(".stock")
            if(data.quantity <= 3){
                stock.classList.remove("hidden")
            }
            else{
                stock.classList.add("hidden")
            }
            all_carts.append(card);
}
function modal_seprime(clas, modal){ 
clas.addEventListener("click", () => {
            modal.classList.toggle("hidden")
        })}
        modal_seprime(btn_cancel_delet, modal_delet)
function close_modal(clas, modal){
    clas.forEach(element => {
        element.addEventListener("click", () => {
            modal.classList.add("hidden")
        })
    });
}
function open_modal(clas, modal){
    clas.addEventListener("click", () => {
        modal.classList.remove("hidden")
    })
}

close_modal(btn_cancel, modal_edit);
close_modal(btn_cancel_ajout, modal_ajout)
open_modal(ajout, modal_ajout)
async function afich_carts(data){
    data = await get_data()
    data.plants.forEach(element => {
        add_carts(element)
    });
    }
    afich_carts(plantes)