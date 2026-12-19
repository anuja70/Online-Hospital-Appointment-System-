
function App() {
  return (
    <>
      {/* Navbar */}
      <nav className="bg-white shadow-sm px-8 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-teal-700">
          AnujaCare
        </h1>

        <div className="flex items-center gap-8 text-slate-700">
          <a href="#" className="hover:text-teal-600">Home</a>
          <a href="#" className="hover:text-teal-600">Doctors</a>
          <a href="#" className="hover:text-teal-600">Departments</a>
          <a href="#" className="hover:text-teal-600">Services</a>
          <a href="#" className="hover:text-teal-600">About</a>
          <a href="#" className="hover:text-teal-600">Contact</a>
        </div>

        <div className="flex items-center gap-4">
          <button className="text-teal-700 font-medium">
            Login
          </button>

          <button className="bg-teal-700 text-white px-5 py-2.5 rounded-lg hover:bg-teal-800">
            Book Appointment
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-teal-50 px-10 py-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          <div>
            <p className="text-teal-700 font-semibold mb-4">
              WELCOME TO ANUJACARE
            </p>

            <h1 className="text-5xl font-bold text-slate-800 leading-tight">
              Your Health,
              <span className="text-teal-700"> Our Priority.</span>
            </h1>

            <p className="text-slate-600 mt-6 text-lg">
              Get quality healthcare with trusted doctors.
              Book your appointment easily with AnujaCare.
            </p>

            <div className="flex gap-4 mt-8">
              <button className="bg-teal-700 text-white px-6 py-3 rounded-lg hover:bg-teal-800">
                Book Appointment
              </button>

              <button className="border border-teal-700 text-teal-700 px-6 py-3 rounded-lg hover:bg-teal-100">
                Find a Doctor
              </button>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800"
              alt="Doctor"
              className="w-full h-[420px] object-cover rounded-2xl shadow-lg"
            />
          </div>

        </div>
      </section>

      {/* Statistics Section */}
      <section className="bg-white py-12 px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

          <div>
            <h2 className="text-3xl font-bold text-teal-700">50+</h2>
            <p className="text-slate-600 mt-2">Expert Doctors</p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-teal-700">10K+</h2>
            <p className="text-slate-600 mt-2">Happy Patients</p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-teal-700">15+</h2>
            <p className="text-slate-600 mt-2">Departments</p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-teal-700">10+</h2>
            <p className="text-slate-600 mt-2">Years Experience</p>
          </div>

        </div>
      </section>

    </>
  );
}

export default App;
