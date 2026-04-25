// import { getDatabase, ref, set } from "firebase/database";
import { App } from "./firebase";

// const db = getDatabase(app);
function App() {
  // const putdata = () => {
  //   set(ref(db, "/users/shhubhu"), {
  //     id: 207,
  //     name: "shubham",
  //     age: 44,
  //   });
  // };

  return (
    <div className="App">
      <h1> Hello World </h1>
      <button onClick={putdata}>putdata</button>
    </div>
  );
}
export default App;
