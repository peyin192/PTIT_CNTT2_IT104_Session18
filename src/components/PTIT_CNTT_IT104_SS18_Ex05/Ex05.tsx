import React, { useReducer, ChangeEvent } from 'react';

type State = {
  text: string;
};
type Action = {
  type: 'INPUT_CHANGE';
  payload: string;
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'INPUT_CHANGE':
      return { ...state, text: action.payload };
    default:
      return state;
  }
}

function InputText() {
  let [state, dispatch] = useReducer(reducer, { text: '' });
  let handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: 'INPUT_CHANGE', payload: e.target.value });
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>{state.text || 'Input change'}</h1>
      <input
        type="text"
        value={state.text}
        onChange={handleChange}
        style={{
          padding: '10px',
          fontSize: '16px',
          width: '300px',
          borderRadius: '5px',
          border: '1px solid #333',
        }}
        placeholder="Type here..."
      />
    </div>
  );
}

export default InputText;
