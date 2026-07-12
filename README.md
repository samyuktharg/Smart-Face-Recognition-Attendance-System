# Smart Face Recognition Attendance System

A full-stack web application that automates classroom attendance using face detection and face recognition. The system enables mentors to manage courses and attendance while allowing students to view their schedules and attendance records through dedicated dashboards.

---

## Features

### Student
- Secure signup and login
- Face registration using webcam
- View enrolled course schedules
- View attendance records

### Mentor
- Secure signup and login
- Create and manage course schedules
- Enroll students into courses
- View enrolled students
- Automatically mark attendance using face recognition
- View attendance records
- Search attendance by student, course, or date
- Export attendance records to Excel

---

## Technology Stack

| Component | Technology |
|-----------|------------|
| Frontend | ReactJS |
| Backend | FastAPI |
| Database | MySQL |
| Face Detection | OpenCV YuNet |
| Face Recognition | FaceNet |
| Language | Python, JavaScript |

---

## Methodology

### Student Registration

```
Capture Images
      ↓
Face Detection (YuNet)
      ↓
Generate Face Embeddings (FaceNet)
      ↓
Compute Mean Embedding
      ↓
Store Embeddings
```

### Attendance

```
Live Webcam
      ↓
Multi-face Detection
      ↓
Generate Embeddings
      ↓
Face Recognition
      ↓
Find Active Course
      ↓
Mark Present/Absent
      ↓
Store Attendance
```

---

## Workflow

### Student

1. Register using a unique username and password.
2. Capture 30 face images during registration.
3. Login to the system.
4. View course schedule.
5. View attendance history.

### Mentor

1. Register and login.
2. Create course schedules.
3. Add students to courses.
4. View schedules and enrolled students.
5. Start attendance using webcam.
6. View and export attendance reports.

---

## Attendance Logic

- Attendance is marked only during an active course schedule.
- Only students enrolled in the active course are considered.
- Recognized students are marked **Present**.
- Remaining enrolled students are marked **Absent**.
- Attendance can be retaken during the same class session to update late arrivals from **Absent** to **Present**.

---

## Project Structure

```
FACE_ATTENDANCE
│
├── backend
│   ├── routes
│   ├── attendance_camera.py
│   ├── models.py
│   ├── database.py
│   ├── requirements.txt
│   └── ...
│
├── frontend
│   ├── public
│   ├── src
│   ├── package.json
│   └── ...
│
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/samyuktharg/Smart-Face-Recognition-Attendance-System.git
```

### Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn main:app --reload
```

### Frontend

```bash
cd frontend

npm install

npm start
```

---

## Advantages

- Automated attendance
- Prevents proxy attendance
- Contactless attendance
- Course-based attendance management
- Role-based access control
- Excel export support
- Low-cost deployment

---

## Limitations

- Performance depends on lighting conditions.
- Requires prior face registration.
- Camera quality affects recognition accuracy.
- One camera is suitable for a single classroom.

---

## Estimated Deployment Cost

| Item | Cost |
|------|------|
| Software | Free |
| External Webcam | ₹2,000–₹5,000 |

---

## Future Enhancements

- Liveness detection
- Multi-camera support
- Mobile application
- Cloud deployment
- Attendance analytics dashboard
- LMS integration

---

## References

1. https://hindustanuniv.ac.in/assets/naac/CA/1_3_4/2639_KOUSHIK_KUMAR.pdf

2. OpenCV Tutorials
https://www.youtube.com/playlist?list=PLzMcBGfZo4-lUA8uGjeXhBUUzPYc6vZRn

3. Face Detection Comparison
https://medium.com/pythons-gurus/what-is-the-best-face-detector-ab650d8c1225

---

## Author

**Samyuktha R G**
