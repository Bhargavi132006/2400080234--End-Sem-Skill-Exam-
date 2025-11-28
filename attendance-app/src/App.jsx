import React, { useReducer } from "react";
import "./App.css"; // (Optional for styling)

const students = [
  { id: 1, name: "Rahul", status:"" },
  { id: 2, name: "Ramya", status:"" }
];

function reducer(state, action){
  return state.map(s =>
    s.id === action.id ? { ...s, status:action.type } : s
  );
}

export default function App(){
  const [data, dispatch] = useReducer(reducer, students);

  return(
    <div className="container">
      <h2>Attendance Sheet</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {data.map(s=>(
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.status || "Not Marked"}</td>
              <td>
                <button onClick={()=>dispatch({type:"Present", id:s.id})}>Present</button>
                <button onClick={()=>dispatch({type:"Absent", id:s.id})}>Absent</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
