import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "/img/icon.png";
import { domain } from "../store/uiStore";
import moment from "moment";
import Transactions from "../components/Transactions";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion"; // إضافة framer-motion
import toast from "react-hot-toast";

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [movements, setMovements] = useState([]);

  useEffect(() => {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    const url = domain + "api/users/me";
    axios
      .get(url, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => {
        const userData = res.data;
        setUser(userData);

        
        const savedData = localStorage.getItem(`account_${userData.email}`);
        if (savedData) {
          setMovements(JSON.parse(savedData));
        } else {
          setMovements([]);
          localStorage.setItem(`account_${userData.email}`, JSON.stringify([]));
        }
      })
      .catch(() => navigate("/"));
  }, [navigate]);

  const addMovement = (amount) => {
    const newMovement = {
      id: Date.now(), // استخدام Date.now لضمان id فريد أفضل
      type: amount > 0 ? "deposit" : "withdrawal",
      amount: Number(amount),
      date: moment().format("DD/MM/YYYY"),
    };

    const updatedMovements = [...movements, newMovement];
    setMovements(updatedMovements);
    localStorage.setItem(
      `account_${user.email}`,
      JSON.stringify(updatedMovements)
    );
  };

  // الحسابات
  const totalBalance = movements.reduce((acc, mov) => acc + mov.amount, 0);
  const totalIn = movements
    .filter((m) => m.amount > 0)
    .reduce((acc, m) => acc + m.amount, 0);
  const totalOut = Math.abs(
    movements.filter((m) => m.amount < 0).reduce((acc, m) => acc + m.amount, 0)
  );
  const interestRate = 0.012;
  const totalInterest = movements
    .filter((mov) => mov.amount > 0)
    .map((deposit) => deposit.amount * interestRate)
    .filter((int) => int >= 1)
    .reduce((acc, int) => acc + int, 0);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gray-50 p-4 md:p-8 text-gray-700 font-sans"
    >
      {/* NAVIGATION */}
      <nav className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4 px-2">
        <motion.p
          initial={{ x: -20 }}
          animate={{ x: 0 }}
          className="text-lg md:text-xl font-semibold text-center md:text-left"
        >
          Welcome back,{" "}
          <span className="text-emerald-500">{user?.username}</span>
        </motion.p>
        <img src={logo} alt="Logo" className="h-12 md:h-16 object-contain" />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            localStorage.removeItem("token");
            toast.error("Logged out successfully.");
            navigate("/");
          }}
          className="w-full md:w-auto bg-red-400 px-8 py-2 rounded-full text-white font-medium shadow-sm"
        >
          Logout
        </motion.button>
      </nav>

      {/* MAIN CONTENT */}
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white p-5 md:p-8 rounded-2xl shadow-sm border border-gray-100"
        >
          {/* BALANCE HEADER */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-2">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">
                Current Balance
              </h1>
              <p className="text-sm text-gray-400">
                As of {moment().format("L, h:mm a")}
              </p>
            </div>
            <p className="text-3xl md:text-4xl font-light text-gray-800">
              {totalBalance.toLocaleString(undefined, {
                minimumFractionDigits: 2,
              })}{" "}
              €
            </p>
          </div>

          {/* GRID LAYOUT: MOVEMENTS & ACTIONS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* MOVEMENTS LIST */}
            <div className="order-2 lg:order-1">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                Recent Movements
              </h3>
              <div className="h-[350px] md:h-[450px] overflow-y-auto pr-2 custom-scrollbar">
                {movements.length === 0 ? (
                  <p className="text-center text-gray-400 mt-10 italic">
                    No movements yet.
                  </p>
                ) : (
                  <div className="flex flex-col gap-3">
                    <AnimatePresence initial={false}>
                      {movements
                        .slice()
                        .reverse()
                        .map((el) => (
                          <motion.div
                            key={el.id}
                            initial={{ x: -10, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex justify-between items-center bg-gray-50 p-4 rounded-xl border border-gray-100 hover:shadow-md transition-shadow"
                          >
                            <div className="flex flex-col gap-1">
                              <span
                                className={`${
                                  el.amount > 0
                                    ? "text-emerald-600"
                                    : "text-red-500"
                                } text-[10px] uppercase font-bold`}
                              >
                                {el.type}
                              </span>
                              <span className="text-xs text-gray-400">
                                {el.date}
                              </span>
                            </div>
                            <span
                              className={`text-lg font-semibold ${
                                el.amount > 0
                                  ? "text-emerald-700"
                                  : "text-gray-800"
                              }`}
                            >
                              {el.amount > 0 ? "+" : ""}
                              {el.amount.toFixed(2)} €
                            </span>
                          </motion.div>
                        ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            </div>

            {/* TRANSACTIONS FORM */}
            <div className="order-1 lg:order-2">
              <div className="bg-gray-50 rounded-2xl p-2 md:p-6 sticky top-0">
                <Transactions onAddMovement={addMovement} />
              </div>
            </div>
          </div>
        </motion.div>

        {/* SUMMARY BAR */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 grid grid-cols-2 md:flex md:justify-start items-center gap-6 px-4 py-6 bg-white rounded-2xl shadow-sm border border-gray-100"
        >
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase text-gray-400">
              In
            </span>
            <span className="text-emerald-500 text-xl font-bold">
              {totalIn.toFixed(2)}€
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase text-gray-400">
              Out
            </span>
            <span className="text-red-500 text-xl font-bold">
              {totalOut.toFixed(2)}€
            </span>
          </div>
          <div className="flex flex-col col-span-2 md:col-span-1">
            <span className="text-[10px] font-bold uppercase text-gray-400">
              Interest
            </span>
            <span className="text-emerald-500 text-xl font-bold">
              {totalInterest.toFixed(2)}€
            </span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
