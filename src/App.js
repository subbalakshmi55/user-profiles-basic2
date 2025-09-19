import React, { useState, useEffect } from "react";
import UserCard from "./UserCard";
import 'bootstrap/dist/css/bootstrap.min.css';
import "./App.css";

const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Users data (with proper usernames for avatars)
  const usersData = [
    {
      id: 1,
      name: "Leanne Graham",
      username: "leanneG",
      email: "Sincere@april.biz",
      phone: "1-770-736-8031 x56442",
      website: "hildegard.org",
      company: { name: "Romaguera-Crona" },
      address: { street: "Kulas Light", city: "Gwenborough" }
    },
    {
      id: 2,
      name: "Ervin Howell",
      username: "ervinH",
      email: "Shanna@melissa.tv",
      phone: "010-692-6593 x09125",
      website: "anastasia.net",
      company: { name: "Deckow-Crist" },
      address: { street: "Victor Plains", city: "Wisokyburgh" }
    },
    {
      id: 3,
      name: "Clementine Bauch",
      username: "clementineB",
      email: "Nathan@yesenia.net",
      phone: "1-463-123-4447",
      website: "ramiro.info",
      company: { name: "Romaguera-Jacobson" },
      address: { street: "Douglas Extension", city: "McKenziehaven" }
    },
    {
      id: 4,
      name: "Patricia Lebsack",
      username: "patriciaL",
      email: "Julianne.OConner@kory.org",
      phone: "493-170-9623 x156",
      website: "kale.biz",
      company: { name: "Robel-Corkery" },
      address: { street: "Hoeger Mall", city: "South Elvis" }
    },
    {
      id: 5,
      name: "Chelsey Dietrich",
      username: "chelseyD",
      email: "Lucio_Hettinger@annie.ca",
      phone: "(254)954-1289",
      website: "demarco.info",
      company: { name: "Keebler LLC" },
      address: { street: "Skiles Walks", city: "Roscoeview" }
    },
    {
      id: 6,
      name: "Mrs. Dennis Schulist",
      username: "dennisS",
      email: "Karley_Dach@jasper.info",
      phone: "1-477-935-8478 x6430",
      website: "ola.org",
      company: { name: "Considine-Lockman" },
      address: { street: "Norberto Crossing", city: "South Christy" }
    },
    {
      id: 7,
      name: "Kurtis Weissnat",
      username: "kurtisW",
      email: "Telly.Hoeger@billy.biz",
      phone: "210.067.6132",
      website: "elvis.io",
      company: { name: "Johns Group" },
      address: { street: "Rex Trail", city: "Howemouth" }
    },
    {
      id: 8,
      name: "Nicholas Runolfsdottir V",
      username: "nicholasR",
      email: "Sherwood@rosamond.me",
      phone: "586.493.6943 x140",
      website: "jacynthe.com",
      company: { name: "Abernathy Group" },
      address: { street: "Ellsworth Summit", city: "Aliyaview" }
    },
    {
      id: 9,
      name: "Glenna Reichert",
      username: "glennaR",
      email: "Chaim_McDermott@dana.io",
      phone: "(775)976-6794 x41206",
      website: "conrad.com",
      company: { name: "Yost and Sons" },
      address: { street: "Dayna Park", city: "Bartholomebury" }
    },
    {
      id: 10,
      name: "Clementina DuBuque",
      username: "clementinaD",
      email: "Rey.Padberg@karina.biz",
      phone: "024-648-3804",
      website: "ambrose.net",
      company: { name: "Hoeger LLC" },
      address: { street: "Kattie Turnpike", city: "Lebsackbury" }
    }
  ];

  useEffect(() => {
    // Simulate API delay
    setTimeout(() => {
      setUsers(usersData);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">User Profiles</h1>
      {loading ? (
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="sr-only">Loading...</span>
          </div>
        </div>
      ) : (
        <div className="row">
          {users.map(user => (
            <div key={user.id} className="col-md-4 mb-4">
              <UserCard user={user} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default App;
