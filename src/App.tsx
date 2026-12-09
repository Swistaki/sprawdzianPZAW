import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { useState } from "react";

type Guest = {
  id: number;
  name: string;
  email: string;
  phone: string;
  ticketType: string;
};

const initialGuests: Guest[] = [
  {
    id: 1,
    name: "Anna Kowalska",
    email: "anna@example.com",
    phone: "+48501123456",
    ticketType: "standard",
  },
  {
    id: 2,
    name: "Jan Nowak",
    email: "jan@example.com",
    phone: "+48602123456",
    ticketType: "vip",
  },
  {
    id: 3,
    name: "Maria Wiśniewska",
    email: "maria@example.com",
    phone: "+48603123456",
    ticketType: "student",
  },
];

function GuestItem({ name, email, phone, ticketType }: Guest) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  let badgeClass = "bg-primary";
  let ticketLabel = "Standard";
  if (ticketType === "vip") {
    badgeClass = "bg-warning text-dark";
    ticketLabel = "VIP";
  } else if (ticketType === "student") {
    badgeClass = "bg-success";
    ticketLabel = "Student";
  }

  return (
    <article className="list-group-item px-0 py-3">
      <div className="d-flex align-items-center gap-3">
        <div className="guest-avatar">{initials}</div>

        <div className="flex-grow-1">
          <div className="fw-semibold">{name}</div>
          <div className="small text-secondary">{email}</div>
          <div className="small text-secondary">{phone}</div>
        </div>

        <div className="text-end">
          <span className={`badge ${badgeClass}`}>{ticketLabel}</span>
          <div className="mt-2">
            <button
              className="btn btn-sm btn-outline-danger"
              type="button"
            >
              Usuń
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

type RegistrationFormProps = {
  guestData: {
    name: string;
    email: string;
    phoneNo: string;
    ticketType: string;
  };
  handleChange: (event: any) => void;
  validateForm: (event: any) => false | undefined;
};

function RegistrationForm ({guestData, handleChange, validateForm}: RegistrationFormProps) {

return (
  <div className="col-lg-4">
    <section className="card shadow-sm p-4">
      <h2 className="h5 fw-bold mb-3">
        Dodaj uczestnika
      </h2>

      <form onSubmit={validateForm}>

        <label htmlFor="name">
          Imię i nazwisko
        </label>
        <input
          type="text"
          placeholder="Jan Kowalski"

          onChange={handleChange}
          value={guestData.name}
          id="name"
          name="name"
        />

        <label htmlFor="email">Adres e-mail</label>
        <input
            type="text"
            value={guestData.email}
            id = "email"
            name = "email"
            onChange={handleChange}
            
        />

        <label htmlFor="phoneNo">Numer telefonu</label>
        <input
            type="text"
            value={guestData.phoneNo}
            id = "phoneNo"
            name = "phoneNo"
            onChange={handleChange}
            
        />

        <label htmlFor="ticketType">Rodzaj biletu </label>
        <select
            id="ticketType"
            name="ticketType"
            value={guestData.ticketType}    
            onChange={handleChange}
            
        >
            <option hidden>=== Wybierz opcje ===</option>
            <option value="standard">Standard</option>
            <option value="student">Student</option>
            <option value="vip">VIP</option>
            <option value="premium">Premium</option>
            <option value="speaker">Speaker</option>
        </select>

        <button
          type="submit"
          className="btn btn-primary w-100"
        >
          Dodaj uczestnika
        </button>

      </form>
    </section>
  </div>
)}

function App() {
  const [guests, setGuests] = useState<Guest[]>(initialGuests);
  const [guestData, setguestData] = useState({
        name: "",
        email: "",
        phoneNo: "",
        ticketType: "",
    });

  function handleChange(event: any) {
        const { name, value } = event.target;

        setguestData (prev => ({
            ...prev,
            [name] : value
        }));
    }

  function handleSubmit(event: any) {
    event.preventDefault();

    const newGuest: Guest = {
      id: guests.length + 1,
      name: guestData.name,
      email: guestData.email,
      phone: guestData.phoneNo,
      ticketType: guestData.ticketType,
    };

    setGuests((prev) => [...prev, newGuest]);

    setguestData({
      name: "",
      email: "",
      phoneNo: "",
      ticketType: "",
    });
  }

  function validateForm(event: any) {
      event.preventDefault();
      if (guestData.name.length < 3){
        alert("Imie nie może być puste i musi mieć conajmniej 3 znaki");
        return false;
      }
      const [imie, nazwisko] = guestData.name.split(" ");
      if (
          imie[0] === imie[0]?.toUpperCase() &&
          nazwisko[0] === nazwisko[0]?.toUpperCase()
      ) {
          
      } else {
          alert("Imie i nazwisko powinno zaczynać się na wilką litere ");
          return false;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
      if (!emailRegex.test(guestData.email)) {
          alert("Podaj poprawny adres e-mail!");
          return false;
      }
      if (guestData.phoneNo.replaceAll(" ","").length != 9) {
        alert("Numer powinien mieć 9 cyfr");
        return false;
      }
      if (guestData.ticketType.length <= 0){
        alert("Typ biletu nie został wybrany");
        return false;
      }
      if (guests.length >= 10){
        alert("Przepraszamy, wszystkie miejsca zostały już zajęte!");
        return false;
      }
      else {
          handleSubmit(event) 
      }
    }

  

  return (
    <>
      {/* <!-- NAVBAR --> */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">
            Event Guest Manager
          </span>
          <span id="authorName" className="text-white-50">
            NAZWISKO IMIĘ
          </span>
        </div>
      </nav>

      <main className="container pb-5">
        {/* <!-- HEADER --> */}
        <div className="mb-4">
          <h1 className="h3 fw-bold">Zarządzanie uczestnikami</h1>
          <p className="text-secondary">
            Zarządzaj listą gości i rejestruj nowych uczestników wydarzenia.
          </p>
        </div>


        {/* <!-- STATISTICS --> */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Zarejestrowani uczestnicy
              </div>
              <div className="display-6 fw-bold">
                {guests.length} <span className="fs-6 text-secondary">/ 10</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Wolne miejsca
              </div>
              <div className="display-6 fw-bold text-success">
                {10 - guests.length}
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Dostępność wydarzenia
              </div>
              <div className="mt-2">
                <span className="badge bg-success fs-6">
                  Rejestracja otwarta
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* <!-- REGISTRATION FORM --> */}
          <RegistrationForm
            guestData={guestData}
            handleChange={handleChange}
            validateForm={validateForm}
          />


          {/* <!-- GUEST LIST --> */}
          <div className="col-lg-8">

            <section className="card shadow-sm p-4">

              <div className="d-flex justify-content-between
                            align-items-center mb-3">

                <h2 className="h5 fw-bold mb-0">
                  Lista uczestników
                </h2>

                <span className="badge bg-primary">
                  {guests.length} uczestników
                </span>

              </div>


              {/* <!-- SEARCH AND FILTER --> */}
              {/* <div className="row g-2 mb-4">

                <div className="col-md-7">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Szukaj uczestnika..."
                  />
                </div>

                <div className="col-md-5">
                  <select className="form-select">
                    <option>Wszystkie bilety</option>
                    <option>Standard</option>
                    <option>Student</option>
                    <option>VIP</option>
                    <option>Premium</option>
                    <option>Speaker</option>
                  </select>
                </div>

              </div> */}


              {/* <!-- GUEST ITEMS --> */}
              <div className="list-group list-group-flush">
                {guests.map((guest) => (  
                  <GuestItem key={guest.id} {...guest} />
                ))}
              </div>


              {/* <!-- EMPTY STATE --> */}
              <div className="text-center text-secondary py-4 d-none">
                Brak uczestników spełniających kryteria wyszukiwania.
              </div>

            </section>

          </div>

        </div>


        {/* <!-- FOOTER --> */}
        <footer className="text-center text-secondary small mt-5">
          Event Guest Manager &copy; 2026
        </footer>

      </main>
    </>
  )
}

export default App
