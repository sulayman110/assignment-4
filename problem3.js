function  bestTeam( player1, player2 ) {
if(typeof player1 !== "object" || typeof player2 !== "object"){
    return  "Invalid" 
}
    num1=player1.foul + player1.cardY + player1.cardR;
    num2=player2.foul + player2.cardY + player2.cardR; 
    if(num1 < num2){
        return player1.name;
    }
    else if (num1 === num2){
        return 'tie'
    }
    else{return player2.name}
}

console.log(bestTeam(
{ name: "Germany", foul: 10, cardY: 1, cardR: 1 },"France"
)
)

