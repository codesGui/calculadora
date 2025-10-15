$(document).ready(function(){

    let display = document.getElementById("txtResultado");

    $(":button").click(function(){
        if($(this).attr("value") == "="){
            calcula();
            limpar();
        } else if($(this).attr("value") == "limpar") {
            $("#txtResultado").val("");
        } else {
            display.value += $(this).attr("value");
        }
    })

    function calcula(){
        let calculo = display.value;
        display.value = eval(calculo);
    }

    function limpar(){
        let limpa = display.value;
        display.value = (limpa);
    }
});