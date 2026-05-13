
function getnumber(num){
   var result = document.getElementById('inputbox');
   result.value += num;

}

function clearResult(){
   var result = document.getElementById('inputbox');
   result.value = '';
}

function eqUal(){
   var result = document.getElementById('inputbox');
   result.value = eval(result.value);
}

