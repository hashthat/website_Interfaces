// HomeFlix+ Movie Queue Application
// Movie Queue Allows users to add, display, and reset their personal list of movies they want to watch.
// These are the functions that handle data input from the user.

let movieQueue = []; // an array to hold the movie titles

function addMovie(){ // this function adds a movie to the queue!

    let movie =
        document.getElementById("movieInput").value; // movie input from the user to be stored in the array.

    movie = movie.trim(); // Handles whitespace when the user types in a movie title.

    if(movie === ""){ // if the user has no data but presses enter, this alerts the user to enter a movie title.

        alert("Please enter a movie title.");
        return;

    }

    movieQueue.push(movie); // push() adds the movie to the end of the movieQueue array.

    document.getElementById("movieInput").value = ""; // clears the input field after the movie is added to the queue.

    document.getElementById("movieCount").innerHTML = // updates the movie count starting with #1
        movieQueue.length;

}

function displayMovies(){ // this function displays the movies in the queue!

    let output = "";

    if(movieQueue.length === 0){ // finds the length of the user input via the movieQueue array.

        output = "No movies in your queue."; // if there are no movies in the queue, this is the message that appears to the user until they add a movie to the queue.

    }
    else{

        for(let i = 0; i < movieQueue.length; i++){ // This loop is used to display the movies that have been added to the queue. 
                                                    // The display will show movie titles the order they were added to the queue, starting with #1.

            output +=
                (i + 1) +
                ". " +
                movieQueue[i] +
                "<br>";

        }

    }

    document.getElementById("movieList").innerHTML =
        output;

}

function resetQueue(){ // This function will reset the movie queue and clear the input field.

    movieQueue = [];

    document.getElementById("movieList").innerHTML =
        "No movies added yet.";

    document.getElementById("movieCount").innerHTML = 0;

    document.getElementById("movieInput").value = "";

}