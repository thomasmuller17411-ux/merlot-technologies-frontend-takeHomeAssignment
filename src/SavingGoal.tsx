import React, { useState, useMemo } from "react";
import houseUrl from "./assets/image/house.svg";
import currencyUrl from "./assets/image/currency.svg";
import chevronLeftUrl from "./assets/image/chevron-left.svg";
import chevronRightUrl from "./assets/image/chevron-right.svg";
import { Dialog } from "@mui/material";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export default function SavingGoal() {
  // Set the current month as the baseline to restrict selection to future months only
  const currentDate = useMemo(() => new Date(), []);
  const minFutureDate = useMemo(
    () => new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1),
    [currentDate],
  );

  const [amountDisplay, setAmountDisplay] = useState<string>("");
  const [reachDate, setReachDate] = useState<Date>(minFutureDate);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Format numeric string as currency (e.g., 3500.45 -> 3,500.45)
  const formatCurrency = (rawVal: string): string => {
    if (!rawVal) return "";
    const parts = rawVal.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return parts.join(".");
  };

  //Handle Total amount input: allow only numbers and a single decimal point
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target.value;
    let cleaned = input.replace(/,/g, "").replace(/[^0-9.]/g, "");

    const dotIndex = cleaned.indexOf(".");
    if (dotIndex !== -1) {
      const integerPart = cleaned.slice(0, dotIndex);
      const decimalPart = cleaned
        .slice(dotIndex + 1)
        .replace(/\./g, "")
        .slice(0, 2);
      cleaned = `${integerPart}.${decimalPart}`;
    }

    if (cleaned.length > 1 && cleaned.startsWith("0") && cleaned[1] !== ".") {
      cleaned = cleaned.replace(/^0+/, "");
    }

    setAmountDisplay(formatCurrency(cleaned));
  };

  // Parse the formatted display string into a floating-point number for calculations
  const numericAmount = useMemo(() => {
    const parsed = parseFloat(amountDisplay.replace(/,/g, ""));
    return isNaN(parsed) ? 0 : parsed;
  }, [amountDisplay]);

  // Check if navigating to the previous month is allowed (future months only)
  const canGoPrevMonth = useMemo(() => {
    return (
      reachDate.getFullYear() > minFutureDate.getFullYear() ||
      (reachDate.getFullYear() === minFutureDate.getFullYear() &&
        reachDate.getMonth() > minFutureDate.getMonth())
    );
  }, [reachDate, minFutureDate]);

  const handlePrevMonth = () => {
    if (!canGoPrevMonth) return;
    setReachDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1),
    );
  };

  const handleNextMonth = () => {
    setReachDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1),
    );
  };

  // Handle Left and Right arrow keys when the "Reach goal by" stepper is focused
  const handleDateKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrevMonth();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNextMonth();
    }
  };

  // Calculate total months and Monthly Amount
  const totalMonths = useMemo(() => {
    const yearDiff = reachDate.getFullYear() - currentDate.getFullYear();
    const monthDiff = reachDate.getMonth() - currentDate.getMonth();
    return Math.max(1, yearDiff * 12 + monthDiff);
  }, [reachDate, currentDate]);

  const monthlyAmount = useMemo(() => {
    return numericAmount / totalMonths;
  }, [numericAmount, totalMonths]);

  const formattedMonthlyAmount = useMemo(() => {
    return monthlyAmount.toLocaleString("en-US", {
      minimumFractionDigits: monthlyAmount % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    });
  }, [monthlyAmount]);

  const formattedReachMonth = MONTHS[reachDate.getMonth()];
  const formattedReachYear = reachDate.getFullYear();

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (numericAmount <= 0) return;
    setIsModalOpen(true);
  };

  return (
    <section className="saving-goal">
      <div className="saving-goal-header">
        <img src={houseUrl} alt="Logo" />
        <div>
          <p className="saving-goal-title">Buy a house</p>
          <p className="saving-goal-sub-title">Saving goal</p>
        </div>
      </div>
      <form className="saving-goal-card" onSubmit={handleConfirm}>
        <div className="inputs-row">
          <div className="input-group">
            <label htmlFor="amount" className="input-label">
              Total amount
            </label>
            <div className="amount-input-box mt-8">
              <img
                src={currencyUrl}
                alt="currency"
                className="currency-symbol"
              />
              <input
                id="amount"
                name="amount"
                type="text"
                inputMode="decimal"
                value={amountDisplay}
                onChange={handleAmountChange}
                placeholder="0"
                className="amount-field"
              />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="reachDate" className="input-label">
              Reach goal by
            </label>
            <div
              id="reachDate"
              role="spinbutton"
              tabIndex={0}
              aria-label="Reach goal by"
              onKeyDown={handleDateKeyDown}
              className="date-stepper-box mt-8"
            >
              <input
                type="hidden"
                name="reachDate"
                value={`${formattedReachYear}-${String(reachDate.getMonth() + 1).padStart(2, "0")}`}
              />
              <button
                type="button"
                onClick={handlePrevMonth}
                disabled={!canGoPrevMonth}
                aria-label="Previous month"
                className="arrow-btn"
              >
                <img
                  src={chevronLeftUrl}
                  alt="chevron-left"
                  className="chevron"
                />
              </button>

              <div className="date-display">
                <div className="month-text">{formattedReachMonth}</div>
                <div className="year-text">{formattedReachYear}</div>
              </div>

              <button
                type="button"
                onClick={handleNextMonth}
                aria-label="Next month"
                className="arrow-btn"
              >
                <img
                  src={chevronRightUrl}
                  alt="chevron-right"
                  className="chevron"
                />
              </button>
            </div>
          </div>
        </div>

        <div className="summary-box">
          <div className="summary-top">
            <span className="summary-title">Monthly amount</span>
            <span className="monthly-value">${formattedMonthlyAmount}</span>
          </div>
          <div className="summary-bottom">
            You’re planning <b>{totalMonths} monthly deposits</b> to reach your{" "}
            <b>${amountDisplay || "0"}</b> goal by{" "}
            <b>
              {formattedReachMonth} {formattedReachYear}.
            </b>
          </div>
        </div>
        <div className="saving-goal-footer">
          <button
            type="submit"
            className="confirm-btn"
            disabled={numericAmount <= 0}
          >
            Confirm
          </button>
        </div>
      </form>

      <Dialog
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: "12px",
            boxShadow: "0 10px 30px rgba(30, 42, 50, 0.15)",
            overflow: "visible",
          },
        }}
      >
        <div className="modal-content">
          <h3>Saving Goal Set Successfully!</h3>
          <p className="modal-desc">Here is the summary of your saving plan:</p>
          <ul className="modal-summary-list">
            <li>
              <span>Total Amount:</span>
              <strong>${amountDisplay}</strong>
            </li>
            <li>
              <span>Reach Goal By:</span>
              <strong>
                {formattedReachMonth} {formattedReachYear}
              </strong>
            </li>
            <li>
              <span>Duration:</span>
              <strong>{totalMonths} months</strong>
            </li>
            <li>
              <span>Monthly Deposit:</span>
              <strong className="highlight">${formattedMonthlyAmount}</strong>
            </li>
          </ul>
          <button
            type="button"
            className="done-btn"
            onClick={() => setIsModalOpen(false)}
          >
            Done
          </button>
        </div>
      </Dialog>
    </section>
  );
}
