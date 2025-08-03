import React, { useState } from "react";
import { IoMdMenu } from "react-icons/io";
import { motion } from "framer-motion";
import { FaUserGraduate, FaChalkboardTeacher, FaRegNewspaper } from 'react-icons/fa';
import { LuBookOpen, LuHourglass, LuAward } from 'react-icons/lu';

// This is an animation utility function to create a fade-up effect.
export const FadeUp = (delay) => {
  return {
    initial: { opacity: 0, y: 50 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        duration: 0.6,
        delay: delay,
        ease: "easeInOut",
      },
    },
  };
};

// --- START: COURSES PAGE COMPONENT ---
// This component renders the content for the Courses page.
const Courses = () => {
  return (
    <>
      {/* COURSES LISTING SECTION */}
      <section className="py-20 bg-white min-h-screen">
        <div className="container mx-auto px-4 text-center space-y-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800">
            Popular Courses
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {["React Basics", "Advanced Java", "Data Structures"].map(
              (course, idx) => (
                <motion.div
                  key={idx}
                  variants={FadeUp(0.2 * idx)}
                  initial="initial"
                  animate="animate"
                  className="p-6 bg-gray-100 rounded-2xl shadow-lg hover:shadow-2xl transition"
                >
                  <h3 className="text-xl font-semibold text-sky-600 mb-3">
                    {course}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Learn {course} step by step with interactive lessons and
                    hands‑on projects.
                  </p>
                  <button className="px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition">
                    Enroll Now
                  </button>
                </motion.div>
              )
            )}
          </div>
        </div>
      </section>

      {/* PROGRESS TRACKING SECTION */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 items-center gap-12">
          <motion.div
            variants={FadeUp(0.2)}
            initial="initial"
            animate="animate"
            className="space-y-6"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800">
              Track Your Progress
            </h2>
            <p className="text-gray-600">
              Monitor completed lessons, achievements, and certificates in your
              personalized dashboard.
            </p>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li>Interactive progress bars</li>
              <li>Certificate of completion</li>
              <li>Weekly learning goals</li>
            </ul>
          </motion.div>

          <motion.div
            variants={FadeUp(0.4)}
            initial="initial"
            animate="animate"
            className="bg-white p-6 rounded-2xl shadow-xl"
          >
            <h3 className="text-lg font-semibold text-sky-600 mb-4">
              Your Learning Progress
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-gray-700">React Basics</p>
                <div className="w-full bg-gray-200 h-3 rounded-full">
                  <div className="bg-sky-600 h-3 rounded-full w-[70%]"></div>
                </div>
              </div>
              <div>
                <p className="text-gray-700">Advanced Java</p>
                <div className="w-full bg-gray-200 h-3 rounded-full">
                  <div className="bg-indigo-500 h-3 rounded-full w-[40%]"></div>
                </div>
              </div>
              <div>
                <p className="text-gray-700">Data Structures</p>
                <div className="w-full bg-gray-200 h-3 rounded-full">
                  <div className="bg-green-500 h-3 rounded-full w-[85%]"></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};
// --- END: COURSES PAGE COMPONENT ---


// --- START: NAVBAR COMPONENT ---
const Navbar = ({ onNavigate, currentPage }) => {
  const NavbarMenu = [
    { id: 1, title: "Home", path: "/" },
    // The path for "Courses" is changed to be consistent with App's routing logic.
    { id: 2, title: "Courses", path: "/courses" },
    { id: 3, title: "Pricing", path: "/pricing" },
    { id: 4, title: "About Us", path: "/about" },
    { id: 5, title: "Dashboard", path: "/dashboard" },
  ];

  const isActive = (path) => currentPage === path;

  return (
    <nav className="relative z-20 bg-white shadow-md">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        className="container mx-auto px-4 py-5 flex justify-between items-center"
      >
        {/* Logo section */}
        <div>
          <h1 className="font-extrabold text-2xl text-sky-600">E‑Learning Hub</h1>
        </div>

        {/* Menu section */}
        <div className="hidden lg:block">
          <ul className="flex items-center gap-6 font-medium">
            {NavbarMenu.map((menu) => (
              <li key={menu.id}>
                <a
                  href={menu.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(menu.path);
                  }}
                  className={`inline-block py-2 px-3 hover:text-sky-600 relative group transition ${
                    isActive(menu.path) ? "text-sky-600" : "text-gray-800"
                  }`}
                >
                  <div className={`w-2 h-2 bg-sky-600 absolute mt-4 rounded-full left-1/2 -translate-x-1/2 top-1/2 bottom-0 hidden ${isActive(menu.path) ? 'block' : 'group-hover:block'}`}></div>
                  {menu.title}
                </a>
              </li>
            ))}
            <button className="ml-4 px-5 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition">
              Sign In
            </button>
            <button className="ml-2 px-5 py-2 border-2 border-sky-600 text-sky-600 rounded-lg hover:bg-sky-600 hover:text-white transition">
              Sign Up
            </button>
          </ul>
        </div>

        {/* Mobile Hamburger menu section */}
        <div className="lg:hidden">
          <IoMdMenu className="text-4xl cursor-pointer text-sky-600" />
        </div>
      </motion.div>
    </nav>
  );
};
// --- END: NAVBAR COMPONENT ---

// --- START: NEW HOME PAGE COMPONENTS ---
const Hero = ({ onNavigate }) => (
  <section className="bg-sky-50 py-20 min-h-[50vh] flex items-center">
    <div className="container mx-auto px-4 text-center space-y-8">
      <motion.h1
        variants={FadeUp(0.1)}
        initial="initial"
        animate="animate"
        className="text-5xl lg:text-6xl font-extrabold text-gray-800"
      >
        Your Journey to Knowledge Starts Here
      </motion.h1>
      <motion.p
        variants={FadeUp(0.3)}
        initial="initial"
        animate="animate"
        className="text-xl text-gray-600 max-w-3xl mx-auto"
      >
        Explore a wide range of courses and start learning new skills at your own pace.
      </motion.p>
      <motion.button
        variants={FadeUp(0.5)}
        initial="initial"
        animate="animate"
        onClick={() => onNavigate('/courses')}
        className="px-8 py-3 bg-sky-600 text-white rounded-full font-semibold text-lg hover:bg-sky-700 transition transform hover:scale-105 shadow-lg"
      >
        Explore Courses
      </motion.button>
    </div>
  </section>
);

const Services = () => (
  <section className="py-20 text-center bg-white">
    <div className="container mx-auto px-4 space-y-12">
      <motion.h2
        variants={FadeUp(0.1)}
        initial="initial"
        animate="animate"
        className="text-3xl lg:text-4xl font-bold text-gray-800"
      >
        What We Offer
      </motion.h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div
          variants={FadeUp(0.3)}
          initial="initial"
          animate="animate"
          className="p-6 bg-gray-100 rounded-2xl shadow-md text-center"
        >
          <FaUserGraduate className="text-6xl text-sky-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Expert Instructors</h3>
          <p className="text-gray-600">
            Learn from industry professionals with real-world experience.
          </p>
        </motion.div>
        <motion.div
          variants={FadeUp(0.5)}
          initial="initial"
          animate="animate"
          className="p-6 bg-gray-100 rounded-2xl shadow-md text-center"
        >
          <FaChalkboardTeacher className="text-6xl text-sky-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Interactive Lessons</h3>
          <p className="text-gray-600">
            Engage with hands-on projects and quizzes for effective learning.
          </p>
        </motion.div>
        <motion.div
          variants={FadeUp(0.7)}
          initial="initial"
          animate="animate"
          className="p-6 bg-gray-100 rounded-2xl shadow-md text-center"
        >
          <FaRegNewspaper className="text-6xl text-sky-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Flexible Learning</h3>
          <p className="text-gray-600">
            Study anytime, anywhere, on any device at your own pace.
          </p>
        </motion.div>
      </div>
    </div>
  </section>
);

const SubscribeBanner = () => (
  <section className="py-20 bg-sky-600 text-white">
    <div className="container mx-auto px-4 text-center space-y-6">
      <motion.h2
        variants={FadeUp(0.1)}
        initial="initial"
        animate="animate"
        className="text-3xl lg:text-4xl font-bold"
      >
        Ready to Start Learning?
      </motion.h2>
      <motion.p
        variants={FadeUp(0.3)}
        initial="initial"
        animate="animate"
        className="text-lg max-w-2xl mx-auto"
      >
        Join thousands of students and unlock your full potential with our premium courses.
      </motion.p>
      <motion.button
        variants={FadeUp(0.5)}
        initial="initial"
        animate="animate"
        className="px-8 py-3 bg-white text-sky-600 rounded-full font-semibold text-lg hover:bg-gray-100 transition shadow-lg"
      >
        Sign Up Now
      </motion.button>
    </div>
  </section>
);

const HomePage = ({ onNavigate }) => (
  <main className="overflow-x-hidden bg-white text-dark">
    <Hero onNavigate={onNavigate} />
    <Services />
    <SubscribeBanner />
  </main>
);
// --- END: NEW HOME PAGE COMPONENTS ---


// This component renders the dedicated Courses page.
const CoursesPage = () => <Courses />;

// --- START: NEW PAGES ---

// This component renders the detailed Pricing page.
const PricingPage = () => {
  const pricingPlans = [
    {
      name: "Basic",
      price: "Free",
      features: [
        "Access to a limited number of courses",
        "Community support",
        "Basic progress tracking",
      ],
      cta: "Start Learning",
    },
    {
      name: "Premium",
      price: "$19/month",
      features: [
        "Unlimited access to all courses",
        "Premium support",
        "Personalized learning path",
        "Downloadable course materials",
      ],
      cta: "Get Started",
      isHighlighted: true,
    },
    {
      name: "Enterprise",
      price: "Contact Us",
      features: [
        "Customized courses for teams",
        "Dedicated account manager",
        "Advanced analytics and reporting",
        "Single Sign-On (SSO)",
      ],
      cta: "Request a Demo",
    },
  ];

  return (
    <section className="py-20 bg-white min-h-screen">
      <div className="container mx-auto px-4 text-center space-y-12">
        <motion.div variants={FadeUp(0.1)} initial="initial" animate="animate">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mt-4">
            Find the perfect plan for you or your team.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {pricingPlans.map((plan, idx) => (
            <motion.div
              key={idx}
              variants={FadeUp(0.2 * idx + 0.2)}
              initial="initial"
              animate="animate"
              className={`p-8 rounded-2xl shadow-lg transition transform hover:scale-105
                ${plan.isHighlighted ? "bg-sky-600 text-white" : "bg-gray-100 text-gray-800"}`}
            >
              <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
              <p className="text-4xl font-extrabold mb-4">
                {plan.price}
                {plan.price !== "Free" && plan.price !== "Contact Us" && (
                  <span className="text-lg font-normal"> / month</span>
                )}
              </p>
              <ul className="mb-6 space-y-3">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center justify-center">
                    <span className="mr-2">✓</span> {feature}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-lg font-semibold transition
                  ${plan.isHighlighted
                    ? "bg-white text-sky-600 hover:bg-gray-100"
                    : "bg-sky-600 text-white hover:bg-sky-700"}`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};


// This component renders the detailed About Us page.
const AboutUsPage = () => {
  return (
    <section className="py-20 bg-white min-h-screen">
      <div className="container mx-auto px-4 space-y-20">
        <motion.div
          variants={FadeUp(0.1)}
          initial="initial"
          animate="animate"
          className="text-center space-y-6"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800">
            About E-Learning Hub
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our mission is to make high-quality education accessible to everyone, everywhere.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">
          <motion.div variants={FadeUp(0.3)} initial="initial" animate="animate">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h3>
            <p className="text-gray-600 text-lg">
              We believe in the power of knowledge to transform lives. Our platform offers a curated
              selection of courses taught by industry experts, designed to give you the skills you need
              to succeed in today's fast-paced world.
            </p>
          </motion.div>
          <motion.div variants={FadeUp(0.5)} initial="initial" animate="animate">
            <img
              src="https://placehold.co/600x400/C8E6C9/388E3C?text=Our+Mission"
              alt="Our Mission"
              className="rounded-2xl shadow-xl w-full h-auto"
            />
          </motion.div>
        </div>

        <div className="text-center space-y-12">
          <motion.h3
            variants={FadeUp(0.6)}
            initial="initial"
            animate="animate"
            className="text-3xl font-bold text-gray-800"
          >
            Meet Our Team
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Jane Doe", role: "CEO & Founder", bio: "Jane is a visionary leader with a passion for educational technology." },
              { name: "John Smith", role: "Lead Instructor", bio: "John has over 15 years of experience teaching software development." },
              { name: "Emily White", role: "Head of Content", bio: "Emily ensures all our courses are top-notch and engaging for students." },
            ].map((member, idx) => (
              <motion.div
                key={idx}
                variants={FadeUp(0.7 + 0.2 * idx)}
                initial="initial"
                animate="animate"
                className="p-6 bg-gray-100 rounded-2xl shadow-lg"
              >
                <img
                  src={`https://placehold.co/150x150/90CAF9/0D47A1?text=${member.name.split(' ')[0]}`}
                  alt={member.name}
                  className="rounded-full mx-auto mb-4"
                />
                <h4 className="text-xl font-semibold text-sky-600">{member.name}</h4>
                <p className="text-gray-500 mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
// --- END: NEW PAGES ---

// --- START: NEW DASHBOARD PAGE COMPONENT ---
const DashboardPage = () => {
  // Mock data for the dashboard
  const userStats = {
    completedCourses: 3,
    totalHours: 45,
    certificates: 1,
  };

  const enrolledCourses = [
    { title: "React Basics", progress: 70 },
    { title: "Advanced Java", progress: 40 },
    { title: "Data Structures", progress: 85 },
    { title: "Python for Data Science", progress: 10 },
  ];

  return (
    <section className="py-20 bg-gray-100 min-h-screen">
      <div className="container mx-auto px-4 space-y-12">
        <motion.div variants={FadeUp(0.1)} initial="initial" animate="animate">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800">
            Welcome, John Doe!
          </h2>
          <p className="text-lg text-gray-600 mt-2">
            Here's a quick look at your learning journey.
          </p>
        </motion.div>

        {/* Quick Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            variants={FadeUp(0.3)}
            initial="initial"
            animate="animate"
            className="p-6 bg-white rounded-2xl shadow-lg text-center"
          >
            <LuBookOpen className="text-6xl text-sky-600 mx-auto mb-4" />
            <p className="text-4xl font-bold text-gray-800">{userStats.completedCourses}</p>
            <p className="text-gray-600 mt-2">Courses Completed</p>
          </motion.div>
          <motion.div
            variants={FadeUp(0.5)}
            initial="initial"
            animate="animate"
            className="p-6 bg-white rounded-2xl shadow-lg text-center"
          >
            <LuHourglass className="text-6xl text-sky-600 mx-auto mb-4" />
            <p className="text-4xl font-bold text-gray-800">{userStats.totalHours}</p>
            <p className="text-gray-600 mt-2">Total Hours Spent</p>
          </motion.div>
          <motion.div
            variants={FadeUp(0.7)}
            initial="initial"
            animate="animate"
            className="p-6 bg-white rounded-2xl shadow-lg text-center"
          >
            <LuAward className="text-6xl text-sky-600 mx-auto mb-4" />
            <p className="text-4xl font-bold text-gray-800">{userStats.certificates}</p>
            <p className="text-gray-600 mt-2">Certificates Earned</p>
          </motion.div>
        </div>

        {/* My Courses Section */}
        <motion.div
          variants={FadeUp(0.9)}
          initial="initial"
          animate="animate"
          className="bg-white p-8 rounded-2xl shadow-lg"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-6">My Courses</h3>
          <div className="space-y-6">
            {enrolledCourses.map((course, idx) => (
              <div key={idx} className="flex items-center space-x-4">
                <div className="flex-grow">
                  <p className="font-semibold text-gray-700">{course.title}</p>
                  <div className="w-full bg-gray-200 h-3 rounded-full mt-2">
                    <div
                      className="h-3 rounded-full bg-sky-600"
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                </div>
                <button className="px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition">
                  Continue
                </button>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
// --- END: NEW DASHBOARD PAGE COMPONENT ---


const NotFoundPage = () => <div className="min-h-screen text-center py-20 text-4xl text-gray-800">404 - Page Not Found</div>;
const Footer = () => (
  <footer className="bg-gray-800 text-white py-10">
    <div className="container mx-auto px-4 text-center">
      <p>© 2025 E-Learning Hub. All rights reserved.</p>
    </div>
  </footer>
);

// The main App component with the routing logic.
const App = () => {
  // Use state to manage the current page path.
  const [currentPage, setCurrentPage] = useState(window.location.pathname);

  // Function to handle navigation.
  const handleNavigate = (path) => {
    setCurrentPage(path);
    // This updates the URL in the browser without a full page reload.
    window.history.pushState({}, "", path);
  };

  // Function to render the correct page component based on the current path.
  const renderPage = () => {
    switch (currentPage) {
      case "/":
        return <HomePage onNavigate={handleNavigate} />;
      case "/courses":
        return <CoursesPage />;
      case "/pricing":
        return <PricingPage />;
      case "/about":
        return <AboutUsPage />;
      case "/dashboard":
        return <DashboardPage />;
      default:
        return <NotFoundPage />;
    }
  };

  return (
    <>
      <Navbar onNavigate={handleNavigate} currentPage={currentPage} />
      {renderPage()}
      <Footer />
    </>
  );
};

export default App;
