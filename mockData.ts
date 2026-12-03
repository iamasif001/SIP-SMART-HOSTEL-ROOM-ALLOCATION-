import type { User, Hostel, Room, Student, Allocation, Payment, Complaint, Notice } from '../types';

export const USERS: User[] = [
  { id: 'u1', email: 'admin@hostel.com', password: 'admin123', role: 'admin', name: 'Dr. Rajiv Sharma' },
  { id: 'u2', email: 'warden@hostel.com', password: 'warden123', role: 'warden', name: 'Mr. Suresh Patel' },
  { id: 'u3', email: 'student@hostel.com', password: 'student123', role: 'student', name: 'Rahul Kumar' },
];

export const HOSTELS: Hostel[] = [
  { id: 'h1', name: 'Sunrise Boys Hostel', gender: 'Male', address: 'Block A, Campus Road, Delhi 110001', totalFloors: 3, totalRooms: 20, wardenName: 'Mr. Suresh Patel', status: 'Active' },
  { id: 'h2', name: 'Moonlight Girls Hostel', gender: 'Female', address: 'Block B, Campus Road, Delhi 110001', totalFloors: 3, totalRooms: 20, wardenName: 'Mrs. Kavita Singh', status: 'Active' },
  { id: 'h3', name: 'Evergreen Boys Hostel', gender: 'Male', address: 'Block C, North Campus, Delhi 110007', totalFloors: 4, totalRooms: 25, wardenName: 'Mr. Deepak Yadav', status: 'Active' },
  { id: 'h4', name: 'Lotus Girls Hostel', gender: 'Female', address: 'Block D, South Campus, Delhi 110016', totalFloors: 3, totalRooms: 20, wardenName: 'Mrs. Priya Joshi', status: 'Active' },
  { id: 'h5', name: 'Rainbow Hostel', gender: 'Co-ed', address: 'Block E, East Campus, Delhi 110025', totalFloors: 4, totalRooms: 15, wardenName: 'Mr. Anand Mehta', status: 'Active' },
];

function generateRooms(): Room[] {
  const rooms: Room[] = [];

  // Sunrise Boys Hostel - 20 rooms
  for (let i = 1; i <= 20; i++) {
    const floor = Math.ceil(i / 7);
    const occ = i <= 8 ? 2 : i <= 15 ? 1 : 0;
    rooms.push({ id: `r_h1_${i}`, hostelId: 'h1', hostelName: 'Sunrise Boys Hostel', roomNumber: `A${101 + i - 1}`, floor, capacity: 3, occupied: occ, type: i % 3 === 0 ? 'AC' : 'Non-AC', status: (occ >= 3 ? 'Full' : 'Available') as Room['status'] });
  }
  // Moonlight Girls Hostel - 20 rooms
  for (let i = 1; i <= 20; i++) {
    const floor = Math.ceil(i / 7);
    const occ = i <= 7 ? 2 : i <= 12 ? 1 : 0;
    rooms.push({ id: `r_h2_${i}`, hostelId: 'h2', hostelName: 'Moonlight Girls Hostel', roomNumber: `B${101 + i - 1}`, floor, capacity: 3, occupied: occ, type: i % 4 === 0 ? 'AC' : 'Non-AC', status: (occ >= 3 ? 'Full' : 'Available') as Room['status'] });
  }
  // Evergreen Boys Hostel - 25 rooms
  for (let i = 1; i <= 25; i++) {
    const floor = Math.ceil(i / 7);
    const occ = i <= 10 ? 2 : i <= 18 ? 1 : 0;
    const occ3 = Math.min(occ, 2);
    rooms.push({ id: `r_h3_${i}`, hostelId: 'h3', hostelName: 'Evergreen Boys Hostel', roomNumber: `C${101 + i - 1}`, floor, capacity: 2, occupied: occ3, type: i % 5 === 0 ? 'AC' : 'Non-AC', status: occ3 >= 2 ? 'Full' : 'Available' });
  }
  // Lotus Girls Hostel - 20 rooms
  for (let i = 1; i <= 20; i++) {
    const floor = Math.ceil(i / 7);
    const occ = i <= 6 ? 2 : i <= 11 ? 1 : 0;
    rooms.push({ id: `r_h4_${i}`, hostelId: 'h4', hostelName: 'Lotus Girls Hostel', roomNumber: `D${101 + i - 1}`, floor, capacity: 3, occupied: occ, type: i % 3 === 0 ? 'AC' : 'Non-AC', status: (occ >= 3 ? 'Full' : 'Available') as Room['status'] });
  }
  // Rainbow Co-ed - 15 rooms
  for (let i = 1; i <= 15; i++) {
    const floor = Math.ceil(i / 4);
    const occ = i <= 5 ? 1 : 0;
    rooms.push({ id: `r_h5_${i}`, hostelId: 'h5', hostelName: 'Rainbow Hostel', roomNumber: `E${101 + i - 1}`, floor, capacity: 2, occupied: occ, type: i % 2 === 0 ? 'AC' : 'Non-AC', status: (occ >= 2 ? 'Full' : 'Available') as Room['status'] });
  }
  return rooms;
}

export const ROOMS: Room[] = generateRooms();

const maleNames = [
  'Rahul Kumar', 'Amit Sharma', 'Vikash Singh', 'Ravi Patel', 'Sanjay Gupta',
  'Arjun Mehta', 'Pradeep Yadav', 'Suresh Tiwari', 'Deepak Joshi', 'Manish Dubey',
  'Aakash Verma', 'Rohit Mishra', 'Sachin Pandey', 'Vivek Chauhan', 'Ankit Singh',
  'Nikhil Rai', 'Abhishek Das', 'Sumit Thakur', 'Gaurav Shukla', 'Rajesh Nair',
  'Harish Pillai', 'Kiran Reddy', 'Mahesh Iyer', 'Sunil Rao', 'Tarun Bhatt',
  'Pankaj Srivastava', 'Dinesh Agarwal', 'Mohit Saxena', 'Saurabh Trivedi', 'Alok Dixit',
  'Varun Malhotra', 'Siddharth Kapoor', 'Kartik Bose', 'Ashish Roy', 'Devendra Puri',
  'Hitesh Soni', 'Lokesh Patil', 'Naresh Desai', 'Ramesh Chaudhary', 'Umesh Bansal',
];
const femaleNames = [
  'Priya Sharma', 'Sneha Patel', 'Kavya Singh', 'Meera Gupta', 'Ananya Mehta',
  'Divya Yadav', 'Neha Tiwari', 'Pooja Joshi', 'Sunita Dubey', 'Rekha Verma',
  'Swati Mishra', 'Ritu Pandey', 'Anjali Chauhan', 'Shreya Singh', 'Nisha Rai',
  'Komal Das', 'Puja Thakur', 'Sonal Shukla', 'Lata Nair', 'Geeta Pillai',
  'Seema Reddy', 'Usha Iyer', 'Vinita Rao', 'Kalpana Bhatt', 'Madhuri Srivastava',
  'Savita Agarwal', 'Mamta Saxena', 'Sudha Trivedi', 'Beena Dixit', 'Heena Malhotra',
  'Tanya Kapoor', 'Sima Bose', 'Alka Roy', 'Vandana Puri', 'Deepika Soni',
  'Rashmi Patil', 'Yamini Desai', 'Pallavi Chaudhary', 'Vidya Bansal', 'Monika Jain',
];
const courses = ['BCA', 'BBA', 'B.Com', 'B.Sc IT', 'MBA'];
const cities = ['Delhi', 'Mumbai', 'Kolkata', 'Chennai', 'Bangalore', 'Jaipur', 'Lucknow', 'Patna'];

function generateStudents(): Student[] {
  const students: Student[] = [];
  for (let i = 0; i < 40; i++) {
    const sem = (i % 6) + 1;
    students.push({
      id: `s${i + 1}`,
      userId: i === 0 ? 'u3' : undefined,
      studentId: `STU${2024001 + i}`,
      enrollmentNumber: `EN${2024}${String(i + 1).padStart(3, '0')}`,
      name: maleNames[i],
      gender: 'Male',
      course: courses[i % 5],
      semester: sem,
      phone: `9${String(8000000000 + i).slice(1)}`,
      email: `${maleNames[i].toLowerCase().replace(' ', '.')}@college.edu`,
      parentContact: `9${String(7000000000 + i).slice(1)}`,
      address: `${i + 1}, Main Street, ${cities[i % 8]}`,
      emergencyContact: `9${String(6000000000 + i).slice(1)}`,
      status: 'Active',
    });
  }
  for (let i = 0; i < 40; i++) {
    const sem = (i % 6) + 1;
    students.push({
      id: `s${i + 41}`,
      studentId: `STU${2024041 + i}`,
      enrollmentNumber: `EN${2024}${String(i + 41).padStart(3, '0')}`,
      name: femaleNames[i],
      gender: 'Female',
      course: courses[i % 5],
      semester: sem,
      phone: `9${String(9000000000 + i).slice(1)}`,
      email: `${femaleNames[i].toLowerCase().replace(' ', '.')}@college.edu`,
      parentContact: `9${String(7500000000 + i).slice(1)}`,
      address: `${i + 41}, Park Avenue, ${cities[i % 8]}`,
      emergencyContact: `9${String(6500000000 + i).slice(1)}`,
      status: i > 35 ? 'Inactive' : 'Active',
    });
  }
  return students;
}

export const STUDENTS: Student[] = generateStudents();

export const ALLOCATIONS: Allocation[] = [
  { id: 'al1', studentId: 's1', studentName: 'Rahul Kumar', studentGender: 'Male', roomId: 'r_h1_1', roomNumber: 'A101', hostelId: 'h1', hostelName: 'Sunrise Boys Hostel', allocationDate: '2024-07-15', status: 'Active' },
  { id: 'al2', studentId: 's2', studentName: 'Amit Sharma', studentGender: 'Male', roomId: 'r_h1_1', roomNumber: 'A101', hostelId: 'h1', hostelName: 'Sunrise Boys Hostel', allocationDate: '2024-07-16', status: 'Active' },
  { id: 'al3', studentId: 's3', studentName: 'Vikash Singh', studentGender: 'Male', roomId: 'r_h1_2', roomNumber: 'A102', hostelId: 'h1', hostelName: 'Sunrise Boys Hostel', allocationDate: '2024-07-17', status: 'Active' },
  { id: 'al4', studentId: 's4', studentName: 'Ravi Patel', studentGender: 'Male', roomId: 'r_h1_2', roomNumber: 'A102', hostelId: 'h1', hostelName: 'Sunrise Boys Hostel', allocationDate: '2024-07-18', status: 'Active' },
  { id: 'al5', studentId: 's5', studentName: 'Sanjay Gupta', studentGender: 'Male', roomId: 'r_h3_1', roomNumber: 'C101', hostelId: 'h3', hostelName: 'Evergreen Boys Hostel', allocationDate: '2024-07-19', status: 'Active' },
  { id: 'al6', studentId: 's6', studentName: 'Arjun Mehta', studentGender: 'Male', roomId: 'r_h3_1', roomNumber: 'C101', hostelId: 'h3', hostelName: 'Evergreen Boys Hostel', allocationDate: '2024-07-20', status: 'Active' },
  { id: 'al7', studentId: 's7', studentName: 'Pradeep Yadav', studentGender: 'Male', roomId: 'r_h1_3', roomNumber: 'A103', hostelId: 'h1', hostelName: 'Sunrise Boys Hostel', allocationDate: '2024-07-21', status: 'Active' },
  { id: 'al8', studentId: 's8', studentName: 'Suresh Tiwari', studentGender: 'Male', roomId: 'r_h3_2', roomNumber: 'C102', hostelId: 'h3', hostelName: 'Evergreen Boys Hostel', allocationDate: '2024-07-22', status: 'Active' },
  { id: 'al9', studentId: 's41', studentName: 'Priya Sharma', studentGender: 'Female', roomId: 'r_h2_1', roomNumber: 'B101', hostelId: 'h2', hostelName: 'Moonlight Girls Hostel', allocationDate: '2024-07-15', status: 'Active' },
  { id: 'al10', studentId: 's42', studentName: 'Sneha Patel', studentGender: 'Female', roomId: 'r_h2_1', roomNumber: 'B101', hostelId: 'h2', hostelName: 'Moonlight Girls Hostel', allocationDate: '2024-07-16', status: 'Active' },
  { id: 'al11', studentId: 's43', studentName: 'Kavya Singh', studentGender: 'Female', roomId: 'r_h2_2', roomNumber: 'B102', hostelId: 'h2', hostelName: 'Moonlight Girls Hostel', allocationDate: '2024-07-17', status: 'Active' },
  { id: 'al12', studentId: 's44', studentName: 'Meera Gupta', studentGender: 'Female', roomId: 'r_h4_1', roomNumber: 'D101', hostelId: 'h4', hostelName: 'Lotus Girls Hostel', allocationDate: '2024-07-18', status: 'Active' },
  { id: 'al13', studentId: 's45', studentName: 'Ananya Mehta', studentGender: 'Female', roomId: 'r_h4_1', roomNumber: 'D101', hostelId: 'h4', hostelName: 'Lotus Girls Hostel', allocationDate: '2024-07-19', status: 'Active' },
  { id: 'al14', studentId: 's46', studentName: 'Divya Yadav', studentGender: 'Female', roomId: 'r_h2_3', roomNumber: 'B103', hostelId: 'h2', hostelName: 'Moonlight Girls Hostel', allocationDate: '2024-07-20', status: 'Active' },
  { id: 'al15', studentId: 's47', studentName: 'Neha Tiwari', studentGender: 'Female', roomId: 'r_h4_2', roomNumber: 'D102', hostelId: 'h4', hostelName: 'Lotus Girls Hostel', allocationDate: '2024-07-21', status: 'Active' },
  { id: 'al16', studentId: 's9', studentName: 'Deepak Joshi', studentGender: 'Male', roomId: 'r_h1_4', roomNumber: 'A104', hostelId: 'h1', hostelName: 'Sunrise Boys Hostel', allocationDate: '2024-07-22', status: 'Active' },
  { id: 'al17', studentId: 's10', studentName: 'Manish Dubey', studentGender: 'Male', roomId: 'r_h3_3', roomNumber: 'C103', hostelId: 'h3', hostelName: 'Evergreen Boys Hostel', allocationDate: '2024-07-23', status: 'Active' },
  { id: 'al18', studentId: 's48', studentName: 'Pooja Joshi', studentGender: 'Female', roomId: 'r_h2_4', roomNumber: 'B104', hostelId: 'h2', hostelName: 'Moonlight Girls Hostel', allocationDate: '2024-07-23', status: 'Active' },
  { id: 'al19', studentId: 's11', studentName: 'Aakash Verma', studentGender: 'Male', roomId: 'r_h1_5', roomNumber: 'A105', hostelId: 'h1', hostelName: 'Sunrise Boys Hostel', allocationDate: '2024-06-10', checkoutDate: '2024-06-30', status: 'Checked Out' },
  { id: 'al20', studentId: 's49', studentName: 'Sunita Dubey', studentGender: 'Female', roomId: 'r_h4_3', roomNumber: 'D103', hostelId: 'h4', hostelName: 'Lotus Girls Hostel', allocationDate: '2024-07-24', status: 'Active' },
];

export const PAYMENTS: Payment[] = [
  { id: 'p1', studentId: 's1', studentName: 'Rahul Kumar', amount: 12000, type: 'Hostel Fee', status: 'Paid', date: '2024-07-01', dueDate: '2024-07-15', receiptNumber: 'RCP2024001', month: 'July 2024' },
  { id: 'p2', studentId: 's2', studentName: 'Amit Sharma', amount: 12000, type: 'Hostel Fee', status: 'Paid', date: '2024-07-03', dueDate: '2024-07-15', receiptNumber: 'RCP2024002', month: 'July 2024' },
  { id: 'p3', studentId: 's3', studentName: 'Vikash Singh', amount: 12000, type: 'Hostel Fee', status: 'Pending', date: '', dueDate: '2024-07-15', receiptNumber: 'RCP2024003', month: 'July 2024' },
  { id: 'p4', studentId: 's41', studentName: 'Priya Sharma', amount: 12000, type: 'Hostel Fee', status: 'Paid', date: '2024-07-02', dueDate: '2024-07-15', receiptNumber: 'RCP2024004', month: 'July 2024' },
  { id: 'p5', studentId: 's42', studentName: 'Sneha Patel', amount: 12000, type: 'Hostel Fee', status: 'Paid', date: '2024-07-05', dueDate: '2024-07-15', receiptNumber: 'RCP2024005', month: 'July 2024' },
  { id: 'p6', studentId: 's4', studentName: 'Ravi Patel', amount: 5000, type: 'Security Deposit', status: 'Paid', date: '2024-07-10', dueDate: '2024-07-15', receiptNumber: 'RCP2024006', month: 'July 2024' },
  { id: 'p7', studentId: 's5', studentName: 'Sanjay Gupta', amount: 3000, type: 'Mess Fee', status: 'Pending', date: '', dueDate: '2024-07-20', receiptNumber: 'RCP2024007', month: 'July 2024' },
  { id: 'p8', studentId: 's43', studentName: 'Kavya Singh', amount: 12000, type: 'Hostel Fee', status: 'Paid', date: '2024-07-06', dueDate: '2024-07-15', receiptNumber: 'RCP2024008', month: 'July 2024' },
  { id: 'p9', studentId: 's6', studentName: 'Arjun Mehta', amount: 12000, type: 'Hostel Fee', status: 'Pending', date: '', dueDate: '2024-07-15', receiptNumber: 'RCP2024009', month: 'July 2024' },
  { id: 'p10', studentId: 's44', studentName: 'Meera Gupta', amount: 12000, type: 'Hostel Fee', status: 'Paid', date: '2024-07-08', dueDate: '2024-07-15', receiptNumber: 'RCP2024010', month: 'July 2024' },
  { id: 'p11', studentId: 's7', studentName: 'Pradeep Yadav', amount: 1500, type: 'Maintenance', status: 'Paid', date: '2024-07-12', dueDate: '2024-07-20', receiptNumber: 'RCP2024011', month: 'July 2024' },
  { id: 'p12', studentId: 's8', studentName: 'Suresh Tiwari', amount: 12000, type: 'Hostel Fee', status: 'Paid', date: '2024-07-04', dueDate: '2024-07-15', receiptNumber: 'RCP2024012', month: 'July 2024' },
  { id: 'p13', studentId: 's45', studentName: 'Ananya Mehta', amount: 12000, type: 'Hostel Fee', status: 'Pending', date: '', dueDate: '2024-07-15', receiptNumber: 'RCP2024013', month: 'July 2024' },
  { id: 'p14', studentId: 's9', studentName: 'Deepak Joshi', amount: 3000, type: 'Mess Fee', status: 'Paid', date: '2024-07-07', dueDate: '2024-07-20', receiptNumber: 'RCP2024014', month: 'July 2024' },
  { id: 'p15', studentId: 's10', studentName: 'Manish Dubey', amount: 5000, type: 'Security Deposit', status: 'Paid', date: '2024-07-09', dueDate: '2024-07-15', receiptNumber: 'RCP2024015', month: 'July 2024' },
  { id: 'p16', studentId: 's46', studentName: 'Divya Yadav', amount: 12000, type: 'Hostel Fee', status: 'Paid', date: '2024-07-11', dueDate: '2024-07-15', receiptNumber: 'RCP2024016', month: 'July 2024' },
  { id: 'p17', studentId: 's47', studentName: 'Neha Tiwari', amount: 12000, type: 'Hostel Fee', status: 'Pending', date: '', dueDate: '2024-07-15', receiptNumber: 'RCP2024017', month: 'July 2024' },
  { id: 'p18', studentId: 's48', studentName: 'Pooja Joshi', amount: 1500, type: 'Maintenance', status: 'Paid', date: '2024-07-13', dueDate: '2024-07-20', receiptNumber: 'RCP2024018', month: 'July 2024' },
  { id: 'p19', studentId: 's49', studentName: 'Sunita Dubey', amount: 12000, type: 'Hostel Fee', status: 'Paid', date: '2024-07-14', dueDate: '2024-07-15', receiptNumber: 'RCP2024019', month: 'July 2024' },
  { id: 'p20', studentId: 's1', studentName: 'Rahul Kumar', amount: 3000, type: 'Mess Fee', status: 'Paid', date: '2024-07-02', dueDate: '2024-07-20', receiptNumber: 'RCP2024020', month: 'July 2024' },
];

export const COMPLAINTS: Complaint[] = [
  { id: 'c1', studentId: 's1', studentName: 'Rahul Kumar', title: 'Water Leakage in Room', description: 'There is water leakage from the ceiling of room A101. It has been damaging my belongings and creating a slippery floor.', category: 'Maintenance', status: 'In Progress', date: '2024-07-10', response: 'Plumber has been assigned. Work in progress.' },
  { id: 'c2', studentId: 's41', studentName: 'Priya Sharma', title: 'Dirty Common Washroom', description: 'The washroom on floor 2 is not being cleaned properly. There is bad smell and unhygienic conditions.', category: 'Cleanliness', status: 'Resolved', date: '2024-07-05', resolvedDate: '2024-07-07', response: 'Extra cleaning staff assigned. Issue resolved.' },
  { id: 'c3', studentId: 's2', studentName: 'Amit Sharma', title: 'Mess Food Quality Issue', description: 'The food quality in the mess has degraded significantly. Food is often undercooked and not fresh.', category: 'Food', status: 'Pending', date: '2024-07-12' },
  { id: 'c4', studentId: 's42', studentName: 'Sneha Patel', title: 'CCTV Not Working', description: 'The CCTV camera near the girls hostel entrance has been non-functional for past 2 weeks, causing security concerns.', category: 'Security', status: 'In Progress', date: '2024-07-08', response: 'Technician dispatched. Camera replacement ordered.' },
  { id: 'c5', studentId: 's3', studentName: 'Vikash Singh', title: 'Broken Study Table', description: 'The study table in my room is broken. One leg is loose and the surface is damaged.', category: 'Maintenance', status: 'Resolved', date: '2024-07-01', resolvedDate: '2024-07-03', response: 'New study table installed.' },
  { id: 'c6', studentId: 's43', studentName: 'Kavya Singh', title: 'No Hot Water Supply', description: 'Hot water has not been available in our hostel block for the past 3 days. Please fix urgently.', category: 'Maintenance', status: 'Pending', date: '2024-07-14' },
  { id: 'c7', studentId: 's4', studentName: 'Ravi Patel', title: 'Wi-Fi Connectivity Issues', description: 'The Wi-Fi in Block A is very slow and frequently disconnects. It is affecting online classes.', category: 'Other', status: 'In Progress', date: '2024-07-11', response: 'Network team working on bandwidth upgrade.' },
  { id: 'c8', studentId: 's44', studentName: 'Meera Gupta', title: 'Room Cleaning Not Done', description: 'Room cleaning service has not been provided for over a week in D block.', category: 'Cleanliness', status: 'Resolved', date: '2024-07-06', resolvedDate: '2024-07-08', response: 'Housekeeping schedule updated and regularized.' },
  { id: 'c9', studentId: 's5', studentName: 'Sanjay Gupta', title: 'Noisy Neighbours at Night', description: 'Students in the adjacent room are making excessive noise after 11 PM affecting studies and sleep.', category: 'Other', status: 'Pending', date: '2024-07-13' },
  { id: 'c10', studentId: 's45', studentName: 'Ananya Mehta', title: 'Main Gate Security Lapse', description: 'Unauthorized persons were found entering the hostel premises. Security personnel need to be more vigilant.', category: 'Security', status: 'In Progress', date: '2024-07-09', response: 'Security briefing conducted. Extra guard posted at night.' },
];

export const NOTICES: Notice[] = [
  { id: 'n1', title: 'Hostel Fee Submission Deadline', content: 'All students are hereby informed that the last date for submitting hostel fee for the month of July 2024 is July 15, 2024. Students who fail to pay by the deadline will be charged a late fee of Rs. 500. Please submit fees at the hostel office between 10 AM to 4 PM on working days.', createdBy: 'Dr. Rajiv Sharma', date: '2024-07-01', important: true, targetAudience: 'Students' },
  { id: 'n2', title: 'Annual Hostel Sports Day - July 28, 2024', content: 'The Annual Hostel Sports Day will be held on July 28, 2024 at the campus sports ground. Events include cricket, football, badminton, table tennis, and athletics. Students are encouraged to participate and showcase their talent. Registration forms available at the hostel office.', createdBy: 'Dr. Rajiv Sharma', date: '2024-07-10', important: false, targetAudience: 'All' },
  { id: 'n3', title: 'Emergency Fire Safety Drill', content: 'A mandatory fire safety drill will be conducted on July 20, 2024 at 10:00 AM. All hostel residents must participate. Please assemble at the designated muster points as shown in the safety chart. Non-participation will attract disciplinary action.', createdBy: 'Mr. Suresh Patel', date: '2024-07-15', important: true, targetAudience: 'All' },
  { id: 'n4', title: 'Mess Menu Update - New Items Added', content: 'The hostel mess committee is pleased to announce the addition of new items to the weekly menu starting August 1, 2024. The new menu includes regional cuisines on Fridays and a special Sunday brunch. Menu cards will be displayed on the notice board.', createdBy: 'Dr. Rajiv Sharma', date: '2024-07-18', important: false, targetAudience: 'Students' },
  { id: 'n5', title: 'Maintenance Work Schedule - Water Supply Disruption', content: 'Due to scheduled maintenance of the water supply pipeline, there will be no water supply in all hostel blocks from 6 AM to 12 PM on July 22, 2024. Students are requested to store sufficient water beforehand. We apologize for the inconvenience.', createdBy: 'Mr. Suresh Patel', date: '2024-07-19', important: true, targetAudience: 'All' },
];
