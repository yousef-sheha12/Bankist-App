import { useState } from "react";
import { domain } from "../store/uiStore";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Transactions = ({ onAddMovement }) => {
  // States لحقول الإدخال
  const [transferUser, setTransferUser] = useState("");
  const [transferAmount, setTransferAmount] = useState("");
  const [loanAmount, setLoanAmount] = useState("");
  const [closeUser, setCloseUser] = useState("");
  const [closePin, setClosePin] = useState("");

  const navigate = useNavigate();

  // 1. منطق التحويل
  const handleTransfer = (e) => {
    e.preventDefault();
    const amount = Number(transferAmount);
    if (amount > 0 && transferUser !== "") {
      onAddMovement(-amount, `Transfer to ${transferUser}`);
      setTransferAmount("");
      setTransferUser("");
    }
  };

  // 2. منطق القرض
  const handleLoan = (e) => {
    e.preventDefault();
    const amount = Number(loanAmount);
    if (amount > 0) {
      onAddMovement(amount, "Loan Request");
      setLoanAmount("");
    }
  };

  // 3. منطق إغلاق الحساب (اختياري: يمكنك ربطه بدالة logout)
  const handleClose = (e) => {
    e.preventDefault();

    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");
    const url = domain + "api/users/me";
    axios
      .get(url, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => {
        const userData = res.data;
        if (closeUser === userData.username) {
          localStorage.removeItem("token");
          sessionStorage.removeItem("token");
          toast.error("Account closed successfully.");
          navigate("/");
        } else {
          toast.error("Incorrect username or PIN.");
        }
      })
      .catch((err) => {
        console.log(err);
      });

    setCloseUser("");
    setClosePin("");
  };

  return (
    <div className="w-full flex flex-col gap-3 sm:gap-4 lg:gap-5">
      {/* Transfer money */}
      <div className="bg-yellow-400 p-4 sm:p-5 lg:p-6 rounded-xl shadow-md">
        <h3 className="font-bold mb-3 sm:mb-4 text-sm sm:text-base lg:text-lg">
          Transfer money
        </h3>
        <form
          onSubmit={handleTransfer}
          className="flex flex-col sm:flex-row gap-2"
        >
          <input
            value={transferUser}
            onChange={(e) => setTransferUser(e.target.value)}
            className="w-full rounded-lg bg-yellow-200 p-2 outline-none text-center placeholder-gray-500 text-sm sm:text-base"
            placeholder="Transfer to"
          />
          <input
            type="number"
            value={transferAmount}
            onChange={(e) => setTransferAmount(e.target.value)}
            className="w-full rounded-lg bg-yellow-200 p-2 outline-none text-center placeholder-gray-500 text-sm sm:text-base"
            placeholder="Amount"
          />
          <button
            type="submit"
            className="bg-white px-3 sm:px-4 rounded-lg hover:bg-gray-100 transition-all text-sm sm:text-base"
          >
            {" "}
            →{" "}
          </button>
        </form>
      </div>

      {/* Request loan */}
      <div className="bg-green-500 p-4 sm:p-5 lg:p-6 rounded-xl shadow-md">
        <h3 className="font-bold mb-3 sm:mb-4 text-white text-sm sm:text-base lg:text-lg">
          Request loan
        </h3>
        <form onSubmit={handleLoan} className="flex flex-col sm:flex-row gap-2">
          <input
            type="number"
            value={loanAmount}
            onChange={(e) => setLoanAmount(e.target.value)}
            className="w-full rounded-lg bg-green-200 p-2 outline-none text-center placeholder-gray-600 text-sm sm:text-base"
            placeholder="Amount"
          />
          <button
            type="submit"
            className="bg-white px-3 sm:px-4 rounded-lg hover:bg-gray-100 transition-all text-sm sm:text-base"
          >
            {" "}
            →{" "}
          </button>
        </form>
      </div>

      {/* Close account */}
      <div className="bg-red-500 p-4 sm:p-5 lg:p-6 rounded-xl shadow-md">
        <h3 className="font-bold mb-3 sm:mb-4 text-white text-sm sm:text-base lg:text-lg">
          Close account
        </h3>
        <form
          onSubmit={handleClose}
          className="flex flex-col sm:flex-row gap-2"
        >
          <input
            value={closeUser}
            onChange={(e) => setCloseUser(e.target.value)}
            className="w-full rounded-lg bg-red-200 p-2 outline-none text-center placeholder-gray-200 text-sm sm:text-base"
            placeholder="Confirm user"
          />
          <input
            type="password"
            value={closePin}
            onChange={(e) => setClosePin(e.target.value)}
            className="w-full rounded-lg bg-red-200 p-2 outline-none text-center placeholder-gray-200 text-sm sm:text-base"
            placeholder="Confirm PIN"
          />
          <button
            type="submit"
            className="bg-white px-3 sm:px-4 rounded-lg hover:bg-gray-100 transition-all text-sm sm:text-base"
          >
            {" "}
            →{" "}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Transactions;
