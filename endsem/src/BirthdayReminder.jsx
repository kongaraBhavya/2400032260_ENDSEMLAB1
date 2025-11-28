import React from "react";

const students = [
  { id: 1, name: "Bhavya", dob: "2010-05-12" },
  { id: 2, name: "Sujan", dob: "2011-09-21" },
  { id: 3, name: "Aditya", dob: "2009-02-18" },
  { id: 4, name: "Nikitha", dob: "2010-12-03" },
  { id: 5, name: "Ramu", dob: "2008-08-27" },
  { id: 6, name: "Vijaya", dob: "2009-04-10" }
];

function BirthdayReminder() {
  const showBirthday = (student) => {
    alert(`🎉 Today is ${student.name}'s Birthday!\n🎂 DOB: ${student.dob}`);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #a1c4fd, #c2e9fb)",
        paddingTop: "40px",
        textAlign: "center",
        fontFamily: "Georgia"
      }}
    >
      <h1 style={{ marginBottom: "20px" }}>Student Birthdays</h1>

      <div
        style={{
          width: "50%",
          margin: "auto",
          background: "#ffe4b5", // Soft colored background for the whole table
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.15)"
        }}
      >
        {students.map((student) => (
          <div
            key={student.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "10px 0",
              borderBottom: "1px solid #eee",
            }}
          >
            <span style={{ fontSize: "18px" }}>{student.name}</span>

            <button
              onClick={() => showBirthday(student)}
              style={{
                padding: "6px 12px",
                fontSize: "14px",
                borderRadius: "6px",
                border: "1px solid #555",
                backgroundColor: "#f8f8f8",
                cursor: "pointer"
              }}
            >
              Check Birthday
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BirthdayReminder;
