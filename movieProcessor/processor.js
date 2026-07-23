let movies = [
    "The Dark Knight,action,10,batmanreturns@gmail.com",
    "Pulp Fiction,comedy,10,saywhatagain@gmail.com",
    "Iron Man,action,8,haveaheartony@gmail.com",
    "V for Vendetta,drama,10,fifthofnovember@aol.com",
    "Toy Story,animation,8,toinfinityandbeyond@aol.com",
    "The Hateful Eight,drama,10",
];
function Movie(title, genre, rating, reviewEmail ) {
    this.title = title;
    this.genre = genre;
    this.rating = rating;
    this.reviewEmail = reviewEmail;
    this.id = Symbol();
    
    this.getSummary = function() {
        return this.title + " is a " + this.genre + " movie with a rating of " + this.rating;
    }
    
    this.isHighlyRated = function(){
        return this.rating >= 8;
    }

    this.getReviewEmail = function(){
       return this.reviewEmail ?? "none";
    }

    this.getID = function() {
        return this.id;
    }
}
let movieObjects = [];

for (let movie of movies) {
    try {
        let pieces = movie.split(",");

        if (pieces.length < 4 ) {
            throw new Error("Missing review email");
        }

        let newMovie = new Movie(
        pieces[0],
        pieces[1],
        pieces[2],
        pieces[3]
    ); 
    
    movieObjects.push(newMovie);
    }
    catch (error) {
        console.error("Error", error.message);
    }
}

for (let movie of movieObjects) {
    console.log(movie.getSummary());
}

let highlyRated = [];

for (let movie of movieObjects){
    if (movie.isHighlyRated()) {
        highlyRated.push(movie);
    }
}

for (let movie of highlyRated){
    console.log(movie.title);
}

let emailPattern = /@.*\./;

for (let movie of movieObjects) {
    console.log(
        movie.getReviewEmail(),
        emailPattern.test(movie.getReviewEmail())
    );
}

//1.Array methods are functions that work with arrays to do a lot of different things.
//I used push to add Movie objects into arrays.

//2. It checks for whether an email has an @ symbol and a period.

//3. a try/catch ensures  the program doesnt crash if or when there's missing information.


console.log("My favorite movie is " + movieObjects[0].title + " because I love the way the film was produced.");