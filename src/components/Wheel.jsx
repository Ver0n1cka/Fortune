import { useState, useRef } from "react";
import './../styles/App.scss'

const prizes = [
  {
    text: "Скидка 10%",
    color: "hsl(197 30% 43%)",
    isWin: true
  },
  { 
    text: "Дизайн в подарок",
    color: "hsl(173 58% 39%)",
    isWin: true
  },
  { 
    text: "Второй сайт бесплатно",
    color: "hsl(43 74% 66%)",
    isWin: true
  },
  {
    text: "Скидка 50%",
    color: "hsl(27 87% 67%)",
    isWin: true
  },
  {
    text: "Блог в подарок",
    color: "hsl(12 76% 61%)",
    isWin: true
  },
  {
    text: "Скидок нет",
    color: "hsl(350 60% 52%)",
    isWin: false
  },
  {
    text: "Таргет в подарок",
    color: "hsl(91 43% 54%)",
    isWin: true
  },
  {
    text: "Скидка 30% на всё",
    color: "hsl(140 36% 74%)",
    isWin: true
  }
];


const Wheel = ({onSpinComplate, attemptsLeft, isSpinning, setIsSpinning}) => {
    const [cn, setCn] = useState("none");
    const spinnerRef = useRef(null);//колесо
    const tickerRef = useRef(null);//стрелка
    const [rotation, setRotation] = useState(0);//текущий угол поворота
    const [currentSlince, SetCurrentSlice] = useState(0);//сектор под язычком???
    const tickerAmniRef = useRef(null);//остановка анимации
    const [selectedPrize, setSelectedPrize] = useState(null);//индекс приза???
    const prizeSlise = 360 / prizes.length;//угол 1 сектора
    const prizeOffset = Math.floor(180/prizes.length)//угол текста
    const createPriseNodes = () =>{//показ призов
        return prizes.map(({ text, color}, i) => {
            const rotation = ((prizeSlise * i) * -1) - prizeOffset;
            return(
                <li
                key = {i}
                className={`prize ${selectedPrize === i? 'selected' : ''}`}
                style={{
                    '--rotate': `${rotation}deg`,
                    '--color' : color
                }}>
                    <span className="text">{text}</span>
                </li>
            )
        })
    }
    const createConicGradient = () => {
        const gradient = prizes
        .map(({color}, i) =>
        `${color} 0 ${(100/prizes.length) * (prizes.length - i)} %`)
        .reverse()
        .join(',');
        return{
            background: `conic-gradient(from - 90deg, ${gradient})`
        };
    };
    const spinertia = (min, max) => {
        min = Math.ceil(min);
        max = Math.floor(max);
        return Math.floor(Math.random() * (max-min+1)) +min;
    }
    const runTickerAnimation = () =>{
        const spinnerStyles = window.getComputedStyle(spinnerRef.current);
        const values = spinnerStyles.transform
        .split('(')[1]
        .split(')')[0]
        .split(',');
        const a = values[0];
        const b = values[1];
        let rad = Math.atan2(b,a);
        if(rad<0) rad += (2*Math.PI);
        const angle = Math.round(rad * (180 / Math.PI));
        const slice = Math.floor(angle / prizeSlise);
        if(currentSlince !== slice){
            tickerRef.current.style.animation = 'none';
            setTimeout(() => {
                tickerRef.current.style.animation = null;
            }, 3);
            SetCurrentSlice(slice)
        }
        tickerAmniRef.current = requestAnimationFrame(runTickerAnimation);
    }
    const selectPrize = (finalRotation) => {
        const selected = Math.floor(finalRotation / prizeSlise) % prizes.length;
        setSelectedPrize(selected);
        return selected;
    }
    const handleSpin = () => {
        if (attemptsLeft <= 0){
            
            setCn("nolpopitok");
            setTimeout(() => {
                setCn("none");
            }, 7900);
            return
        }
        if(isSpinning) return
        setIsSpinning(true);
        setSelectedPrize(null);
        const spinRotation = Math.floor(Math.random() * 360 + spinertia(2000, 5000));
        setRotation(spinRotation);
        spinnerRef.current.style.transform = `rotate(${spinRotation}deg)`;
        tickerRef.current.style.animation = 'none';
        runTickerAnimation();
        setTimeout(() => {
            if(tickerAmniRef.current){
                cancelAnimationFrame(tickerAmniRef.current);
            }
            const finalRotation = spinRotation % 360;
            const selectedIndex = selectPrize(finalRotation);
            setRotation(finalRotation);
            setIsSpinning(false);
            if (onSpinComplate){
                onSpinComplate(prizes[selectedIndex], selectedIndex);
            }
            spinnerRef.current.style.transition = "none";
            spinnerRef.current.style.transform = `rotate(${finalRotation}deg)`
            setTimeout(() => {
                spinnerRef.current.style.transition = 'transform 8s cubic-bezier(0.1, -0.01, 0, 1)';
            }, 10)
        }, 8000)
    };



    return (
        <div className="deal-wheel">
            <div className={cn}> больше оно не будет крутиться</div>
            <div ref={spinnerRef}
            className={`spinner ${isSpinning ? 'is-spinning' : ''}`}
            style={createConicGradient()}>
                {createPriseNodes()}
            </div>
            <div ref={tickerRef} className="ticker"></div>
            <button
            className="btn-spin"
            onClick={handleSpin}
            // disabled={attemptsLeft==0 ? 'disabled' : ''}
            >
                {isSpinning ? 'Крутится...' : `Испытай Удачу (осталось: ${attemptsLeft})`}
            </button>
        </div>
     );
}

 
export default Wheel;