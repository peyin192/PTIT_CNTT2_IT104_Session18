import React, { useReducer, useEffect, useState, ChangeEvent, FormEvent } from 'react';

type State = string[];
type Action =
  | { type: 'ADD_TODO'; payload: string }
  | { type: 'DELETE_TODO'; payload: number }
  | { type: 'SET_TODOS'; payload: string[] };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD_TODO':
      const newState = [...state, action.payload];
      localStorage.setItem('todos', JSON.stringify(newState));
      return newState;
    case 'DELETE_TODO':
      const filtered = state.filter((_, index) => index !== action.payload);
      localStorage.setItem('todos', JSON.stringify(filtered));
      return filtered;
    case 'SET_TODOS':
      return action.payload;
    default:
      return state;
  }
}

function TodoList2() {
  const [state, dispatch] = useReducer(reducer, []);
  const [input, setInput] = useState('');

  useEffect(() => {
    const storedTodos = localStorage.getItem('todos');
    if (storedTodos) {
      dispatch({ type: 'SET_TODOS', payload: JSON.parse(storedTodos) });
    }
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (input.trim() !== '') {
      dispatch({ type: 'ADD_TODO', payload: input.trim() });
      setInput('');
    }
  };

  const handleDelete = (index: number) => {
    const confirmDelete = window.confirm('Bạn có chắc chắn muốn xóa công việc này không?');
    if (confirmDelete) {
      dispatch({ type: 'DELETE_TODO', payload: index });
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '50px auto', fontFamily: 'Arial' }}>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nhập tên công việc"
          value={input}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setInput(e.target.value)}
          style={{
            width: '100%',
            padding: '10px',
            fontSize: '16px',
            borderRadius: '5px',
            border: '1px solid #ccc',
            marginBottom: '15px',
          }}
        />
      </form>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {state.map((todo, index) => (
          <li
            key={index}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: '#f9f9f9',
              padding: '10px',
              marginBottom: '8px',
              borderRadius: '4px',
            }}
          >
            <span>{todo}</span>
            <button
              onClick={() => handleDelete(index)}
              style={{
                background: '#e53935',
                color: '#fff',
                border: 'none',
                padding: '6px 12px',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              Xóa
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList2;
