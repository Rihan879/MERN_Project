const FIRST_NAMES = [
  'Aarav', 'Priya', 'Rohan', 'Ananya', 'Kabir',
  'Diya', 'Vihaan', 'Ishita', 'Aditya', 'Sneha',
  'Arjun', 'Meera', 'Karan', 'Neha', 'Siddharth',
  'Pooja', 'Rahul', 'Kavya', 'Nikhil', 'Riya',
  'Harsh', 'Tanya', 'Dev', 'Simran', 'Yash',
];

const LAST_NAMES = [
  'Sharma', 'Verma', 'Mehta', 'Iyer', 'Khan',
  'Gupta', 'Patel', 'Nair', 'Singh', 'Joshi',
  'Malhotra', 'Kapoor', 'Agarwal', 'Bansal', 'Chopra',
  'Tiwari', 'Mishra', 'Chauhan', 'Saxena', 'Kulkarni',
];

const DEPARTMENTS = [
  'Computer Science',
  'Information Technology',
  'Electronics',
  'Mechanical',
  'Civil',
  'Business Administration',
];

const CITIES = [
  'Sector 18, Noida, UP',
  'Indirapuram, Ghaziabad, UP',
  'Rohini, New Delhi',
  'Koramangala, Bengaluru',
  'Gomti Nagar, Lucknow',
  'Vaishali, Ghaziabad, UP',
  'Raj Nagar, Ghaziabad, UP',
  'Powai, Mumbai',
  'Kothrud, Pune',
  'Banjara Hills, Hyderabad',
];

const STATUSES = ['Active', 'Active', 'Active', 'Active', 'Graduated', 'Inactive', 'Active', 'Suspended'];

const SAMPLE_STUDENTS = Array.from({ length: 50 }, (_, index) => {
  const num = String(index + 1).padStart(3, '0');
  const firstName = FIRST_NAMES[index % FIRST_NAMES.length];
  const lastName = LAST_NAMES[(index * 3) % LAST_NAMES.length];
  const fullName = `${firstName} ${lastName}`;
  const department = DEPARTMENTS[index % DEPARTMENTS.length];
  const semester = (index % 8) + 1;
  const gpa = Number((6.4 + ((index * 7) % 35) / 10).toFixed(2));
  const status = semester === 8 && index % 3 === 0 ? 'Graduated' : STATUSES[index % STATUSES.length];

  return {
    studentId: `STU-2026-${num}`,
    fullName,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${index + 1}@university.edu`,
    phone: `+91 9876543${String(100 + index).slice(-3)}`,
    department,
    semester,
    gpa: Math.min(9.9, gpa),
    status,
    address: CITIES[index % CITIES.length],
  };
});

module.exports = { SAMPLE_STUDENTS };
