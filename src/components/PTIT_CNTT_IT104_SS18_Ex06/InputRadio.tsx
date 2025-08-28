import React, { useReducer, ChangeEvent } from 'react';

type State = {
  gender: string;
};

type Action = {
  type: 'CHANGE_GENDER';
  payload: string;
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'CHANGE_GENDER':
      return { ...state, gender: action.payload };
    default:
      return state;
  }
}

function InputRadio() {
  const initialState: State = { gender: 'Nam' };
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: 'CHANGE_GENDER', payload: event.target.value });
  };

  return (
    <div style={{ margin: '20px' }}>
      <label>
        <input
          type="radio"
          name="gender"
          value="Nam"
          checked={state.gender === 'Nam'}
          onChange={handleChange}
        />
        Nam
      </label>
      <br />
      <label>
        <input
          type="radio"
          name="gender"
          value="Nữ"
          checked={state.gender === 'Nữ'}
          onChange={handleChange}
        />
        Nữ
      </label>
      <br />
      <label>
        <input
          type="radio"
          name="gender"
          value="Khác"
          checked={state.gender === 'Khác'}
          onChange={handleChange}
        />
        Khác
      </label>

      <p style={{ marginTop: '15px' }}>
        Selected gender: <b>{state.gender}</b>
      </p>
    </div>
  );
}

export default InputRadio;
