"use client";

import React, { useState } from "react";
import styles from "./table.module.css";
import { dayNames, months } from "@/constants";

export const Table = () => {
  const years = [2024, 2025];

  const [currentYear, setCurrentYear] = useState(years);
  const [currentMonth, setCurrentMonth] = useState(
    Array.from({ length: 12 }, (_, i) => i + 1)
  );

  const generateMonthCalendar = (month: number, year: number) => {
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const days = [];

    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push({ day: null, isCurrentMonth: false });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      days.push({
        day,
        isCurrentMonth: true,
      });
    }

    return days;
  };

  const renderMonth = (monthIndex: number, year: number) => {
    const monthDays = generateMonthCalendar(monthIndex, year);

    return (
      <div key={monthIndex} className={styles.month_container}>
        <h3 className={styles.month_title}>{months[monthIndex]}</h3>

        <div className={styles.month_grid}>
          {monthDays.map((dayInfo, index) => (
            <div
              key={index}
              className={`${styles.calendar_day} ${
                !dayInfo.isCurrentMonth ? styles.empty : ""
              } `}
            ></div>
          ))}
        </div>
      </div>
    );
  };

  const handleYearChange = (year: string) => {
    if (year === "all") {
      setCurrentYear(years);
    } else {
      setCurrentYear([Number(year)]);
    }
  };

  const handleMonthChange = (month: string) => {
    if (month === "all") {
      setCurrentMonth(Array.from({ length: 12 }, (_, i) => i + 1));
    } else {
      setCurrentMonth([Number(month)]);
    }
  };

  return (
    <>
      <div className={styles.header}>
        <label htmlFor="year">Year</label>
        <select
          name="year"
          id="year"
          onChange={(e) => handleYearChange(e.target.value)}
        >
          <option value="all">All</option>
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>

        <label htmlFor="month">Month</label>
        <select
          name="month"
          id="month"
          onChange={(e) => handleMonthChange(e.target.value)}
        >
          <option value="all">All</option>
          {months.map((month, index) => (
            <option key={index} value={index}>
              {month}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.table}>
        <div className={styles.weekdays_container}>
          <h3 className={styles.month_title}></h3>
          <div className={styles.week_titles}>
            {dayNames.map((day) => (
              <div key={day} className={styles.week_day}>
                {day}
              </div>
            ))}
          </div>
        </div>
        {currentYear.map((year) => (
          <div key={year}>
            <div className={styles.year_title}>{year}</div>
            <div className={styles.year_grid}>
              {currentMonth.map((el) => renderMonth(el, year))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
