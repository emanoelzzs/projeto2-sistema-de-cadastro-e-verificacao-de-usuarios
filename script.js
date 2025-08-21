alert("--- Cadastro de Usuário ---")

let name1 = prompt("Digite seu nome!")
let idade = parseInt(prompt("Digite sua idade!"))

//Conferir a idade mínima
if (idade >= 13) {

//Pedir a senha
    let senha = prompt("Digite uma senha!") 
    alert(`Cadastro realizado com sucesso!`)


//Login de usuario
    alert (`--- Login ---`)

let name2 = prompt("Digite seu nome novamente")

let senha2 = prompt("Digite sua senha novamente")

//Conferir senha e nome
if ( name2 == name1 && senha2 == senha ){ 

    alert(`Login realizado com sucesso! Bem-vindo, ${name1}`)

} else {

    alert(`Seu nome ou senha estão inválidos, tente novamente.`)

} 

}
//Conferir a idade mínima    
else {

    alert(`Você não pode se cadastrar. Idade mínima: 13 anos.`)

}