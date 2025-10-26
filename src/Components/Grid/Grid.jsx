import { useState } from "react";
import Card from "../Card/Card";
import './Grid.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Grid({numberOfCards}){

    function isWinner(board, symbol){
        // Rows
        if(board[0] === symbol && board[1] === symbol && board[2] === symbol) return symbol;
        if(board[3] === symbol && board[4] === symbol && board[5] === symbol) return symbol;
        if(board[6] === symbol && board[7] === symbol && board[8] === symbol) return symbol;

        // Columns
        if(board[0] === symbol && board[3] === symbol && board[6] === symbol) return symbol;
        if(board[1] === symbol && board[4] === symbol && board[7] === symbol) return symbol;
        if(board[2] === symbol && board[5] === symbol && board[8] === symbol) return symbol;

        // Diagonals
        if(board[0] === symbol && board[4] === symbol && board[8] === symbol) return symbol;
        if(board[2] === symbol && board[4] === symbol && board[6] === symbol) return symbol;

        return null;

    }
    const [turn, setTurn] = useState(true);
    const [board, setBoard] = useState(Array(numberOfCards).fill(""));
    const [winner, setWinner] = useState("");

    function play(index){
        if(turn === true){
            board[index] = "O";
        } else {
            board[index] = "X";
        }

        const win = isWinner(board, turn ? "O" : "X")
        if(win){
            setWinner(win);
            toast(`Congratulation ${win} won the Game`);
        }
        setBoard([...board])
       
        setTurn(!turn);
    }
    function reset(){
        setWinner(null);
        setTurn(true);
        setBoard(Array(numberOfCards).fill(""));

    }
    return (
        <>
            <ToastContainer position="top-right" />
            {winner && (
                <>
                    <h1 className="turn-highlight">winner is {winner}</h1>
                    <button className="reset" onClick={reset}>Reset Game</button>
                </>
            )}
            <h1 className="turn-highlight">Current Turn: {(turn) ? 'O' : 'X'} </h1>
            <div className="grid">
                {board.map((value, idx) => (
                    <Card onPlay={play} player={value} key={idx} index={idx}/>
                ))}
            </div>
        </>
    )
}
export default Grid;