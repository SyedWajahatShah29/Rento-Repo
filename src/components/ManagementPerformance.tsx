import React, { useState, useEffect } from "react";
import MPImage from "../assets/management-performance.webp";
type ManagementPerformanceProps = {
  title: String;
};

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: Address;
  phone: string;
  website: string;
  company: Company;
}

export interface Address {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: Geo;
}

export interface Geo {
  lat: string;
  lng: string;
}

export interface Company {
  name: string;
  catchPhrase: string;
  bs: string;
}

const useUserThree = () => {
  const [data, setData] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/usersmnaj")
      .then((response) => {
        if (response.ok) {
          return response.json();
        }
        throw new Error(response.statusText || response.status + ' Error Occured')
      })
      .then((response) => {
        setData(response);
      })
      .catch((error) => {
        setError(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return [data, loading, error] as const;
};

const Three = () => {
  const [three, loading, error] = useUserThree();

  if (loading) {
    return <h2>⏳ Loading...</h2>;
  }

  if (error) {
    return <h2>{error.message}</h2>;
  }

  return (
    <ul>
      {three.map((p) => (
        <li>
          {p.id} &nbsp; &nbsp; &nbsp;
          {p.name} &nbsp; &nbsp; &nbsp;
          {p.email} &nbsp; &nbsp;
        </li>
      ))}
    </ul>
  );
};

// const useUserTwo = () => {
//   const [two, setTwo] = useState<User[]>([]);
//   const [loading, setLoading] = useState(true);
//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then((res) => res.json())
//       .then((data) => {
//         setTwo(data);
//         setLoading(false);
//       });
//   }, []);

//   return [two, loading] as const;
// };

// const NewComponent = () => {
//   const [users, loading] = useUserTwo();

//   if (loading) {
//     return <h2>⏳ Loading...</h2>; // loader show jab tak data load horaha hai
//   }

//   return (
//     <ul>
//       {users.map((u) => (
//         <li>
//           {u.name} &nbsp; &nbsp;
//           {u.address.city} &nbsp; &nbsp;
//           {u.phone} &nbsp; &nbsp;
//         </li>
//       ))}
//     </ul>
//   );
// };

// export const useUser = () => {
//   const [userOne, setUserOne] = useState<User[]>([]);

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then((response) => response.json())
//       .then((data) => setUserOne(data));
//   }, []);

//   return userOne;
// };

// const Users = () => {
//   const usersss = useUser();

//   return (
//     <ul>
//       {usersss.map((u) => (
//         <li>
//           {u.name} &nbsp;
//           {u.phone} &nbsp;
//           {u.address.city} &nbsp;
//           {u.email}
//         </li>
//       ))}
//     </ul>
//   );
// };

// export const useAlert = () => {
//   useEffect(() => {
//     alert("welcome to my page!");
//   }, []);
// };

export const useAlert = () => {
  useEffect(() => {
    alert("hello");
  }, []);
};

const ManagementPerformance = (props: ManagementPerformanceProps) => {
  const [show, setShow] = useState(false);
  setTimeout(() => {
    setShow(true);
  }, 3000);

  return (
    <>
      <section className="management-performance">
        <div className="container-fluid">
          <div className="mp-heading">{props.title}</div>
          <div className="mp-image">
            <img src={MPImage} alt="mp-banner" />
          </div>
        </div>
      </section>

      {show ? <Three /> : null}
    </>
  );
};

export default ManagementPerformance;
