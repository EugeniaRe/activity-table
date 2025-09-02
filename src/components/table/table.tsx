"use client";

import React, { useState } from "react";
import styles from "./table.module.css";
import { dayNames, months } from "@/constants";

export const Table = () => {
  const years = [2024, 2025];

  const [currentYear, setCurrentYear] = useState(years);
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

  return (
    <>
      <div className={styles.header}>
        <select name="year" id="year">
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
        <select name="month" id="month">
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
        {years.map((year) => (
          <div key={year}>
            <div className={styles.year_title}>{year}</div>
            <div className={styles.year_grid}>
              {Array.from({ length: 12 }, (_, i) => renderMonth(i, year))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
