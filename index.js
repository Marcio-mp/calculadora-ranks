let rank = " "
let nameHero = "The3nd"

function calc (wins, loses){
    wins = Math.floor(Math.random() * 150)
        loses = Math.floor(Math.random() * 150)
            let getResult = wins - loses
                return getResult
}
let resultWins = calc()

switch(true){
    case resultWins<=10:
        rank = "Ferro"
            break
    case resultWins>10 && resultWins<=20:
        rank = "Bronze"
            break
    case resultWins>20 && resultWins<=50:
        rank = "Prata"
            break
    case resultWins>50 && resultWins<=80:
        rank = "Ouro"
            break
    case resultWins>80 && resultWins<=90:
        rank = "Diamante"
            break
    case resultWins>90 && resultWins<=100:
        rank = "Lendário"
            break    

    default:
        rank = "Imortal"

}

console.log("O herói " + nameHero + " tem saldo de vitorias de " + resultWins + " e está no nivel de "+ rank +".")