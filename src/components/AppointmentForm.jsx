function AppointmentForm() {
  function handleSubmit(e) {
    e.preventDefault();
    alert("Appointment Booked!");
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <h3>Book Appointment</h3>

      <input type="text" placeholder="Your Name" required />
      <input type="date" required />
      <button type="submit">Book</button>
    </form>
  );
}

export default AppointmentForm;
