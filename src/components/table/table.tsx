"use client";

import React, { useEffect, useState } from "react";
import styles from "./table.module.css";
import { dayNames, months } from "@/constants";
import { fetchUserActivity } from "@/api/api";

export interface Activity {
  data: {
    [year: string]: {
      [month: string]: {
        [day: string]: number;
      };
    };
  };
}

export const Table = () => {
  const [activity, setActivity] = useState<Activity>();
  const years = Object.keys(activity?.data || {}).map((year) => Number(year));
  const [currentYear, setCurrentYear] = useState(years);
  const [currentMonth, setCurrentMonth] = useState<number | null>(null);

  useEffect(() => {
    const loadData = async () => {
      const activityData = await fetchUserActivity();
      setActivity(activityData);
      setCurrentYear(
        Object.keys(activityData?.data || {}).map((year) => Number(year))
      );
    };
    loadData();
  }, []);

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
          {monthDays.map((dayInfo, index) => {
            return (
              <div
                key={index}
                className={`${styles.calendar_day} ${
                  !dayInfo.isCurrentMonth ? styles.empty : ""
                } `}
                style={{
                  background: `linear-gradient(rgb(0, 255, 0, ${
                    dayInfo.day && activity
                      ? activity?.data[year]?.[monthIndex]?.[dayInfo.day] / 10
                      : 0
                  }), rgb(255, 255, 255, ${
                    dayInfo.day && activity
                      ? activity?.data[year]?.[monthIndex]?.[dayInfo.day] / 10
                      : 0
                  }))`,
                }}
              ></div>
            );
          })}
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
      setCurrentMonth(null);
    } else {
      setCurrentMonth(Number(month));
    }
  };

  return (
    <>
      <header>
        <h1 className={styles.title}>Activity table </h1>
        <div className={styles.options}>
          <label htmlFor="year">Year</label>
          <select
            className={styles.select}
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
            className={styles.select}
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
      </header>

      <div className={styles.table_wrapper}>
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
                {currentMonth !== null
                  ? renderMonth(currentMonth, year)
                  : Object.keys(activity?.data[year]).map((month) =>
                      renderMonth(Number(month), year)
                    )}
                {/* {currentMonth.map((el) => renderMonth(el, year))} */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
