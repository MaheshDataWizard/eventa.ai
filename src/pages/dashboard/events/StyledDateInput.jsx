import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useState } from "react";

const StyledDateInput = () => {
  const [date, setDate] = useState(null);

  return (
    <DatePicker
      selected={date}
      onChange={setDate}
      placeholderText="Select event date"
      minDate={new Date()} // ❌ Disable past dates

      // Input Styling
      className="
        w-full px-4 py-2 rounded-xl border 
        bg-white dark:bg-gray-800 dark:text-white 
        focus:outline-none focus:ring
      "

      // Calendar container styling
      calendarClassName="
        !bg-white dark:!bg-gray-900 
        !rounded-2xl !p-4 
        !border dark:!border-gray-700
      "

      // Month/Year dropdown styling
      renderCustomHeader={({ date, changeYear, changeMonth, decreaseMonth, increaseMonth }) => (
        <div className="flex justify-between items-center mb-2">

          {/* Prev Button */}
          <button
            onClick={decreaseMonth}
            className="px-3 py-1 rounded-lg bg-gray-200 dark:bg-gray-700 hover:opacity-80"
          >
            {"<"}
          </button>

          {/* Month + Year Dropdown */}
          <div className="flex items-center gap-2">
            <select
              value={date.getFullYear()}
              onChange={(e) => changeYear(e.target.value)}
              className="bg-gray-100 dark:bg-gray-800 rounded-lg px-2 py-1 text-sm"
            >
              {Array.from({ length: 20 }, (_, i) => new Date().getFullYear() - 10 + i).map((yr) => (
                <option key={yr} value={yr}>{yr}</option>
              ))}
            </select>

            <select
              value={date.getMonth()}
              onChange={(e) => changeMonth(e.target.value)}
              className="bg-gray-100 dark:bg-gray-800 rounded-lg px-2 py-1 text-sm"
            >
              {[
                "Jan","Feb","Mar","Apr","May","Jun",
                "Jul","Aug","Sep","Oct","Nov","Dec"
              ].map((month, i) => (
                <option key={month} value={i}>{month}</option>
              ))}
            </select>
          </div>

          {/* Next Button */}
          <button
            onClick={increaseMonth}
            className="px-3 py-1 rounded-lg bg-gray-200 dark:bg-gray-700 hover:opacity-80"
          >
            {">"}
          </button>

        </div>
      )}

      // Day styling
      dayClassName={(d) =>
        `
        rounded-lg transition text-center
        ${
          d.toDateString() === new Date().toDateString()
            ? "bg-gray-300 dark:bg-gray-700 font-semibold"
            : "hover:bg-gray-200 dark:hover:bg-gray-700"
        }
        `
      }

      popperClassName="z-50"
    />
  );
};

export default StyledDateInput;
