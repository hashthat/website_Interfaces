// boardContainer from the HTML file which holds the chessboard
// This container is simply a div where the chessboard will be displayed on the screen.
let boardContainer = document.getElementById("boardContainer");
// Chess traditionally uses white and black pieces where white will go first.
// it is also a chess tradition and a reminding phrase if someone is not sure
// how to order the pieces on the board.

// "Queen goes on her own Color!"
// That way the game is played the same every time it is practiced.
let turnDisplay = document.getElementById("turnDisplay");

// This is the selected cell, or sqaure on the chessboard where the player clicks on a piece and clicks
// on a new square to move the piece. Normally there are rules for how each piece can move.
// this game is just a boilerplate for creating a chess game with it's pieces.
let selectedCell = null;

// This keeps track of the current turn, whether it is white or black's trun to move. The other players pieces will
// be disabled until the the player makes their best move in the game.

// because the first move is always white, the game defaults to white for the first move.
let currentTurn = "White";

// All of the starting pieces were copied from:
// https://www.namecheap.com/visual/font-generator/chess-symbols/
// I am used to the game of chess and know where each piece goes on the board.
// More information about the Unicode chess symbols can be found here:
// https://en.wikipedia.org/wiki/Chess_symbols_in_Unicode
let pieces = [

    // Black pieces
    ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"],

    // Black pawns
    ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"],

    // Empty squares that make up the middle of the chessboard
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],

    // White pawns
    ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"],

    // White pieces
    ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"]

];

// Create the chessboard
// This function creates the chessboard by creating the table of eight rows and columns.
// the squres are usually numbered such as A1, A2, and etc.
// For this game, I simply created a table and placed the traditional chess pieces on the board in their starting positions.
function createBoard() {

    // Create a table
    let gameBoard = document.createElement("table");

    // ID for the table. I used this ID to change the colors and the size of the chessboard in the CSS file.
    // I found the squares in the example Geeks for Geeks gave me were a little small.
    // I also wanted the pieces to stand out against the background. So I changed the black and white squares to
    // turquoise and Red. That way the pieces popped against the board instead of blending into the board.
    gameBoard.id = "gameBoard";


    // I used let instead of var because let allows me to create a variable within the scope of the for loop.
    // that way it is used only when needed, which would be anytime the for loop is running in relation to the chessboard.
    for (let row = 0; row < 8; row++) {

        let tableRow = document.createElement("tr");
        // I still kept the elements "tr" and "td" from the geeks for geeks example
        // mainly because I wanted to keep the code as close to the example as possible
        // so I would not get off track in my own ideas.

        
        for (let column = 0; column < 8; column++) {

            let cell = document.createElement("td");


            // the cell class is used in CSS to adjust the square sizes.
            cell.classList.add("cell");


            // This is a little loop that alternates the "white" and "Black" squares on the chessboard.
            if ((row + column) % 2 === 0) {

                cell.classList.add("whitecell");

            } else {

                cell.classList.add("blackcell");

            }


            // The pieces for the chessboard are stored in an array. The code is above.
            cell.innerHTML = pieces[row][column];


            // When a square is clicked there is an event listener that calls the movePiece function.
            // this way the player can move the pieces anywhere around the board,
            // this actually tricked me because I know how the pieces are supposed to move, but they all move anywhere.
            cell.addEventListener("click", function () {

                movePiece(cell);

            });    
            tableRow.appendChild(cell);
        }
        

        gameBoard.appendChild(tableRow);
    }


    // The chessboard is created, but the Container is the parameter(s) for the created chessboard and what the user sees on their screen.
    boardContainer.appendChild(gameBoard);
}

// When the user clicks on a piece, or a square on the chessboard, the movePiece function is called.
function movePiece(cell) {

    if (selectedCell === null) {

        // Squares with pieces on them can be selected to move to a new square.
        // Empty squares cannot be selected or clicked on to move a piece.
        if (cell.innerHTML !== "") {

            selectedCell = cell;

            // I created a yellow boarder around the square when someone clicks on the piece to make their move.
            // I did my best to make the visual aspect of the board appealing to the user.
            selectedCell.classList.add("selected");
        }

    }

    // Exit the selection in case the player changes their mind and wants to select a different piece for their next move.
    else if (cell === selectedCell) {

        selectedCell.classList.remove("selected");

        selectedCell = null;

    }

    // Moving the piece (currently to any square on the board!)
    else {

        // Place the piece on a new square to finish the move.
        cell.innerHTML = selectedCell.innerHTML;

        // Changing locations means the piece is no longer on the original square.
        selectedCell.innerHTML = "";

        // When the piece is moved, and the player moves the piece. the square should no longer be selected visually.
        selectedCell.classList.remove("selected");

        // Clear!
        selectedCell = null;


        // The default is for white to move first.
        // this allows the next player to move their piece so the game can continue.
        if (currentTurn === "White") {

            currentTurn = "Black";

        } else {

            currentTurn = "White";

        }


        // The updated display of the moved piece. The current turn is displayed when the move is over.
        turnDisplay.innerHTML =
            "Current Turn: " + currentTurn;
    }
}


// this is the beginning of the game. the function for the game to start when the page gets refreshed.
createBoard();