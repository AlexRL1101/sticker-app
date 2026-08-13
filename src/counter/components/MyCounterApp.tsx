import { useCounter } from '../hooks/useCounter';

export const MyCounterApp = () => {
    const { counter, handleAdd, handleSubtract, handleReset } = useCounter(7);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
            <h1>Counter: {counter}</h1>

            <div style={{ display: 'flex', gap: 10 }}>
                <button onClick={handleAdd}>Increment</button>
                <button onClick={handleSubtract}>Decrement</button>
                <button onClick={handleReset}>Reset</button>
            </div>
        </div>
    )
}
