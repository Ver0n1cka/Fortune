import { useEffect, useState } from 'react'
import './styles/App.scss'
import useLocalStorage from './hooks/useLocalStorage';
import Wheel from './components/Wheel';
import History from './components/History';
import ErrorBoundary from './components/Error Boundary';

function App() {
  const [history, setHistory] = useLocalStorage('wheelHistory', []);
  const [stats, setStatus] = useLocalStorage('wheetStatus', {
    totalAttempts: 0,
    wins: 0,
    loses: 0,
    todayAttempts: 0,
    lastResetDate: new Date().toDateString()
  });

  const[isSpinning, setIsSpinning] = useState(false);
  const[attemptsLeft, setAttemptsLeft] = useState(10);
  const[notification, setNotification] = useState(null);

  useEffect(() => {
    const today = new Date().toDateString();
    if (stats.lastResetDate !== today){
      setStatus(prev => ({
        ...prev,
        todayAttempts: 0,
        lastResetDate: today
      }));
      setAttemptsLeft(5);
    }else{
      setAttemptsLeft(5-stats.todayAttempts)
    }
  }, [])

  const showNotification = (message, type = 'error') => {
    setNotification({message, type});
  };

  const hanleSpinComplitle = (prize, index) => {
    const newHistoryItem = {
      prize: prize.text,
      isWin: prize.isWin,
      timestamp: new Date().toISOString(),
      index: index
    };

    setHistory(prev => [newHistoryItem, ...prev.slice(0, 20)]);

    setStatus(prev => ({
      ...prev,
      totalAttempts: prev.totalAttempts +1,
      todayAttempts: prev.todayAttempts +1,
      wins: prize.isWin ? prev.wins + 1 : prev.wins,
      loses: !prize.isWin ? prev.loses +1 : prev.loses
    }))

    setAttemptsLeft(prev => Math.max(0, prev-1));
  }

  const handleClearHistory = () => {
    if (window.confirm('Вы уерены')){
      setHistory([]);
      setStatus({
        totalAttempts: 2,
        wins: 2,
        loses: 2,
        todayAttempts: stats.todayAttempts,
        lastResetDate: stats.lastResetDate
      });
    }
  }

  return (
    <div className='app'>
      <div className='whell-container'>
        <Wheel
        onSpinComplate={hanleSpinComplitle}
        attemptsLeft={attemptsLeft}
        isSpinning={isSpinning}
        setIsSpinning={setIsSpinning}
        showNotification={showNotification}
        />
      </div>
      <ErrorBoundary>
      <History
      history={history}
      stats={stats}
      onClearHistory={handleClearHistory}
      />
      </ErrorBoundary>
    </div>
  )
}

export default App
