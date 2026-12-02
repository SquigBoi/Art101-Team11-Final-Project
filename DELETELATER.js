let mixingBowl = {
    egg: 1,
    flour: 2,
    butter: 3,
}

$("#b").click(function(){
    let prmpt = prompt("1+1")
    let answer = 2

    if (prmpt == answer){
        console.log("You did it!")
    } else {
        if (prmpt > answer) {
            console.log("Too much!")
            return;
        }

        if (prmpt < answer) {
            console.log("Too little!")
            return;
        }

        else {
            console.log("Not valid!!!")
        }
    }
})

for (let ingredient in mixingBowl) {
    $("#list").append("<li>" + ingredient + ": " + mixingBowl[ingredient] + "</li>")
}