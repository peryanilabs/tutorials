const courses = {
 java: {title:'Java Programming Essentials',category:'PROGRAMMING',description:'Build a strong foundation in Java, from your first program to object-oriented thinking and collections.',icon:'☕',lessons:['Introduction to Java and the JVM','Installing the JDK and setting up your IDE','Variables, data types, and operators','Conditional statements and loops','Methods and clean code','Object-oriented programming: classes and objects','Inheritance, interfaces, and polymorphism','Collections and a mini console project']},
 python: {title:'Python for Beginners',category:'PROGRAMMING',description:'Learn Python step by step and use it to solve practical problems with small programs.',icon:'Py',lessons:['What is Python? Setup and first script','Variables, types, and input/output','Strings and common operations','Conditions and loops','Lists, tuples, and dictionaries','Functions and modules','Reading and writing files','Exceptions and debugging','Working with packages','Build a simple task tracker']},
 spring: {title:'Spring Boot & REST APIs',category:'BACKEND',description:'Understand the building blocks of a modern Java backend and create your first REST API.',icon:'❋',lessons:['Spring ecosystem overview','Create a Spring Boot project','Project structure and dependency injection','Controllers and request mapping','DTOs and validation','Service and repository layers','Connect PostgreSQL with Spring Data JPA','Exception handling and API responses','Pagination and sorting','Basic authentication concepts','Testing REST endpoints','Build a mini CRUD API']},
 sql: {title:'SQL & Relational Databases',category:'DATABASE',description:'Learn how relational databases organize information and how to query it effectively.',icon:'▤',lessons:['What is a relational database?','Tables, rows, columns, and data types','Primary and foreign keys','SELECT, WHERE, and ORDER BY','Aggregate functions and GROUP BY','INNER and OUTER JOINs','Normalization fundamentals','Subqueries and views','Mini database design exercise']},
 ml: {title:'Machine Learning Basics',category:'DATA & AI',description:'Get comfortable with core machine learning ideas using simple explanations and practical examples.',icon:'✳',lessons:['What is AI, ML, and deep learning?','Types of machine learning','Datasets and features','Training and test sets','Linear regression intuition','Classification and logistic regression','Decision trees','Model evaluation basics','Overfitting and underfitting','Clustering with K-means','Your first small ML workflow']},
 javascript: {title:'JavaScript & Web Basics',category:'PROGRAMMING',description:'Make web pages interactive and understand the JavaScript features used in everyday frontend development.',icon:'JS',lessons:['How the browser runs JavaScript','Variables, values, and data types','Operators and conditions','Loops and functions','Arrays and objects','DOM selection and updates','Events and event listeners','Modern JavaScript essentials','Fetch and JSON basics','Build an interactive webpage']}
};
const key = new URLSearchParams(location.search).get('course') || 'java';
const course = courses[key] || courses.java;
document.title = `${course.title} | Peryani Labs`;
document.getElementById('courseTitle').textContent = course.title;
document.getElementById('courseCategory').textContent = course.category;
document.getElementById('courseDescription').textContent = course.description;
document.getElementById('courseArt').textContent = course.icon;
document.getElementById('year').textContent = new Date().getFullYear();
const list = document.getElementById('lessonList');
course.lessons.forEach((lesson, index) => {
  const item = document.createElement('details');
  item.className = 'lesson-item';
  const summary = document.createElement('summary');
  summary.innerHTML = `<span class="lesson-number">${String(index+1).padStart(2,'0')}</span><span class="lesson-title"></span><span class="lesson-duration">5–10 min</span><span class="lesson-chevron">＋</span>`;
  summary.querySelector('.lesson-title').textContent = lesson;
  const content = document.createElement('div'); content.className = 'lesson-content';
  content.textContent = `Sample lesson ${index+1}: Add your explanation, code examples, screenshots, and practice task for “${lesson}” here. You can link to a separate HTML lesson page or embed a video when you publish your real course.`;
  item.append(summary, content); list.append(item);
});