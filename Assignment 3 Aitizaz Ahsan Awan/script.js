const form = document.getElementById("RegisterationForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const fullname = document.getElementById("fullname").value;
  const email = document.getElementById("email").value;
  const age = document.getElementById("age").value;
  const courses = document.getElementById("courses").value;
  const city = document.getElementById("city").value;
  const terms = document.getElementById("terms").checked;

  if (
    fullname === "" ||
    email === "" ||
    age === "" ||
    courses === "" ||
    city === "" ||
    terms === false
  ) {
    console.log("Please fill all fields");
    return;
  }

  const student = {
    FullName: fullname,
    Email: email,
    Age: Number(age),
    Courses: courses,
    City: city,
    TermsAccepted: terms,
  };
  console.log(student);
  console.log(
    `${student.FullName} has registered for the ${student.Courses} course from ${student.City}.`,
  );
});
