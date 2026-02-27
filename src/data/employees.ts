export interface Employee {
  id: number;
  employee_name: string;
  employee_salary: number;
  employee_age: number;
  profile_image: string;
  city?: string;
  department?: string;
  email?: string;
  phone?: string;
  joining_date?: string;
}

export const employeeDataset: Employee[] = [
  { id: 1, employee_name: "Aarav Sharma", employee_salary: 85000, employee_age: 28, profile_image: "", city: "Mumbai", department: "Engineering", email: "aarav@company.com", phone: "+91 98765 43210", joining_date: "2021-03-15" },
  { id: 2, employee_name: "Priya Patel", employee_salary: 92000, employee_age: 32, profile_image: "", city: "Delhi", department: "Design", email: "priya@company.com", phone: "+91 98765 43211", joining_date: "2020-07-20" },
  { id: 3, employee_name: "Rohan Gupta", employee_salary: 78000, employee_age: 25, profile_image: "", city: "Bangalore", department: "Marketing", email: "rohan@company.com", phone: "+91 98765 43212", joining_date: "2022-01-10" },
  { id: 4, employee_name: "Sneha Reddy", employee_salary: 105000, employee_age: 35, profile_image: "", city: "Hyderabad", department: "Engineering", email: "sneha@company.com", phone: "+91 98765 43213", joining_date: "2019-11-05" },
  { id: 5, employee_name: "Vikram Singh", employee_salary: 67000, employee_age: 23, profile_image: "", city: "Chennai", department: "Support", email: "vikram@company.com", phone: "+91 98765 43214", joining_date: "2023-02-28" },
  { id: 6, employee_name: "Ananya Iyer", employee_salary: 98000, employee_age: 30, profile_image: "", city: "Pune", department: "Engineering", email: "ananya@company.com", phone: "+91 98765 43215", joining_date: "2020-09-14" },
  { id: 7, employee_name: "Karthik Nair", employee_salary: 72000, employee_age: 27, profile_image: "", city: "Kolkata", department: "Sales", email: "karthik@company.com", phone: "+91 98765 43216", joining_date: "2021-06-01" },
  { id: 8, employee_name: "Meera Joshi", employee_salary: 88000, employee_age: 29, profile_image: "", city: "Ahmedabad", department: "HR", email: "meera@company.com", phone: "+91 98765 43217", joining_date: "2021-01-20" },
  { id: 9, employee_name: "Arjun Desai", employee_salary: 115000, employee_age: 38, profile_image: "", city: "Jaipur", department: "Engineering", email: "arjun@company.com", phone: "+91 98765 43218", joining_date: "2018-04-12" },
  { id: 10, employee_name: "Divya Menon", employee_salary: 82000, employee_age: 26, profile_image: "", city: "Lucknow", department: "Design", email: "divya@company.com", phone: "+91 98765 43219", joining_date: "2022-08-03" },
  { id: 11, employee_name: "Rahul Verma", employee_salary: 95000, employee_age: 33, profile_image: "", city: "Chandigarh", department: "Engineering", email: "rahul@company.com", phone: "+91 98765 43220", joining_date: "2019-12-10" },
  { id: 12, employee_name: "Pooja Kulkarni", employee_salary: 69000, employee_age: 24, profile_image: "", city: "Indore", department: "Marketing", email: "pooja@company.com", phone: "+91 98765 43221", joining_date: "2023-05-18" },
  { id: 13, employee_name: "Siddharth Rao", employee_salary: 102000, employee_age: 36, profile_image: "", city: "Nagpur", department: "Engineering", email: "siddharth@company.com", phone: "+91 98765 43222", joining_date: "2019-08-25" },
  { id: 14, employee_name: "Kavya Mishra", employee_salary: 76000, employee_age: 27, profile_image: "", city: "Bhopal", department: "Support", email: "kavya@company.com", phone: "+91 98765 43223", joining_date: "2022-03-14" },
  { id: 15, employee_name: "Aditya Kapoor", employee_salary: 120000, employee_age: 40, profile_image: "", city: "Surat", department: "Engineering", email: "aditya@company.com", phone: "+91 98765 43224", joining_date: "2017-06-30" },
];

export const cityCoordinates: Record<string, [number, number]> = {
  "Mumbai": [19.076, 72.8777],
  "Delhi": [28.6139, 77.209],
  "Bangalore": [12.9716, 77.5946],
  "Hyderabad": [17.385, 78.4867],
  "Chennai": [13.0827, 80.2707],
  "Pune": [18.5204, 73.8567],
  "Kolkata": [22.5726, 88.3639],
  "Ahmedabad": [23.0225, 72.5714],
  "Jaipur": [26.9124, 75.7873],
  "Lucknow": [26.8467, 80.9462],
  "Chandigarh": [30.7333, 76.7794],
  "Indore": [22.7196, 75.8577],
  "Nagpur": [21.1458, 79.0882],
  "Bhopal": [23.2599, 77.4126],
  "Surat": [21.1702, 72.8311],
};
