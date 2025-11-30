import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Alert,
  StatusBar,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';

const { width } = Dimensions.get('window');

export default function App() {
  const [playerTurn, setPlayerTurn] = useState(true);
  const [cells, setCells] = useState(Array(9).fill(null));
  const [gameOver, setGameOver] = useState(false);
  const [xWins, setxWins] = useState(0);
  const [oWins, setoWins] = useState(0);
  const [draws, setDraws] = useState(0);

  const handleClick = (i) => {
    if (gameOver || cells[i]) return;
    
    setCells(prev => {
      if (prev[i]) return prev;
      const next = [...prev];
      next[i] = playerTurn ? "X" : "O";
      return next;
    });
    
    setPlayerTurn(prev => !prev);
  };

  const displayPlayerTurn = () => {
    return playerTurn ? "X" : "O";
  };

  const winnerLines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];

  const calculateWinner = (arr) => {
    for (const [a, b, c] of winnerLines) {
      if (arr[a] && arr[a] === arr[b] && arr[b] === arr[c]) {
        return arr[a];
      }
    }
    return null;
  };

  useEffect(() => {
    if (gameOver) return;
    
    const w = calculateWinner(cells);

    if (w) {
      setGameOver(true);
      determineWinner(w);
    } else if (cells.every(Boolean)) {
      setGameOver(true);
      determineWinner(null);
    }
  }, [cells]);

  function determineWinner(winner) {
    setTimeout(() => {
      if (winner === "X") {
        setxWins(prev => prev + 1);
        Alert.alert('Game Over', `${winner} Wins! 🎉`, [
          { text: 'OK' }
        ]);
      } else if (winner === "O") {
        setoWins(prev => prev + 1);
        Alert.alert('Game Over', `${winner} Wins! 🎉`, [
          { text: 'OK' }
        ]);
      } else {
        setDraws(prev => prev + 1);
        Alert.alert('Game Over', "It's a Draw! 🤝", [
          { text: 'OK' }
        ]);
      }
    }, 100);
  }

  function resetGame() {
    setCells(Array(9).fill(null));
    setPlayerTurn(true);
    setGameOver(false);
  }

  function resetStats() {
    setxWins(0);
    setoWins(0);
    setDraws(0);
  }

  return (
    <SafeAreaView style={styles.container}>
      <ExpoStatusBar style="light" />
      
      <View style={styles.contentContainer}>
        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>TicTacToe</Text>
          
          <View style={styles.playersTurnBox}>
            <Text style={styles.playersIconText}>👥</Text>
            <View style={styles.turnIconBox}>
              <Text style={styles.turnText}>Player </Text>
              <Text style={styles.turnIconText}>{displayPlayerTurn()}</Text>
              <Text style={styles.turnText}>'s Turn</Text>
            </View>
          </View>
        </View>

        {/* Game Board */}
        <View style={styles.gameBoard}>
          <View style={styles.boardLines}>
            {cells.map((v, i) => (
              <TouchableOpacity
                key={i}
                style={styles.boardBox}
                onPress={() => handleClick(i)}
                activeOpacity={0.7}
                disabled={gameOver || v !== null}
              >
                {v && (
                  <Text style={[
                    styles.xoText,
                    v === 'X' ? styles.xText : styles.oText
                  ]}>
                    {v}
                  </Text>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Stats Section */}
        <View style={styles.statsSection}>
          <View style={styles.statsBox}>
            <View style={styles.playerStats}>
              <Text style={styles.statsNumber}>{xWins}</Text>
              <Text style={styles.statsLabel}>Player X</Text>
            </View>

            <View style={styles.playerStats}>
              <Text style={styles.statsNumber}>{draws}</Text>
              <Text style={styles.statsLabel}>Draws</Text>
            </View>

            <View style={styles.playerStats}>
              <Text style={styles.statsNumber}>{oWins}</Text>
              <Text style={styles.statsLabel}>Player O</Text>
            </View>
          </View>

          <View style={styles.buttonsBox}>
            <TouchableOpacity style={styles.button} onPress={resetGame}>
              <Text style={styles.buttonText}>New Game</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={resetStats}>
              <Text style={styles.buttonText}>Reset Stats</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#060911',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingVertical: 20,
  },
  titleSection: {
    alignItems: 'center',
    gap: 30,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#4269BD',
  },
  playersTurnBox: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'center',
  },
  playersIconText: {
    fontSize: 28,
  },
  turnIconBox: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  turnText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  turnIconText: {
    color: '#4269BD',
    fontSize: 22,
    fontWeight: 'bold',
  },
  gameBoard: {
    backgroundColor: '#131822',
    borderRadius: 10,
    padding: 15,
    width: width * 0.9,
    maxWidth: 400,
  },
  boardLines: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  boardBox: {
    backgroundColor: '#060911',
    borderRadius: 10,
    width: (width * 0.9 - 50) / 3,
    height: (width * 0.9 - 50) / 3,
    maxWidth: 110,
    maxHeight: 110,
    justifyContent: 'center',
    alignItems: 'center',
  },
  xoText: {
    fontSize: 50,
    fontWeight: 'bold',
  },
  xText: {
    color: '#FF6B6B',
  },
  oText: {
    color: '#4ECDC4',
  },
  statsSection: {
    width: '100%',
    alignItems: 'center',
    gap: 20,
    paddingHorizontal: 20,
  },
  statsBox: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 40,
  },
  playerStats: {
    alignItems: 'center',
    gap: 10,
  },
  statsNumber: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
  },
  statsLabel: {
    color: 'white',
    fontSize: 14,
    opacity: 0.8,
  },
  buttonsBox: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 15,
    paddingTop: 10,
  },
  button: {
    backgroundColor: '#4269BD',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 120,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});