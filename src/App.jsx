import { useState } from "react";
import doctors from "./data";
import DoctorCard from "./components/DoctorCard";
import SearchBar from "./components/SearchBar";
import AppointmentForm from "./components/AppointmentForm";

function App() {
  const [search, setSearch] = useState("");

  const filteredDoctors = doctors.filter((doc) =>
    doc.specialty.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Healthcare Doctor Listing</h1>

      <SearchBar search={search} setSearch={setSearch} />

      <div className="doctor-list">
        {filteredDoctors.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>

      <AppointmentForm />
    </div>
  );
}

export default App;
