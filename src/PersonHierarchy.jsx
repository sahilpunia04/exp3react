import React from "react";

// Base Class
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  getRole() {
    return "Person";
  }

  introduce() {
    return `Hello, my name is ${this.name}.`;
  }
}

// Student Class (Inheritance + Method Overriding)
class Student extends Person {
  constructor(name, age, major) {
    super(name, age);
    this.major = major;
  }

  getRole() {
    return "Student";
  }

  introduce() {
    return `Hello, my name is ${this.name} and I'm studying ${this.major}.`;
  }
}

// Teacher Class (Inheritance + Method Overriding)
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  getRole() {
    return "Teacher";
  }

  introduce() {
    return `Hello, my name is ${this.name} and I teach ${this.subject}.`;
  }
}

// React Component
export default function PersonHierarchy() {
  const people = [
    new Person("Alex Johnson", 30),
    new Student("Emma Watson", 20, "Computer Science"),
    new Teacher("Dr. James Wilson", 45, "Mathematics"),
  ];

  return (
    <div style={styles.container}>
      <h1>Person Class Hierarchy</h1>

      {people.map((person, index) => (
        <div key={index} style={styles.card}>
          <h3>
            {person.name} ({person.getRole()})
          </h3>
          <p>
            <strong>Age:</strong> {person.age}
          </p>
          <p style={styles.italic}>{person.introduce()}</p>

          {person instanceof Student && (
            <p>
              <strong>Major:</strong> {person.major}
            </p>
          )}

          {person instanceof Teacher && (
            <p>
              <strong>Teaching:</strong> {person.subject}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "40px auto",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "15px",
    marginBottom: "15px",
    backgroundColor: "#fff",
  },
  italic: {
    fontStyle: "italic",
    color: "#555",
  },
};
