//This array will hold all our users mimicing our MongoDB database for this submission, in the future we will use MongoDB database to store all our users and recipes and etc
var users = [
    { "pfp": "./IMAGES/default.png", "username": "Tim312", "password": "Fennec123!", "email": "tim@gmail.com", "telephone": "07544996537", "age": 27, "reviews": [], "following": ["George2", "Abdurahmon7435"], "recipes": [1 ,4, 5] },
    { "pfp": "./IMAGES/default.png", "username": "Deacon31", "password": "ReadyOrNot123!", "email": "deacon39@gmail.com", "telephone": "07638576493", "age": 33, "reviews": [1], "following": ["Tim312", "George2", "Seymour54"], "recipes": [7] },
    { "pfp": "./IMAGES/default.png", "username": "Seymour54", "password": "GeorgeSucks5!", "email": "seymour9@gmail.com", "telephone": "07654789762", "age": 27, "reviews": [], "following": ["JeanPaul134", "Abdurahmon7435",], "recipes": [8] },
    { "pfp": "./IMAGES/default.png", "username": "George2", "password": "grandad3!", "email": "george@gmail.com", "telephone": "07587996537", "age": 54, "reviews": [], "following": ["Deacon31", "Seymour54", "JeanPaul134", "Abdurahmon7435"], "recipes": [2, 3] },
    { "pfp": "./IMAGES/default.png", "username": "JeanPaul34", "password": "Cucumber547!", "email": "jpaul@yahoo.com", "telephone": "07645367856", "age": 34, "reviews": [], "following": ["Abdurahmon7435", "George2"], "recipes": [9, 10] },
    { "pfp": "./IMAGES/abdurahmon.jpg", "username": "Abdurahmon7435", "password": "Coolguy69!", "email": "ak@plateshare.uk", "telephone": "07543946537", "age": 21, "reviews": [], "following": ["Tim312", "George2"], "recipes": [6] }
];
//This wil hold all the recipes submitted by all users with each recipe havin a unique id
var recipes = [
    { "image": "./IMAGES/tonkotsu.jpg", "recipeid": 1, "title": "Tonkotsu Ramen", "cuisine": "Japanese", "time": 120, "ingredients": "8 cups tonkotsu pork broth, 12 oz good quality dried ramen noodles, 4 large or extra large eggs , 2-3 oz enoki or other mushrooms , thinly sliced green onions", "description": " Boil the ramen noodles in plenty of water as directed by the packaging. If there’s no translation on the packaging usually its 4 minutes. You don’t need to salt the water.Cook the mushrooms along side the noodles – you just want them softened.Gently fry the chashu pork in a non-stick skillet until lightly browned.Place 1/4 of whichever tare you are using in the bottom of four bowls.Ladle in about 1/2 cup of the tonkotsu broth into each of the bowls and stir to mix.Add the noodles. Pour in another 1 1/2 cups of the tonkotsu broth per bowl.Top with the egg, mushrooms, pork and green onions.", "username": "Tim312", "reviews": [] },
    { "image": "./IMAGES/baobun.jpg", "recipeid": 2, "title": "Bao Buns", "cuisine": "Japanese", "time": 180, "ingredients": "Flour, Beef, Soy sauce, Hoisin Sauce", "description": "Steam your buns in a steamer and make ..", "username": "George2", "reviews": [] },
    { "image": "./IMAGES/meltinmiddle.jpg", "recipeid": 3, "title": "Melt-In-The-Middle Puds", "cuisine": "Desert", "time": 130, "ingredients": "Cacao, Sugar, flour, oil ...", "description": "Mix all your wet ingredients in a bowl ..", "username": "George2", "reviews": [] },
    { "image": "./IMAGES/carbonara.jpg", "recipeid": 4, "title": "Pasta Carbonara", "cuisine": "Italian", "time": 40, "ingredients": "Meat, Pasta, Seasoning", "description": "Boil your pasta to al dente..", "username": "Tim312", "reviews": [] },
    { "image": "./IMAGES/chickenkiev.jpg", "recipeid": 5, "title": "Chicken Kiev", "cuisine": "Russian", "time": 60, "ingredients": "Chicken, Eggs, Butter", "description": "Mince your chicken and mix well ..", "username": "Tim312", "reviews": [] },
    { "image": "./IMAGES/bakedalaska.jpg", "recipeid": 6, "title": "Baked Alaska", "cuisine": "Desert", "time": 60, "ingredients": "Eggs, Ice cream, Jam", "description": "Whip your egg whites into stiff peaks..", "username": "Abdurahmon7435", "reviews": [] },
    { "image": "./IMAGES/chickenalfredo.jpg", "recipeid": 7, "title": "Chicken Alfredo", "cuisine": "Italian", "time": 80, "ingredients": "Pasta, Cream, Chicken", "description": "Dice your chicken fillets into cubes ..", "username": "Deacon31", "reviews": [] },
    { "image": "./IMAGES/currygoat.jpg", "recipeid": 8, "title": "Curried Goat", "cuisine": "Jamaican", "time": 120, "ingredients": "Goat, Curry powder, Spices", "description": "Clean and wash the goat before ..", "username": "Seymour54", "reviews": [] },
    { "image": "./IMAGES/croissant.jpg", "recipeid": 9, "title": "Croissants", "cuisine": "French", "time": 80, "ingredients": "Butter, Flour, Yeast", "description": "Roll your frozen butter into a thin sheet", "username": "JeanPaul134", "reviews": [] },
    { "image": "./IMAGES/poutine.jpg", "recipeid": 10, "title": "Poutine", "cuisine": "French-Canadian", "time": 180, "ingredients": "Gravy, Cheese Curd, Meat of choice", "description": "Fry your chips at a high heat to ..", "username": "JeanPaul134", "reviews": [] }
];
//This will hold all the reviews that have been made with unique ids for each review
var reviews = [{
    "reviewid": 1, "userid": "Deacon31", "recipeid": 1, "review": "This Tonkotsu ramen recipe was one of the tastiest things i've ever eaten.", "ratings": 0
},

];
var loggedInUser = []; //This will hold the one user that is logged in and we will load their information into the static pages using this array
function submitrecipe() {
    var recipeimage = document.getElementById("chooserecipeimage").value;
    var recipename = document.getElementById("myrecipenameinput").value;
    var recipecuisine = document.getElementById("myrecipecuisineinput").value;
    var recipetime = document.getElementById("myrecipetimeinput").value;
    var recipeingredients = document.getElementById("myrecipeingredientsinput").value;
    var recipecooking = document.getElementById("myrecipedescriptioninput").value;

    if (recipeimage == "" || recipename == "" || recipecuisine == "" || recipetime == "" || recipetime < 0 || recipeingredients == "" || recipecooking == "") {
        alert("Please fill in all fields, or double check the time field.");
    } else {
        var recipe = {
            "image": recipeimage,
            "recipeid": recipes.length + 1,
            "title": recipename,
            "cuisine": recipecuisine,
            "time": recipetime,
            "ingredients": recipeingredients,
            "description": recipecooking,
            "username": loggedInUser[0].username,
            "reviews": []
        }
        recipes.push(recipe);
        loggedInUser[0].recipes.push(recipe);
        alert("Recipe submitted successfully");
        console.log(recipes);
    }
}

//Our function to go to the home page
function home() {
    document.getElementById('currentpage').innerHTML = "HOME";
    var homep = document.getElementsByClassName('homepage');
    var loginp = document.getElementsByClassName('loginpage');
    var discoverp = document.getElementsByClassName('discoverpage');
    var myrecipesp = document.getElementsByClassName('myrecipespage');
    var myprofilep = document.getElementsByClassName('myprofilepage');
    var pfp = document.getElementById('signedinuserpfp');
    pfp.src = loggedInUser[0].pfp;
    var username = document.getElementById('signedinuser');
    username.innerHTML = loggedInUser[0].username;
    for (var i = 0; i < loginp.length; i++) {
        loginp[i].style.display = 'none';
    }
    for (var i = 0; i < discoverp.length; i++) {
        discoverp[i].style.display = 'none';
    }
    for (var i = 0; i < myrecipesp.length; i++) {
        myrecipesp[i].style.display = 'none';
    }
    for (var i = 0; i < myprofilep.length; i++) {
        myprofilep[i].style.display = 'none';
    }
    for (var i = 0; i < homep.length; i++) {
        homep[i].style.display = 'flex';
    }

    // Populate the feed div with divs of class 'homerecipes'
    var feedDiv = document.getElementById('feed');
    feedDiv.innerHTML = '';
    //We only want to show recipes from users that the logged in user is following
    var followingusers = loggedInUser[0].following;
    for (var i = 0; i < loggedInUser[0].following.length; i++) {
        for (var j = 0; j < recipes.length; j++) {
            if (recipes[j].username == loggedInUser[0].following[i]) {
                var recipe = recipes[j];
                var recipediv = document.createElement('div');
                recipediv.className = 'homerecipes';

                var recipeimgdiv = document.createElement('div');
                recipeimgdiv.className = 'homerecipesimg';
                recipediv.appendChild(recipeimgdiv);
                recipeimgdiv.style.backgroundImage = 'url(' + recipe.image + ')';

                var recipebodydiv = document.createElement('div');
                recipebodydiv.className = 'homerecipesbody';
                recipediv.appendChild(recipebodydiv);

                var recipenameH1 = document.createElement('h1');
                recipenameH1.id = 'homerecipename';
                recipenameH1.innerHTML = recipe.title;
                recipebodydiv.appendChild(recipenameH1);

                var cuisineH2 = document.createElement('h2');
                cuisineH2.innerHTML = 'Cuisine';
                recipebodydiv.appendChild(cuisineH2);

                var recipeCuisineP = document.createElement('p');
                recipeCuisineP.id = 'homerecipecuisine';
                recipeCuisineP.innerHTML = recipe.cuisine;
                recipebodydiv.appendChild(recipeCuisineP);

                var prepCookTimeH3 = document.createElement('h3');
                prepCookTimeH3.innerHTML = 'Prep/Cook Time';
                recipebodydiv.appendChild(prepCookTimeH3);

                var recipePrepP = document.createElement('p');
                recipePrepP.id = 'homerecipeprep';
                recipePrepP.innerHTML = recipe.time;
                recipebodydiv.appendChild(recipePrepP);

                var ingredientsH4 = document.createElement('h4');
                ingredientsH4.innerHTML = 'Ingredients';
                recipebodydiv.appendChild(ingredientsH4);

                var recipeIngredientsP = document.createElement('p');
                recipeIngredientsP.id = 'homerecipeingredients';
                recipeIngredientsP.innerHTML = recipe.ingredients;
                recipebodydiv.appendChild(recipeIngredientsP);

                var cookingInstructionsH4 = document.createElement('h4');
                cookingInstructionsH4.innerHTML = 'Cooking Instructions';
                recipebodydiv.appendChild(cookingInstructionsH4);

                var recipeInstructionsP = document.createElement('p');
                recipeInstructionsP.id = 'homerecipeinstructions';
                recipeInstructionsP.innerHTML = recipe.description;
                recipebodydiv.appendChild(recipeInstructionsP);

                var authorH4 = document.createElement('h4');
                authorH4.innerHTML = 'Author';
                recipebodydiv.appendChild(authorH4);

                var recipeAuthorP = document.createElement('p');
                recipeAuthorP.id = 'homerecipeauthor';
                recipeAuthorP.innerHTML = recipe.username;
                recipebodydiv.appendChild(recipeAuthorP);

                feedDiv.appendChild(recipediv);
            }
        }
    }
    // Populate the following list
    var followingList = document.getElementById('followinglist');
    followingList.innerHTML = '';
    //Display all of the folowing users and their pfp aswell
    for (var i = 0; i < loggedInUser[0].following.length; i++) {
        var followinguser = loggedInUser[0].following[i];
        var followingLI = document.createElement('li');

        for (var j = 0; j < users.length; j++) {
            if (users[j].username == followinguser) {

                var followingimg = document.createElement('img');
                followingimg.id = 'followingimg';
                followingimg.src = users[j].pfp;
                followingLI.appendChild(followingimg);

                var followingname = document.createElement('p');
                followingname.id = 'followingname';
                followingname.innerHTML = users[j].username;
                followingLI.appendChild(followingname);

                followingList.appendChild(followingLI);
            }
        }
    }
}


//Our function to go to the discover feed 
function discover() {
    document.getElementById('currentpage').innerHTML = "DISCOVER";
    var login = document.getElementsByClassName('loginpage');
    var home = document.getElementsByClassName('homepage');
    var myrecipes = document.getElementsByClassName('myrecipespage');
    var myprofile = document.getElementsByClassName('myprofilepage');
    var discover = document.getElementsByClassName('discoverpage');
    for (var i = 0; i < login.length; i++) {
        login[i].style.display = 'none';
    }
    for (var i = 0; i < home.length; i++) {
        home[i].style.display = 'none';
    }
    for (var i = 0; i < myrecipes.length; i++) {
        myrecipes[i].style.display = 'none';
    }
    for (var i = 0; i < myprofile.length; i++) {
        myprofile[i].style.display = 'none';
    }
    for (var i = 0; i < discover.length; i++) {
        discover[i].style.display = 'flex';
    }
    var discoverdiv = document.getElementById('discoverfeed');
    discoverdiv.innerHTML = '';
    //Here we are showing all recipes in our database for the user to discover
    for (var i = 0; i < recipes.length; i++) {
        var recipe = recipes[i];
        var recipediv = document.createElement('div');
        recipediv.className = 'discoverrecipes';

        var recipeimgdiv = document.createElement('div');
        recipeimgdiv.className = 'discoverrecipesimg';
        recipediv.appendChild(recipeimgdiv);
        recipeimgdiv.style.backgroundImage = 'url(' + recipe.image + ')';

        var recipebodydiv = document.createElement('div');
        recipebodydiv.className = 'discoverrecipesbody';
        recipediv.appendChild(recipebodydiv);

        var recipenameH1 = document.createElement('h1');
        recipenameH1.id = 'discoverrecipename';
        recipenameH1.innerHTML = recipe.title;
        recipebodydiv.appendChild(recipenameH1);

        var cuisineH2 = document.createElement('h2');
        cuisineH2.innerHTML = 'Cuisine';
        recipebodydiv.appendChild(cuisineH2);

        var recipeCuisineP = document.createElement('p');
        recipeCuisineP.id = 'discoverrecipecuisine';
        recipeCuisineP.innerHTML = recipe.cuisine;
        recipebodydiv.appendChild(recipeCuisineP);

        var prepCookTimeH3 = document.createElement('h3');
        prepCookTimeH3.innerHTML = 'Prep/Cook Time';
        recipebodydiv.appendChild(prepCookTimeH3);

        var recipePrepP = document.createElement('p');
        recipePrepP.id = 'discoverrecipetime';
        recipePrepP.innerHTML = recipe.time;
        recipebodydiv.appendChild(recipePrepP);

        var ingredientsH4 = document.createElement('h4');
        ingredientsH4.innerHTML = 'Ingredients';
        recipebodydiv.appendChild(ingredientsH4);

        var recipeIngredientsP = document.createElement('p');
        recipeIngredientsP.id = 'discoverrecipeingredients';
        recipeIngredientsP.innerHTML = recipe.ingredients;
        recipebodydiv.appendChild(recipeIngredientsP);

        var cookingInstructionsH4 = document.createElement('h4');
        cookingInstructionsH4.innerHTML = 'Cooking Instructions';
        recipebodydiv.appendChild(cookingInstructionsH4);

        var recipeInstructionsP = document.createElement('p');
        recipeInstructionsP.id = 'discoverrecipedescription';
        recipeInstructionsP.innerHTML = recipe.description;
        recipebodydiv.appendChild(recipeInstructionsP);

        var authorH4 = document.createElement('h4');
        authorH4.innerHTML = 'Author';
        recipebodydiv.appendChild(authorH4);

        var recipeAuthorP = document.createElement('p');
        recipeAuthorP.id = 'discoverrecipeauthor';
        recipeAuthorP.innerHTML = recipe.username;
        recipebodydiv.appendChild(recipeAuthorP);

        discoverdiv.appendChild(recipediv);
    }
}

//Our function to go the users recipes page
function myrecipes() {
    document.getElementById('currentpage').innerHTML = "MY RECIPES";
    var login = document.getElementsByClassName('loginpage');
    var home = document.getElementsByClassName('homepage');
    var myrecipes = document.getElementsByClassName('myrecipespage');
    var myprofile = document.getElementsByClassName('myprofilepage');
    var discover = document.getElementsByClassName('discoverpage');
    for (var i = 0; i < login.length; i++) {
        login[i].style.display = 'none';
    }
    for (var i = 0; i < home.length; i++) {
        home[i].style.display = 'none';
    }
    for (var i = 0; i < myrecipes.length; i++) {
        myrecipes[i].style.display = 'flex';
    }
    for (var i = 0; i < myprofile.length; i++) {
        myprofile[i].style.display = 'none';
    }
    for (var i = 0; i < discover.length; i++) {
        discover[i].style.display = 'none';
    }
    var myrecipesdiv = document.getElementById('myrecipelist');
    myrecipesdiv.innerHTML = '';
    if (loggedInUser[0].recipes.length == 0) {
        var title = document.createElement('h1');
        title.innerHTML = "Recipes:";
        myrecipesdiv.appendChild(title);
        var norecipes = document.createElement('h2');
        norecipes.innerHTML = "You have not submitted any recipes yet.";
        myrecipesdiv.appendChild(norecipes);
    } else {
        for (var i = 0; i < recipes.length; i++) {
            if (recipes[i].username == loggedInUser[0].username) {

                var recipe = recipes[i];
                var recipediv = document.createElement('div');
                recipediv.className = 'myrecipes';

                var recipeimgdiv = document.createElement('div');
                recipeimgdiv.className = 'myrecipesimg';
                recipediv.appendChild(recipeimgdiv);
                recipeimgdiv.style.backgroundImage = 'url(' + recipe.image + ')';

                var recipebodydiv = document.createElement('div');
                recipebodydiv.className = 'myrecipesbody';
                recipediv.appendChild(recipebodydiv);

                var recipenameH1 = document.createElement('h1');
                recipenameH1.id = 'myrecipename';
                recipenameH1.innerHTML = recipe.title;
                recipebodydiv.appendChild(recipenameH1);

                var cuisineH2 = document.createElement('h2');
                cuisineH2.innerHTML = 'Cuisine';
                recipebodydiv.appendChild(cuisineH2);

                var recipeCuisineP = document.createElement('p');
                recipeCuisineP.id = 'myrecipecuisine';
                recipeCuisineP.innerHTML = recipe.cuisine;
                recipebodydiv.appendChild(recipeCuisineP);

                var prepCookTimeH3 = document.createElement('h3');
                prepCookTimeH3.innerHTML = 'Prep/Cook Time';
                recipebodydiv.appendChild(prepCookTimeH3);

                var recipePrepP = document.createElement('p');
                recipePrepP.id = 'myrecipeprep';
                recipePrepP.innerHTML = recipe.time;
                recipebodydiv.appendChild(recipePrepP);

                var ingredientsH4 = document.createElement('h4');
                ingredientsH4.innerHTML = 'Ingredients';
                recipebodydiv.appendChild(ingredientsH4);

                var recipeIngredientsP = document.createElement('p');
                recipeIngredientsP.id = 'myrecipeingredients';
                recipeIngredientsP.innerHTML = recipe.ingredients;
                recipebodydiv.appendChild(recipeIngredientsP);

                var cookingInstructionsH4 = document.createElement('h4');
                cookingInstructionsH4.innerHTML = 'Cooking Instructions';
                recipebodydiv.appendChild(cookingInstructionsH4);

                var recipeInstructionsP = document.createElement('p');
                recipeInstructionsP.id = 'myrecipeinstructions';
                recipeInstructionsP.innerHTML = recipe.description;
                recipebodydiv.appendChild(recipeInstructionsP);

                var authorH4 = document.createElement('h4');
                authorH4.innerHTML = 'Author';
                recipebodydiv.appendChild(authorH4);

                var recipeAuthorP = document.createElement('p');
                recipeAuthorP.id = 'myrecipeauthor';
                recipeAuthorP.innerHTML = recipe.username;
                recipebodydiv.appendChild(recipeAuthorP);

                myrecipesdiv.appendChild(recipediv);
            }

        }

    }
}



//Our function to go to the profile page
function myprofile() {
    document.getElementById('currentpage').innerHTML = "PROFILE";
    var login = document.getElementsByClassName('loginpage');
    var home = document.getElementsByClassName('homepage');
    var myrecipes = document.getElementsByClassName('myrecipespage');
    var myprofile = document.getElementsByClassName('myprofilepage');
    var discover = document.getElementsByClassName('discoverpage');
    var myusername = document.getElementById('myprofileloggedinuser');
    var userpfp = document.getElementById('mypfp');
    var useremail = document.getElementById('myemail');
    var userphone = document.getElementById('myphone');
    var userpass = document.getElementById('mypass');
    var userecipes = document.getElementById('myrecipesubmitted');
    var userfollowing = document.getElementById('myfollowing');
    var userliked = document.getElementById('myrecipesliked');

    for (var i = 0; i < login.length; i++) {
        login[i].style.display = 'none';
    }
    for (var i = 0; i < home.length; i++) {
        home[i].style.display = 'none';
    }
    for (var i = 0; i < myrecipes.length; i++) {
        myrecipes[i].style.display = 'none';
    }
    for (var i = 0; i < myprofile.length; i++) {
        myprofile[i].style.display = 'flex';
    }
    for (var i = 0; i < discover.length; i++) {
        discover[i].style.display = 'none';
    }
    userpfp.src = loggedInUser[0].pfp;
    myusername.innerHTML = loggedInUser[0].username;
    useremail.innerHTML = loggedInUser[0].email;
    userphone.innerHTML = loggedInUser[0].telephone;
    userpass.innerHTML = loggedInUser[0].password;
    userecipes.innerHTML = loggedInUser[0].recipes.length;
    userfollowing.innerHTML = loggedInUser[0].following.length;
    userliked.innerHTML = loggedInUser[0].reviews.length;

}
// Start of change pfp functions
function showPreview(event) {
    if (event.target.files.length > 0) {
        var src = URL.createObjectURL(event.target.files[0]);
        var preview = document.getElementById("pfppreview");
        preview.src = src;
    }
}
function showchangepfp() {
    var window = document.getElementById('changepfpwindow');
    window.style.display = 'flex';
}
function closechangepfp() {
    var window = document.getElementById('changepfpwindow');
    window.style.display = 'none';
}
function changepfp() {
    var preview = document.getElementById("pfppreview");
    var pfp = document.getElementById("mypfp");
    pfp.src = preview.src;
    loggedInUser[0].pfp = preview.src;
    for (var i = 0; i < users.length; i++) {
        if (users[i].username == loggedInUser[0].username) {
            users[i].pfp = preview.src;
        }
    }
    closechangepfp();
}
// End of change pfp functions
//Start of changecontact functions
function showchangecontact() {
    var window = document.getElementById('changecontactwindow');
    window.style.display = 'flex';
}
function closechangecontact() {
    var window = document.getElementById('changecontactwindow');
    window.style.display = 'none';
}
function changecontact() {
    var newemail = document.getElementById('changeemail').value;
    var newphone = document.getElementById('changephone').value;
    var newemailcheck = false;
    var newphonecheck = false;

    for (var i = 0; i < users.length; i++) {
        if (users[i].email == newemail) {
            newemailcheck = true;
            break;
        } else {
            newemailcheck = false;
        }
    }
    for (var i = 0; i < users.length; i++) {
        if (users[i].telephone == newphone) {
            newphonecheck = true;
            break;
        } else {
            newphonecheck = false;
        }
    }
    if (newemail == "" || newphone == "") {
        alert("Please fill in all fields");
    } else if (newemailcheck == false && newphonecheck == false) {
        document.getElementById('myemail').innerHTML = newemail;
        document.getElementById('myphone').innerHTML = newphone;
        loggedInUser[0].email = newemail;
        loggedInUser[0].telephone = newphone;
        for (var i = 0; i < users.length; i++) {
            if (users[i].username == loggedInUser[0].username) {
                users[i].email = newemail;
                users[i].telephone = newphone;
            }
        }
        closechangecontact();
    } else {
        alert("Email or phone number already registered to an existing account, please check you details and try again");
    }
}
// end of changecontact functions
//Start of changepass functions
function showchangepass() {
    var window = document.getElementById('changepasswindow');
    window.style.display = 'flex';
}
function closechangepass() {
    var window = document.getElementById('changepasswindow');
    window.style.display = 'none';
}
function changepass() {
    var oldpass = document.getElementById('oldpass').value;
    var newpass = document.getElementById('newpass').value;
    var confirmpass = document.getElementById('confirmpass').value;
    var oldpasscheck = false;
    var newpasscheck = false;

    if (oldpass != loggedInUser[0].password) {
        oldpasscheck = true;
    }
    if (newpass != confirmpass) {
        newpasscheck = true;
    }
    if (oldpass == "" || newpass == "" || confirmpass == "") {
        alert("Please fill in all fields");
    } else if (oldpasscheck == false && newpasscheck == false) {
        loggedInUser[0].password = newpass;
        document.getElementById('mypass').innerHTML = newpass;
        for (var i = 0; i < users.length; i++) {
            if (users[i].username == loggedInUser[0].username) {
                users[i].password = newpass;
            }
        }
        closechangepass();
    } else {
        alert("Old password is incorrect or your password confirmation does not match, please check your details and try again");
    }
}
//End of changepass functions
//Start of deleteaccount functions
function showdeleteaccount() {
    var window = document.getElementById('deleteaccountwindow');
    window.style.display = 'flex';
}
function closedeleteaccount() {
    var window = document.getElementById('deleteaccountwindow');
    window.style.display = 'none';
}
//End of deleteaccount functions

//Our function to switch between login and register page
function fromlogintoreg() {
    document.getElementById('logininputs').style.display = "none";
    document.getElementById('reginputs').style.display = "flex";
}
//Our function to switch between register and login page
function fromregtologin() {
    document.getElementById('reginputs').style.display = "none";
    document.getElementById('logininputs').style.display = "flex";
}

function register() {
    let username = document.getElementById('regusername').value;
    let email = document.getElementById('regemail').value;
    let password = document.getElementById('regpassword').value;
    let confirmpassword = document.getElementById('regconfirmpass').value;
    let telephone = document.getElementById('regphone').value;
    let age = document.getElementById('regage').value;
    let usernamecheck = false;
    let emailcheck = false;
    let passwordcheck = false;
    let telephonecheck = false;
    let agecheck = false;
    //Check all username against all others and allow if not same
    for (var i = 0; i < users.length; i++) {
        if (users[i].username == username) {
            usernamecheck = true;
        } else {
            usernamecheck = false;
        }
    }
    //Check all emails against all others and allow if not same
    for (var i = 0; i < users.length; i++) {
        if (users[i].email == email) {
            emailcheck = true;
        } else {
            emailcheck = false;
        }
    }
    //Check all passwords against confirm pass and allow if same
    if (password != confirmpassword) {
        passwordcheck = true;
    }
    //Check all telephone numbers against all others and allow if not same
    for (var i = 0; i < users.length; i++) {
        if (users[i].telephone == telephone) {
            telephonecheck = true;
        } else {
            telephonecheck = false;
        }
    }
    //Check if age is 13and aabove,  and allow if over
    if (age < 13) {
        agecheck = true;
    }
    //If all checks are passed, add user to the list
    if (usernamecheck == false && emailcheck == false && passwordcheck == false && telephonecheck == false && agecheck == false) {
        var userObj = {
            "pfp": "",
            "username": username,
            "email": email,
            "password": password,
            "telephone": telephone,
            "age": age,
            "reviews": [],
            "following": [],
            "recipes": []
        }
        
        users.push(userObj);
        console.log(userObj);
    }

}

//Our function to check if the username and password are correct to the ones we have in storage and if they are, we will log in and change to the home page
function login() {
    let username = document.getElementById('logusername').value;
    let password = document.getElementById('logpassword').value;
    let usernamecheck = false;
    let passwordcheck = false;
    for (var i = 0; i < users.length; i++) {
        if (users[i].username == username) {
            usernamecheck = true;
            if (users[i].password == password) {
                passwordcheck = true;
                break;
            } else {
                passwordcheck = false;
                break;
            }
        } else {
            usernamecheck = false;
        }
    }
    //Check if both username and password are correct and if they are, log in and switch page to hom screen
    if (usernamecheck == true && passwordcheck == true) {
        console.log("Login works");
        //Set loggedInUser to the user that just logged in
        for (var i = 0; i < users.length; i++) {
            if (users[i].username == username) {
                loggedInUser.push(users[i]);
            }
        }
        console.log(loggedInUser);
        document.getElementById('signedinuser').innerHTML = loggedInUser[0].username;
        var array = document.getElementsByClassName('loginpage');
        for (var i = 0; i < array.length; i++) {
            array[i].style.display = 'none';
        }
        document.getElementById('mainheader').style.display = 'flex';
        home();
    } else {
        alert("Username or password is incorrect, please check your details and try again.");
    }
}
function signout(){
    loggedInUser = [];
    document.getElementById('mainheader').style.display = 'none';
    var array1 = document.getElementsByClassName('main');
    for (var i = 0; i < array1.length; i++) {
        array1[i].style.display = 'none';
    }
    
    document.getElementById('allloginstuff').style.display = 'flex';
    document.getElementById('logininputs').style.display = 'flex';
    document.getElementById('welcometexts').style.display = 'inline';
    document.getElementById('loginfooter').style.display = 'flex'; 
    
}
