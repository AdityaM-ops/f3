$npx create-react-app program3

src/
 ├─ index.js
 └─ ResumeCreate/
     ├─ Education.js
     ├─ Resume_Header.js
     └─ Resume_Person_Info.js

/src/ResumeCreate/     Education.js
import React from "react";

class EdRow extends React.Component {
  render() {
    const { id, name, place, stddeg, grade } = this.props;
    return (
      <tr>
        <td>{id}</td><td>{name}</td><td>{place}</td>
        <td>{stddeg}</td><td>{grade}</td>
      </tr>
    );
  }
}

class EdTable extends React.Component {
  render() {
    const data = [
      { id: 1, name: "NPS", place: "Bengaluru", stddeg: "10th", grade: "A+" },
      { id: 2, name: "IISc", place: "Bengaluru", stddeg: "UG", grade: "9.8" }
    ];

    return (
      <table>
        <tr>
          <th>id</th><th>name</th><th>place</th><th>education</th><th>grade</th>
        </tr>
        <tbody>
          {data.map(e => <EdRow key={e.id} {...e} />)}
        </tbody>
      </table>
    );
  }
}

class Education extends React.Component {
  render() {
    return <EdTable />;
  }
}

export default Education;



Resume_Header.js
import React from "react";
class Resume_Header extends React.Component {
  render() {
    return <h1>Resume Details</h1>;
  }
}
export default Resume_Header;




Resume_Person_Info.js
import React from "react";
class Resume_Person_Info extends React.Component {
  render() {
    return (
      <div>
        Name: <p>Rahul</p>
        Address: <p>punjab</p>
        Phone: <p>1239819830</p>
        Email: <p>pahul@rvce.edu.in</p>
      </div>
    );
  }
}
export default Resume_Person_Info;



index.js
import React from "react";
import ReactDOM from "react-dom/client";
import Resume_Header from "./ResumeCreate/Resume_Header";
import Resume_Person_Info from "./ResumeCreate/Resume_Person_Info";
import Education from "./ResumeCreate/Education";

ReactDOM.createRoot(document.getElementById("root")).render(
  <>
    <Resume_Header />
    <Resume_Person_Info />
    <Education />
  </>
);

npm start




