import cv2
import json
import numpy as np
import sys
from datetime import datetime
from keras_facenet import FaceNet
from database import SessionLocal
from models import Attendance,CourseStudent,CourseSchedule

# =========================================
# FACENET
# =========================================

embedder = FaceNet()

SIMILARITY_THRESHOLD = 0.52


# =========================================
# LOAD EMBEDDINGS
# =========================================

with open(
    "embeddings/mean_embeddings.json",
    "r"
) as f:

    data = json.load(f)

known_embeddings = {

    name: np.array(embedding)

    for name, embedding
    in data.items()

}

print(
    "[INFO] Embeddings loaded"
)


# =========================================
# LOAD YUNET
# =========================================

detector = cv2.FaceDetectorYN.create(

    "face_detection_yunet_2023mar.onnx",

    "",

    (320, 320)

)


# =========================================
# RECOGNIZE FACE
# =========================================

def recognize_face(face_crop):

    try:

        face_crop = cv2.resize(
            face_crop,
            (160, 160)
        )

        face_rgb = cv2.cvtColor(
            face_crop,
            cv2.COLOR_BGR2RGB
        )

        face_rgb = np.expand_dims(
            face_rgb,
            axis=0
        )

        embedding = embedder.embeddings(
            face_rgb
        )[0]

        embedding = (
            embedding /
            np.linalg.norm(
                embedding
            )
        )

        best_match = "Unknown"

        best_similarity = -1

        for (
            person_name,
            stored_embedding
        ) in known_embeddings.items():

            similarity = np.dot(

                embedding,

                stored_embedding

            )

            if similarity > best_similarity:

                best_similarity = similarity

                best_match = person_name

        if best_similarity < SIMILARITY_THRESHOLD:

            return "Unknown"

        print(

            f"[RECOGNITION] "

            f"{best_match} "

            f"({best_similarity:.2f})"

        )

        return best_match

    except Exception as e:

        print(
            "[EMBEDDING ERROR]",
            e
        )

        return "Unknown"


def get_active_schedule(
    mentor_id
):

    db = SessionLocal()

    try:

        now = datetime.now()

        current_day = now.strftime(
            "%A"
        )

        current_time = now.strftime(
            "%H:%M"
        )

        schedule = db.query(
            CourseSchedule
        ).filter(

            CourseSchedule.mentor_id ==
            mentor_id,

            CourseSchedule.day ==
            current_day,

            CourseSchedule.start_time <=
            current_time,

            CourseSchedule.end_time >=
            current_time

        ).first()

        return schedule

    finally:

        db.close()

def save_attendance(
    schedule,
    present_students
):

    db = SessionLocal()

    try:

        now = datetime.now()

        today = now.strftime(
            "%Y-%m-%d"
        )

        current_day = now.strftime(
            "%A"
        )

        enrolled_students = db.query(
            CourseStudent
        ).filter(

            CourseStudent.schedule_id ==
            schedule.id

        ).all()

        for student in enrolled_students:

            student_name = (
                student.student_name
                .lower()
            )

            existing = db.query(
                Attendance
            ).filter(

                Attendance.student_name ==
                student_name,

                Attendance.schedule_id ==
                schedule.id,

                Attendance.date ==
                today

            ).first()

            if existing:

                if (
                    existing.status == "Absent"
                    and
                    student_name in present_students
                ):

                    existing.status = "Present"

                    existing.time = now.strftime(
                        "%H:%M:%S"
                    )

                    print(
                        f"[UPDATED] "
                        f"{student_name} "
                        f"changed to Present"
                    )

                continue

            if student_name in present_students:

                status = "Present"

            else:

                status = "Absent"

            attendance = Attendance(

                student_name=
                student_name,

                schedule_id=
                schedule.id,

                course_name=
                schedule.course_name,

                date=
                today,

                day=
                current_day,

                time=
                now.strftime(
                    "%H:%M:%S"
                ),

                status=
                status

            )

            db.add(
                attendance
            )

        db.commit()

        print(
            "[INFO] Attendance Saved"
        )

    finally:

        db.close()


# =========================================
# START ATTENDANCE
# =========================================

def start_attendance(
    mentor_id
):

    cap = cv2.VideoCapture(0)

    cap.set(
        cv2.CAP_PROP_FRAME_WIDTH,
        1280
    )

    cap.set(
        cv2.CAP_PROP_FRAME_HEIGHT,
        720
    )

    print(
        "\n[INFO] Attendance Started"
    )

    schedule = get_active_schedule(mentor_id)
    present_students = set()

    while True:

        ret, frame = cap.read()

        if not ret:
            break

        h, w = frame.shape[:2]

        detector.setInputSize(
            (w, h)
        )

        _, detections = detector.detect(
            frame
        )

        if schedule is not None and detections is not None:

            for face in detections:

                x, y, w_box, h_box = (

                    face[:4]
                    .astype(int)

                )

                x = max(0, x)
                y = max(0, y)

                face_crop = frame[
                    y:y+h_box,
                    x:x+w_box
                ]

                if face_crop.size == 0:
                    continue

                name = recognize_face(
                    face_crop
                )

                if name != "Unknown":
                    present_students.add(name.lower())

                cv2.rectangle(

                    frame,

                    (x, y),

                    (x + w_box, y + h_box),

                    (0, 255, 0),

                    2

                )

                cv2.putText(

                    frame,

                    name,

                    (x, y - 10),

                    cv2.FONT_HERSHEY_SIMPLEX,

                    0.7,

                    (0, 255, 0),

                    2

                )

        cv2.putText(

            frame,

            "Press Q to Quit",

            (10, 30),

            cv2.FONT_HERSHEY_SIMPLEX,

            0.7,

            (0, 255, 255),

            2

        )

        if schedule is None:

            cv2.rectangle(

                frame,

                (10, 50),

                (420, 100),

                (0, 0, 255),

                -1

            )

            cv2.putText(

                frame,

                "NO ACTIVE COURSE",

                (20, 85),

                cv2.FONT_HERSHEY_SIMPLEX,

                0.8,

                (255, 255, 255),

                2

            )

        cv2.imshow(

            "Attendance System",

            frame

        )

        if cv2.waitKey(1) == ord('q'):
            if schedule is not None:
                save_attendance(schedule, present_students)
            break

    cap.release()

    cv2.destroyAllWindows()


# =========================================
# TESTING
# =========================================

if __name__ == "__main__":

    mentor_id = int(
        sys.argv[1]
    )

    start_attendance(
        mentor_id
    )