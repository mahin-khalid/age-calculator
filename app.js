
function calculate(){
    let now = new Date();
    let birth = new Date(document.getElementById('birthyear').value);

    let year = now.getFullYear() - birth.getFullYear();
    let month = now.getMonth() - birth.getMonth();
    let date = now.getDate() - now.getDate();

if(month < 0 || (month ===0 && now.getDate()) < birth.getDate()){
    year--;
}


let result = document.getElementById("result").textContent='You are '+ year + ' years old';

}
