
// Shared by the handlers; an empty string means no item is being dragged.
//$("#cakeResult").html("<img src = 'image-collection/cakes/basiccake.png'></img>") Image setting code

const recipeTable = { //Constance is a variable that cannot be changed. Using this so ingredient requirements cannot be altered.
    basiccake: ["flour", "milk", "sugar", "egg"],
    //charredcake: ["flour", "sugar", "egg", "milk"],
    drycake: ["flour", "sugar"],
    //rawcake: ["flour", "egg", "butter"],
    //weirdcake: ["flour", "milk", "sugar", "toothpaste", "egg", "salt", "shoelace", "ketchup", "butter", "flower"],
    flowercake: ["sugar", "butter", "salt", "flower"],
    ketchupcake: ["flour", "milk", "ketchup"],
    blueshoelacecake: ["flour", "milk", "toothpaste", "shoelace"],
    whiteshoelacecake: ["shoelace", "milk", "sugar", "egg"],
    toothpastecake: ["flour", "sugar", "toothpaste", "egg"],
    fancycake: ["flour", "sugar", "salt", "egg"],
    chicken: ["egg"],
    wither: ["flower"],
    glorp: ["toothpaste","ketchup","butter"],
    castle: ["toothpaste","shoelace","butter"]
}

// Sets up variables to for image swapping
let bowlfullornot = false;
let ovenonornot = false;

let draggedId = "";
// Change this ID to choose which item matches.
let expectedItemId = "";
//keep track of the bowl's contents
let mixingbowl = []
//Keep track of the bowl statuses -> Empty, Filled, Mixed
let bowlStatus = "empty"
//This keeps track of the mixed bowl. This will be used to determine what cake the player made.
let ovenBowl = []
//Table for math problems
let mathProblems = {
    1: {m: "10 + 12", answer: 22},
    2: {m: "1 + 1", answer: 2},
    3: {m: "3 - 22", answer: -19},
    4: {m: "60 + 7", answer: 67},
    5: {m: "5 x 2 x 8", answer: 80},
    6: {m: "0 - 67", answer: -67},
    7: {m: "(3 x 20) - 10 - 14", answer: 36},
    8: {m: "20 + 100 x 80", answer: 8020},
    9: {m: "9 + 10", answer: 19},
    10: {m: "1 + 98", answer: 99},
};

let cakeImgs = { //Change these placeholders. cake1 and cake2 are placeholder names and SHOULD be changed to cake names.
    "basiccake": "image-collection/cakes/basiccake.png",
    //"charredcake": "image-collection/cakes/charredcake.png",
    "drycake": "image-collection/cakes/drycake.png",
    //"rawcake": "image-collection/cakes/fprawcake.png",
    //"weirdcake": "image-collection/cakes/fpautocake.png",
    "flowercake": "image-collection/cakes/fpflowercake.png",
    "ketchupcake": "image-collection/cakes/fpketchupcake.png",
    "blueshoelacecake": "image-collection/cakes/fpshoelacecakeblue.png",
    "whiteshoelacecake": "image-collection/cakes/fpshoelacecakewhite.png",
    "toothpastecake": "image-collection/cakes/fptoothpastecake.png",
    "fancycake": "image-collection/cakes/welcomecake.png",
    "chicken": "image-collection/cakes/Chicken.png",
    "wither": "image-collection/cakes/wither.png",
    "glorp": "image-collection/cakes/glorp.png",
    "castle": "image-collection/cakes/castle.png",
}

let cakeInfo = { //Add cake info here. This will show up as text on the bottom of the page.
    "basiccake": "Yay, you baked a pretty cake!",
    "charredcake": "You messed up the cake! It's burnt and charred >:(",
    "drycake": "A dry cake...? It's dessert, not desert!",
    "rawcake": "This cake is raw! Blegh!",
    "weirdcake": "Woah.... it's rainbow and weird...",
    "flowercake": "It's a pretty flower cake! But did we mean to put in flour?",
    "ketchupcake": "Interesting... A ketchup cake... Mustard is better than ketchup and this isn't a hotdog.",
    "blueshoelacecake": "Can I have toothpaste covered shoelaces with a side of cake?",
    "whiteshoelacecake": "I hope you don't have a hard time digesting this shoelace cake!",
    "toothpastecake": "A toothpaste cake? I wonder if dentists approve of this.",
    "fancycake": "Wow, you really went all out, didn't you! Congrats, you baked a fancy cake. Want a medal?",
    "chicken": "No no it's the chicken is a cake! It was a mixed ingredient and went into the oven, it HAS to be cake...right?",
    "wither": "My favorite flower, you burnt it :(",
    "glorp": "OH MY GOSH IT'S ALIVE HURRY UP AND RESTART THE GAME! HURRY UP!! WHAT IS WRONG WITH YOU???",
    "castle": "The castle cake even came with its own flag! Doesn't look very appetizing though, bad job baker."
}

// Keeps track of if the game has ended. If it has, the user must restart.
let gameEnded = false;

// Run this function when dragging starts on an .item element.
$(".item").on("dragstart", function () {
    // $(this) selects the dragged item; .attr("id") reads its HTML ID.
    draggedId = $(this).attr("id");
});

// While an item is over the target, jQuery passes in the event details.
$("#mixingBowl").on("dragover", function (event) {
    // Cancel the browser's default refusal to accept a drop.
    event.preventDefault();
    // Add the CSS class that highlights the target.
    $("#mixingBowl").addClass("drag-over");
});

// Clear the drag highlight when the item leaves the target.
$("#mixingBowl").on("dragleave", function () {
    $("#mixingBowl").removeClass("drag-over");
});

// Run this function when an item is dropped on #mixingBowl.
// jQuery supplies event: information and controls for this drop.
$("#mixingBowl").on("drop", function (event) {
    if (gameEnded == true){
        $("#bowlResult").text("Restart the game!"); return
    }

    if (bowlStatus == "mixed"){
        $("#bowlResult").text("You can't add that! The bowl is mixed!");
        return;
    }

    $("#mixingBowl").html("<img src = 'image-collection/fp-bowl-full.png'></img>");

    // Stop default actions such as opening a dropped image.
    event.preventDefault();
    // Remove the CSS class that supplies the drag highlight.
    $("#mixingBowl").removeClass("drag-over");
    // Ignore drops that did not start on an .item element.
    if (draggedId == "") {
        return;
    }
    // Reads and catalogues the stored materials (edit later to properly store tags)
    $("#bowlResult").text("You've added " + draggedId + " to the bowl!");

    if (bowlStatus = "empty") {
        bowlStatus = "filled"
    }
    
    if (mixingbowl.includes(draggedId)){
        return;
    } else {
        $("#ingList").append("<li>" + draggedId + "</li>");
        mixingbowl.push(draggedId)
    }
});

// Clear the saved ID and highlight after a drop or canceled drag.
$(".item").on("dragend", function () {
    draggedId = "";
    $("#mixingBowl").removeClass("drag-over");
});



//Functions for cooking results


function findMatchingRecipe(bowl, recipes) { //recieves ovenBowl, recipeTable and defines them as variables
    for (const [name, recipe] of Object.entries(recipes)) { //Goes through recipeTable and finds the names of specific recipes, and gathers the entries, in this case ingredients inside of the object.
        if (bowl.length === recipe.length && recipe.every(item => bowl.includes(item))) { //Checks required items inside bowl ((1flour, 3sugar) would be 2 items)
            return name; //And also checks to see if every item required is inside of the bowl. Item is defined by "every" and it is checking by using the bowl line to the side of it
        }
    }
    return null;
}

function Perfect(){
    $("#oven").html("<img src = 'image-collection/fpovenempty.png'></img>");
    console.log("The cake is perfect!");

    const matchedRecipe = findMatchingRecipe(ovenBowl, recipeTable);

    if (matchedRecipe) { //If the matched recipe was recieved, specifically the name of the recipe that was fired, produce results regarding recipe.
        console.log(`${matchedRecipe} is perfect!`);
        $("#cakeResult").html(`<img src="${cakeImgs[matchedRecipe]}">`); // Assigns cake image based on cakeImgs{}
        $("#cakeInfo").text(cakeInfo[matchedRecipe]);

        gameEnded = true
    } else {
        console.log("Not quite right yet...");
        //Assign random cake results

        $("#cakeResult").html("<img src = 'image-collection/cakes/fpautocake.png'></img>");
        $("#cakeInfo").text("So right underneath the ingredients, there are recipes you can follow! Let's do that next time m'kay?");
        gameEnded = true
    }
}

function Burnt(){
    $("#oven").html("<img src = 'image-collection/fpovenempty.png'></img>");

    $("#cakeResult").html("<img src = 'image-collection/cakes/charredcake.png'></img>");
    $("#cakeInfo").text("You messed up the cake! It's burnt and charred >:(");
    gameEnded = true
}

function Raw(){
    $("#oven").html("<img src = 'image-collection/fpovenempty.png'></img>");
    $("#cakeResult").html("<img src = 'image-collection/cakes/fprawcake.png'></img>");
    $("#cakeInfo").text("This cake is raw! Blegh!");
    gameEnded = true
}

//Used to empty the mixing bowl. If the bowl is empty, it gives a unique message. If the bowl is mixed, it destroys mixed materials.
$("#EmptyButton").click(function(){
    if (gameEnded == true){
        $("#bowlResult").text("Restart the game!"); return
    }

    if (bowlStatus == "empty"){
        $("#bowlResult").text("There is nothing to empty!");
    }

    if (bowlStatus == "filled"){
        $("#bowlResult").text("The mixing bowl has been emptied!");
        $("#mixingBowl").html("<img src = 'image-collection/fp-bowl-empty.png'></img>");
        bowlStatus = "empty";
        mixingbowl = [];
        $("#ingList").html("");
    }

    if (bowlStatus == "mixed"){
        $("#bowlResult").text("You emptied your mixed ingredients!");
        $("#mixingBowl").html("<img src = 'image-collection/fp-bowl-empty.png'></img>");
        bowlStatus = "empty"
        ovenBowl = []
        $("#ingList").html("");
    }
})

//Used to mix the bowl; if the bowl is already mixed or if its empty it prompts the user with unique text.
$("#MixButton").click(function(){
    if (gameEnded == true){
        $("#bowlResult").text("Restart the game!"); return
    }

    if (bowlStatus == "empty"){
        $("#bowlResult").text("The bowl is empty!");
        return;
    }

    if (bowlStatus == "mixed"){
        $("#bowlResult").text("The bowl has already been mixed!");
        mixingbowl = []
    }

    if (bowlStatus == "filled"){
        $("#bowlResult").text("The ingredients have been mixed!");
          $("#mixingBowl").html("<img src = 'image-collection/fp-bowl-empty.png'></img>");
        bowlStatus = "mixed";
        ovenBowl = mixingbowl;
        mixingbowl = [];
        
        $("#oven").html("<img src = 'image-collection/fpovenfull.png'></img>");
    }
})

$("#Restart").click(function(){
    ovenBowl = [];
    mixingbowl = [];
    bowlStatus = "empty";
    gameEnded = false;

    $("#cakeResult").html("")
    $("#cakeInfo").text("")

    $("#mixingBowl").html("<img src = 'image-collection/fp-bowl-empty.png'></img>");
    $("#ovenResult").html("Click on the oven to bake your mixed bowl!");
    $("#bowlResult").text("Place some ingredients in the bowl!");
    $("#ingList").text("");
    $("#oven").html("<img src = 'image-collection/fpovenempty.png'></img>");
    console.log("Restart!")
})

//Clickable oven. If the oven is clicked, it checks of the bowl is filled/empty, and gives the user a warning message before returning and ending the script. If the bowl is mixed, the text changes and the baking process begins.
$("#oven").click(function(){
    if (gameEnded == true){
        $("#ovenResult").text("Restart the game!"); return
    }

    if (bowlStatus == "empty" || bowlStatus == "filled"){
        $("#ovenResult").text("Add mixed ingredients to your bowl first!");
        return;
    }

    let radNum = Math.floor(Math.random()*10)+1;
    let prmpt = prompt(mathProblems[radNum].m)

    let promptAnswer = mathProblems[radNum].answer

    if (prmpt == promptAnswer){
        $("#ovenResult").text("It's perfect!");
        Perfect();
    } else {
        if (prmpt > promptAnswer) {
            $("#ovenResult").text("It's burnt!!!");
            Burnt();
            return;
        }

        if (prmpt < promptAnswer) {
            $("#ovenResult").text("It's f****** raw!!!");
            Raw();
            return;
        }

        else {
            $("#ovenResult").text("WHAAAAAAAAAAAT?!");
            Raw();
        }
    }
})

