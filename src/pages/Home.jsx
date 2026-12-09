import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ShieldCheck,
  Clock,
  HeartPulse,
  Stethoscope,
  Brain,
  Baby,
  Bone,
  Star,
  Phone,
  MapPin,
  CalendarDays,
  CheckCircle2,
  Menu,
  Plus,
  UserRound,
} from "lucide-react";

const STRAPI_URL = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? "http://localhost:1337" : window.location.origin)
).replace(/\/$/, "");

const serviceDefinitions = [
  {
    field: "Cardiology",
    icon: HeartPulse,
    title: "Cardiology",
    desc: "Advanced heart care and cardiovascular treatments.",
  },
  {
    field: "Neurology",
    icon: Brain,
    title: "Neurology",
    desc: "Expert diagnosis and treatment for neurological conditions.",
  },
  {
    field: "Pediatrics",
    icon: Baby,
    title: "Pediatrics",
    desc: "Specialized healthcare for infants and children.",
  },
  {
    field: "Orthopedics",
    icon: Bone,
    title: "Orthopedics",
    desc: "Complete bone, joint and muscle care.",
  },
  {
    field: "ENT",
    icon: Stethoscope,
    title: "ENT",
    desc: "Care for ear, nose and throat conditions.",
  },
];

function Home() {
  const [services, setServices] = useState([]);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [servicesError, setServicesError] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [doctorsLoading, setDoctorsLoading] = useState(true);
  const [doctorsError, setDoctorsError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadServices() {
      try {
        const response = await fetch(`${STRAPI_URL}/api/departments`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Department request failed (${response.status})`);
        }

        const result = await response.json();
        if (!Array.isArray(result.data)) {
          throw new Error("Department API returned an invalid response");
        }

        setServices(
          serviceDefinitions.flatMap((service) => {
            const title = result.data
              .map((department) => department?.[service.field])
              .find(
                (value) => typeof value === "string" && value.trim().length > 0
              )
              ?.trim();

            return title ? [{ ...service, title }] : [];
          })
        );
      } catch (error) {
        if (!controller.signal.aborted) {
          setServicesError(error.message || "Unable to load hospital services.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setServicesLoading(false);
        }
      }
    }

    loadServices();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadDoctors() {
      try {
        const response = await fetch(
          `${STRAPI_URL}/api/doctors?populate=photo`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`Doctor request failed (${response.status})`);
        }

        const result = await response.json();
        if (!Array.isArray(result.data)) {
          throw new Error("Doctor API returned an invalid response");
        }

        setDoctors(result.data);
      } catch (error) {
        if (!controller.signal.aborted) {
          setDoctorsError(error.message || "Unable to load doctors.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setDoctorsLoading(false);
        }
      }
    }

    loadDoctors();
    return () => controller.abort();
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-800">

      {/* NAVBAR */}

      <nav className="flex items-center justify-between px-6 md:px-16 py-5 border-b border-slate-100">

        <div className="flex items-center gap-3">
          <div className="bg-teal-600 p-2 rounded-xl text-white">
            <Plus size={28} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              MERCY<span className="text-teal-600">.</span>
            </h1>
            <p className="text-xs tracking-widest text-slate-500">
              HEALTHCARE CENTER
            </p>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-9 text-sm font-medium">
          <a href="#" className="text-teal-600">Home</a>
          <a href="#about" className="hover:text-teal-600">About Us</a>
          <a href="#services" className="hover:text-teal-600">Services</a>
          <a href="#doctors" className="hover:text-teal-600">Our Doctors</a>
          <a href="#contact" className="hover:text-teal-600">Contact</a>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#appointment"
            className="hidden sm:flex items-center gap-2 bg-teal-600 text-white px-6 py-3 rounded-xl hover:bg-teal-700 transition"
          >
            Book Appointment
            <ArrowUpRight size={17} />
          </a>

          <button className="lg:hidden">
            <Menu size={27} />
          </button>
        </div>

      </nav>


      {/* HERO SECTION */}

      <section className="px-6 md:px-16 py-16 md:py-24 bg-gradient-to-br from-teal-50 via-white to-blue-50">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          <div>

            <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 px-4 py-2 rounded-full text-sm font-semibold mb-7">
              <ShieldCheck size={18} />
              Trusted Healthcare Since 2005
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight text-slate-900">
              Your Health,
              <span className="text-teal-600"> Our Priority.</span>
            </h1>

            <p className="text-slate-500 text-lg leading-8 mt-7 max-w-xl">
              Experience world-class healthcare with expert doctors,
              advanced technology and compassionate care.
              Your journey to better health starts here.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">

              <a
                href="#appointment"
                className="flex items-center gap-3 bg-teal-600 text-white px-7 py-4 rounded-xl font-semibold hover:bg-teal-700 transition shadow-lg shadow-teal-100"
              >
                Book Appointment
                <ArrowUpRight size={19} />
              </a>

              <a
                href="#about"
                className="border border-slate-200 px-7 py-4 rounded-xl font-semibold hover:bg-white transition"
              >
                Explore More
              </a>

            </div>

            <div className="flex items-center gap-5 mt-12">

              <div className="flex -space-x-3">
                <img className="w-11 h-11 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100" />
                <img className="w-11 h-11 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100" />
                <img className="w-11 h-11 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=100" />
              </div>

              <div>
                <div className="flex text-yellow-500">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                </div>
                <p className="text-sm text-slate-500 mt-1">
                  Trusted by 10,000+ Patients
                </p>
              </div>

            </div>

          </div>


          {/* HERO IMAGE */}

          <div className="relative">

            <div className="rounded-[35px] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=1000"
                alt="Modern hospital"
                className="w-full h-[480px] object-cover"
              />
            </div>

            <div className="absolute -bottom-7 -left-5 md:-left-10 bg-white shadow-xl rounded-2xl p-5 flex items-center gap-4">

              <div className="bg-teal-100 p-3 rounded-xl text-teal-600">
                <Clock size={28} />
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  24/7 Emergency
                </h3>
                <p className="text-sm text-slate-500">
                  Always here for you
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* STATISTICS */}

      <section className="px-6 md:px-16 py-14">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">

          {[
            ["10K+", "Happy Patients"],
            ["150+", "Expert Doctors"],
            ["20+", "Years Experience"],
            ["24/7", "Medical Support"],
          ].map(([number, label]) => (

            <div key={label}>
              <h2 className="text-4xl font-bold text-teal-600">
                {number}
              </h2>
              <p className="text-slate-500 mt-2">{label}</p>
            </div>

          ))}

        </div>

      </section>


      {/* ABOUT */}

      <section id="about" className="px-6 md:px-16 py-20 bg-slate-50">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          <div>
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1000"
              className="rounded-3xl w-full h-[420px] object-cover"
              alt="Healthcare professionals"
            />
          </div>

          <div>

            <p className="text-teal-600 font-bold tracking-widest text-sm">
              ABOUT MERCY HOSPITAL
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-5 leading-tight">
              Dedicated To Your Health And Wellbeing
            </h2>

            <p className="text-slate-500 leading-8 mt-6">
              At Mercy Hospital, we believe everyone deserves
              exceptional healthcare. Our experienced medical team
              combines modern technology with compassionate care
              to deliver the best possible treatment.
            </p>

            <div className="space-y-4 mt-7">

              {[
                "Experienced Medical Professionals",
                "Advanced Medical Technology",
                "Patient-Centered Healthcare",
              ].map((item) => (

                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="text-teal-600" size={21} />
                  <span className="font-medium">{item}</span>
                </div>

              ))}

            </div>

            <a
              href="#services"
              className="inline-flex items-center gap-2 bg-slate-900 text-white px-7 py-4 rounded-xl mt-9 hover:bg-teal-600 transition"
            >
              Discover More
              <ArrowUpRight size={18} />
            </a>

          </div>

        </div>

      </section>


      {/* SERVICES */}

      <section id="services" className="px-6 md:px-16 py-24">

        <div className="text-center max-w-2xl mx-auto mb-14">

          <p className="text-teal-600 font-bold tracking-widest text-sm">
            OUR SERVICES
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-4">
            Healthcare Services
          </h2>

          <p className="text-slate-500 mt-5 leading-7">
            Comprehensive medical services designed to keep you
            and your family healthy.
          </p>

        </div>


        {servicesLoading ? (
          <p className="text-center text-slate-500">Loading hospital services...</p>
        ) : servicesError ? (
          <p role="alert" className="text-center text-red-600">
            {servicesError}
          </p>
        ) : services.length === 0 ? (
          <p className="text-center text-slate-500">
            No hospital services are available yet.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="group border border-slate-100 rounded-3xl p-8 hover:shadow-xl hover:-translate-y-2 transition duration-300"
                >
                  <div className="bg-teal-50 text-teal-600 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition">
                    <Icon size={32} />
                  </div>

                  <h3 className="text-xl font-bold mt-7">{service.title}</h3>

                  <p className="text-slate-500 leading-7 mt-4">{service.desc}</p>

                  <a
                    href="#appointment"
                    className="inline-flex items-center gap-2 text-teal-600 font-semibold mt-7"
                  >
                    Learn More
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              );
            })}
          </div>
        )}

      </section>


      {/* DOCTORS */}

      <section id="doctors" className="px-6 md:px-16 py-24 bg-slate-50">

        <div className="text-center mb-14">

          <p className="text-teal-600 font-bold tracking-widest text-sm">
            MEET OUR TEAM
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Our Expert Doctors
          </h2>

          <p className="text-slate-500 mt-5">
            Meet our experienced professionals dedicated to your health.
          </p>

        </div>


        {doctorsLoading ? (
          <p className="text-center text-slate-500">Loading doctors...</p>
        ) : doctorsError ? (
          <p role="alert" className="text-center text-red-600">
            {doctorsError}
          </p>
        ) : doctors.length === 0 ? (
          <p className="text-center text-slate-500">
            No doctors are available yet.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.map((doctor) => {
              const photoUrl = doctor.photo?.url
                ? new URL(doctor.photo.url, STRAPI_URL).toString()
                : null;

              return (
                <div
                  key={doctor.documentId}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition"
                >
                  {photoUrl ? (
                    <img
                      src={photoUrl}
                      alt={doctor.photo.alternativeText || doctor.name}
                      className="w-full h-80 object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-80 flex items-center justify-center bg-teal-50 text-teal-600">
                      <UserRound size={72} />
                    </div>
                  )}

                  <div className="p-7">
                    <p className="text-teal-600 text-sm font-semibold">
                      {doctor.specialty}
                    </p>

                    <h3 className="text-xl font-bold mt-2">{doctor.name}</h3>

                    {doctor.description && (
                      <p className="text-slate-500 leading-7 mt-4">
                        {doctor.description}
                      </p>
                    )}

                    <div className="flex items-center justify-between mt-6">
                      <div className="flex text-yellow-500">
                        <Star size={16} fill="currentColor" />
                        <Star size={16} fill="currentColor" />
                        <Star size={16} fill="currentColor" />
                        <Star size={16} fill="currentColor" />
                        <Star size={16} fill="currentColor" />
                      </div>

                      <a
                        href="#appointment"
                        className="text-teal-600 font-semibold text-sm"
                      >
                        Book Now →
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </section>


      {/* APPOINTMENT CTA */}

      <section id="appointment" className="px-6 md:px-16 py-24">

        <div className="bg-slate-900 rounded-[35px] p-10 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-10">

          <div className="max-w-2xl">

            <p className="text-teal-400 font-bold tracking-widest text-sm">
              YOUR HEALTH MATTERS
            </p>

            <h2 className="text-white text-4xl md:text-5xl font-bold mt-5 leading-tight">
              Take The First Step Towards Better Health.
            </h2>

            <p className="text-slate-400 mt-6 leading-7">
              Schedule your appointment with our expert medical
              professionals today.
            </p>

          </div>

          <a
            href="#contact"
            className="shrink-0 flex items-center gap-3 bg-teal-500 text-white px-8 py-5 rounded-xl font-bold hover:bg-teal-600 transition"
          >
            <CalendarDays size={21} />
            Book Appointment
            <ArrowUpRight size={20} />
          </a>

        </div>

      </section>


      {/* CONTACT */}

      <section id="contact" className="px-6 md:px-16 py-16 bg-teal-50">

        <div className="grid md:grid-cols-3 gap-10">

          <div className="flex items-center gap-4">
            <div className="bg-white p-4 rounded-xl text-teal-600">
              <Phone size={25} />
            </div>
            <div>
              <h3 className="font-bold">Call Us</h3>
              <p className="text-slate-500 text-sm">+94 11 234 5678</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-white p-4 rounded-xl text-teal-600">
              <MapPin size={25} />
            </div>
            <div>
              <h3 className="font-bold">Our Location</h3>
              <p className="text-slate-500 text-sm">Sri Lanka</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-white p-4 rounded-xl text-teal-600">
              <Clock size={25} />
            </div>
            <div>
              <h3 className="font-bold">Working Hours</h3>
              <p className="text-slate-500 text-sm">Available 24/7</p>
            </div>
          </div>

        </div>

      </section>


      {/* FOOTER */}

      <footer className="bg-slate-950 text-white px-6 md:px-16 py-12">

        <div className="flex flex-col md:flex-row justify-between gap-8">

          <div>
            <h2 className="text-3xl font-bold">
              MERCY<span className="text-teal-500">.</span>
            </h2>

            <p className="text-slate-400 mt-4 max-w-sm leading-7">
              Your Health, Our Priority. Providing quality healthcare
              with compassion and excellence.
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <div className="flex flex-col gap-3 text-slate-400 text-sm">
              <a href="#about">About Us</a>
              <a href="#services">Our Services</a>
              <a href="#doctors">Our Doctors</a>
              <a href="#contact">Contact Us</a>
            </div>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-10 pt-7 text-center text-slate-500 text-sm">
          © 2026 MERCY HOSPITAL. All Rights Reserved.
        </div>

      </footer>

    </div>
  );
}

export default Home;