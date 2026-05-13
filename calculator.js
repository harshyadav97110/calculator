let result = document.getElementById("result");

function add(value){
result.value = result.value + value;
}

function calculate(){
result.value = eval(result.value);
}

function clearResult(){
result.value = "";
}

function deleteLast(){
    result.value = result.value.slice(0, result.value.length - 1);
}

function add(value){
if(value === "%"){
result.value = result.value / 100;
}else{
result.value = result.value + value;
}
}
