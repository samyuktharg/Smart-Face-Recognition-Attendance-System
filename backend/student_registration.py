import cv2
import os
import json
import numpy as np
import shutil
from keras_facenet import FaceNet

# =========================================
# LOAD FACENET MODEL
# =========================================
embedder = FaceNet()

def face_already_exists(
    embedding,
    mean_embeddings
):

    SIMILARITY_THRESHOLD = 0.52

    for person_name, stored_embedding in mean_embeddings.items():

        similarity = np.dot(
            embedding,
            stored_embedding
        )

        if similarity >= SIMILARITY_THRESHOLD:

            return person_name

    return None

def register_face(name):

    # =========================================
    # CREATE DATASET FOLDER
    # =========================================
    dataset_path = "dataset"

    os.makedirs(dataset_path, exist_ok=True)

    # =========================================
    # CREATE PERSON FOLDER
    # =========================================
    person_path = os.path.join(
        dataset_path,
        name
    )

    os.makedirs(person_path, exist_ok=True)

    # =========================================
    # LOAD EXISTING EMBEDDINGS
    # =========================================
    embedding_file = "embeddings/mean_embeddings.json"

    os.makedirs("embeddings", exist_ok=True)

    if os.path.exists(embedding_file):

        with open(
            embedding_file,
            "r"
        ) as f:

            data = json.load(f)

        mean_embeddings = {

            name: np.array(embedding)

            for name, embedding
            in data.items()

        }

    else:

        mean_embeddings = {}

    # =========================================
    # LOAD YUNET DETECTOR
    # =========================================
    detector = cv2.FaceDetectorYN.create(
        "face_detection_yunet_2023mar.onnx",
        "",
        (320, 320)
    )

    # =========================================
    # START CAMERA
    # =========================================
    cap = cv2.VideoCapture(0)

    cap.set(cv2.CAP_PROP_FRAME_WIDTH, 1280)
    cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 720)

    person_embeddings = []

    img_count = 0

    warning_message = ""

    duplicate_checked = False

    print("\n=========================================")
    print(f"Registering {name}")
    print("Press 's' to save face")
    print("Press 'q' to finish")
    print("=========================================\n")


    while True:

        ret, frame = cap.read()

        if not ret:
            break

        h, w = frame.shape[:2]

        detector.setInputSize((w, h))

        _, detections = detector.detect(frame)

        face_crop = None

        # =========================================
        # DETECT FACE
        # =========================================
        if detections is not None:

            for face in detections:

                x, y, w_box, h_box = face[:4].astype(int)

                x = max(0, x)
                y = max(0, y)

                cv2.rectangle(
                    frame,
                    (x, y),
                    (x + w_box, y + h_box),
                    (0, 255, 0),
                    2
                )

                face_crop = frame[
                    y:y+h_box,
                    x:x+w_box
                ]

                break

        cv2.putText(
            frame,
            "Press S = Save Photo",
            (10, 30),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.6,
            (0, 255, 0),
            2
        )

        cv2.putText(
            frame,
            "Press Q = Finish",
            (10, 60),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.6,
            (0, 255, 0),
            2
        )

        cv2.putText(
            frame,
            "Press C = Cancel",
            (10, 90),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.6,
            (0, 255, 0),
            2
        )

        cv2.putText(
            frame,
            "Take 30 photos",
            (10, 120),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.6,
            (0, 255, 255),
            2
        )

        cv2.putText(
            frame,
            f"Photos: {img_count}/30",
            (10, 150),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.6,
            (0, 255, 0),
            2
        )

        if warning_message:

            cv2.rectangle(
                frame,
                (5, 170),
                (500, 220),
                (0, 0, 255),
                -1
            )

            cv2.putText(
                frame,
                warning_message,
                (10, 205),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.7,
                (255, 255, 255),
                2
            )

        cv2.imshow(
            "Face Registration",
            frame
        )

        cv2.setWindowProperty(
            "Face Registration",
            cv2.WND_PROP_TOPMOST,
            1
        )

        key = cv2.waitKey(1)

        if key == ord('s'):

            if face_crop is not None:

                try:

                    face_crop = cv2.resize(
                        face_crop,
                        (160, 160)
                    )

                    img_name = os.path.join(
                        person_path,
                        f"img_{img_count}.jpg"
                    )

                    cv2.imwrite(
                        img_name,
                        face_crop
                    )

                    print(f"[INFO] Saved: {img_name}")

                    # BGR → RGB
                    face_rgb = cv2.cvtColor(
                        face_crop,
                        cv2.COLOR_BGR2RGB
                    )

                    face_rgb = np.expand_dims(
                        face_rgb,
                        axis=0
                    )

                    # CREATE EMBEDDING
                    embedding = embedder.embeddings(
                        face_rgb
                    )[0]

                    embedding = (
                        embedding /
                        np.linalg.norm(embedding)
                    )

                    # =========================================
                    # CHECK DUPLICATE FACE
                    # ONLY FOR FIRST SAVED PHOTO
                    # =========================================
                    if not duplicate_checked:

                        matched_person = face_already_exists(
                            embedding,
                            mean_embeddings
                        )

                        if matched_person is not None:

                            warning_message = (
                                f"Already registered as "
                                f"{matched_person}"
                            )

                            cv2.imshow(
                                "Face Registration",
                                frame
                            )

                            cv2.waitKey(3000)

                            cap.release()

                            cv2.destroyAllWindows()

                            if os.path.exists(person_path):

                                shutil.rmtree(person_path)

                            print(
                                f"[WARNING] Duplicate face: "
                                f"{matched_person}"
                            )

                            return "FACE_EXISTS"

                        duplicate_checked = True

                    person_embeddings.append(
                        embedding
                    )

                    print(
                        f"[INFO] Embedding created "
                        f"for image {img_count}"
                    )

                    img_count += 1
                    warning_message = ""

                except Exception as e:

                    print("[ERROR]", e)

            else:
                warning_message = "No face detected!"

        if key == ord('q'):
            if img_count == 0:
                warning_message="Capture at least one photo!"
            else:
                break

        if key == ord('c'):

            cap.release()

            cv2.destroyAllWindows()

            if os.path.exists(person_path):

                shutil.rmtree(person_path)

            if name in mean_embeddings:

                del mean_embeddings[name]

                json_data = {

                    name: embedding.tolist()

                    for name, embedding
                    in mean_embeddings.items()

                }

                with open(
                    embedding_file,
                    "w"
                ) as f:

                    json.dump(
                        json_data,
                        f,
                        indent=4
                    )
            print(
                "[INFO] Registration cancelled"
            )

            return False

    # =========================================
    # CLEANUP
    # =========================================
    cap.release()

    cv2.destroyAllWindows()

    # =========================================
    # CREATE MEAN EMBEDDING
    # =========================================
    if len(person_embeddings) > 0:

        person_embeddings = np.asarray(
            person_embeddings
        )

        mean_embedding = np.mean(
            person_embeddings,
            axis=0
        )

        mean_embedding = (
            mean_embedding /
            np.linalg.norm(mean_embedding)
        )

        mean_embeddings[name] = mean_embedding

        # SAVE UPDATED EMBEDDINGS
        json_data = {

            name: embedding.tolist()

            for name, embedding
            in mean_embeddings.items()

        }

        with open(
            embedding_file,
            "w"
        ) as f:

            json.dump(
                json_data,
                f,
                indent=4
            )

        print(
            f"[SUCCESS] Embedding saved for {name}"
        )

        return True

    return False