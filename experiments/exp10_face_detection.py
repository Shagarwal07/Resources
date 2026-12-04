import os
"""Experiment 10: Face detection in an image (and webcam frames) using OpenCV."""
import sys
import cv2
from skimage import data   # only used for a free sample photo containing a face

face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")
eye_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_eye.xml")
print("OpenCV version:", cv2.__version__)
print("Cascade loaded:", not face_cascade.empty())

def detect(frame):
    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    gray = cv2.equalizeHist(gray)
    faces = face_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5, minSize=(40, 40))
    for (x, y, w, h) in faces:
        cv2.rectangle(frame, (x, y), (x + w, y + h), (0, 255, 0), 3)
        cv2.putText(frame, "Face", (x, y - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 0), 2)
        roi = gray[y:y + h // 2 + h // 6, x:x + w]          # eyes are in the upper half
        for (ex, ey, ew, eh) in eye_cascade.detectMultiScale(roi, 1.1, 8, minSize=(15, 15)):
            cv2.rectangle(frame, (x + ex, y + ey), (x + ex + ew, y + ey + eh), (255, 0, 0), 2)
    return frame, faces

if len(sys.argv) > 1 and sys.argv[1] == "--webcam":
    cap = cv2.VideoCapture(0)                  # live detection, press q to quit
    while True:
        ok, frame = cap.read()
        if not ok:
            break
        frame, faces = detect(frame)
        cv2.putText(frame, f"Faces: {len(faces)}", (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 0, 255), 2)

        cv2.imshow("Face Detection - press q to quit", frame)
        if cv2.waitKey(1) & 0xFF == ord("q"):
            break
    cap.release(); cv2.destroyAllWindows()
else:
    path = sys.argv[1] if len(sys.argv) > 1 else None
    img = cv2.imread(path) if path else cv2.cvtColor(data.astronaut(), cv2.COLOR_RGB2BGR)
    print("Image size:", img.shape[1], "x", img.shape[0])
    os.makedirs("outputs", exist_ok=True)
    cv2.imwrite("outputs/exp10_input.png", img)
    out, faces = detect(img.copy())
    print("Number of faces detected:", len(faces))
    for i, (x, y, w, h) in enumerate(faces, 1):
        print(f"  Face {i}: x={x}, y={y}, width={w}, height={h}")
    cv2.imwrite("outputs/exp10_detected.png", out)
    print("Result saved to outputs/exp10_detected.png")
