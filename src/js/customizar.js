const abas_obj = document.querySelectorAll('nav')[0]
if (abas_obj=== "cores") {
    
}

if (abas_obj=== "fontes") {
    
}

if (abas_obj=== "fundos") {
    
}
abas_obj.addEventListener("click", function(event){

    const botao_clicado_nome = event.target.id;
    const botao_clicado = event.target;

    //Desabilitar a linha do <nav> como selecionável
    if (!event.target.classList.contains("abas")) {
    return;
    }
    cores_das_abas(botao_clicado)
})

function cores_das_abas(botao_clicado){
    
    if (botao_clicado.classList.contains("selecionado")) {
        return;
    }

    const abas = [abas_obj.children[0], abas_obj.children[1], abas_obj.children[2]];    

    abas.forEach(aba => {
        aba.classList.remove("selecionado");
    });
    botao_clicado.classList.add("selecionado")
}