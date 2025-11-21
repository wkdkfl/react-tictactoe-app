
// 1. 컴포넌트 기반 개발
// 2. useSate를 이용한 함수형 컴포넌트 변수 선언방법.
// 3. 클릭 이벤트 처리를 통해 전개연산자로 원본 데이터를 수정하지 않고 데이터 업데이트방법. 
import { useState } from "react";
import "./App.css"
import Board from "./components/Board";//컴포넌트 기반 개발

//App 함수.
function App() {
  //useState Hook을 이용하여 history,xIsNext,stepNumber 변수 상태 관리. 함수형 컴포넌트 사용.
  const [history, setHistory] = useState([{ squares: Array(9).fill(null) }]);// 게임 진행 이력
  const [xIsNext, setXIsNext] = useState(true);//다음 턴 플레이어를 결정.
  const [stepNumber, setStepNumber] = useState(0);// 현재 턴 수를 표시.


  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6]
    ]
    for (let index = 0; index < lines.length; index++) {
      const [a, b, c] = lines[index];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  }

  const current = history[stepNumber];
  const winner = calculateWinner(current.squares);

  let status;
  if (winner) {
    status = 'Winner:' + winner;
  } else {
    status = `Next player: ${xIsNext ? 'X' : 'O'}`;
  }

  const handleClick = (i) => {
    const newHistory = history.slice(0, stepNumber + 1);
    const newCurrent = newHistory[newHistory.length - 1];
    const newSquares = newCurrent.squares.slice();
    if (calculateWinner(newSquares) || newSquares[i]) {
      return;
    }
    newSquares[i] = xIsNext ? 'X' : 'O';
    //...newHistory는 배열의 모든 요소를 새로운 배열로 복사함. ... 는 얉은 복사라서 다시 복사 안됨.
    setHistory([...newHistory, { squares: newSquares }]); //기존 히스토리에 현재 게임 상태를 추가.
    setXIsNext(current => !current);

    setStepNumber(newHistory.length);
  }

  const moves = history.map((step, move) => {
    const desc = move ?
      'Go to move #' + move :
      'Go to game start';
    return (
      <li key={move}>
        <button className="move-button" onClick={() => jumpTo(move)}>{desc}</button>
      </li>
    )
  })

  const jumpTo = (step) => {
    setStepNumber(step);
    setXIsNext((step % 2) === 0);
  }

  return (
    <div className="game">
      <div className="game-board">
        <Board squares={current.squares} onClick={(i) => handleClick(i)} />
      </div>
      <div className="game-info">
        <div className='status'>{status}</div>
        <ol style={{ listStyle: 'none' }}>{moves}</ol>
      </div>
    </div>
  );
}

export default App;
